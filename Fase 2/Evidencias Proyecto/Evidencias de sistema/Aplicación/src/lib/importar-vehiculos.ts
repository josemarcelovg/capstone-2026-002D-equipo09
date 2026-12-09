import {
  ETIQUETA_TIPO,
  TIPOS,
  formatearPatente,
  normalizarPatente,
  validarVehiculo,
  type DatosVehiculo,
  type Tipo,
} from "./vehiculos.ts";

// Carga masiva de vehículos desde una planilla (prueba con usuarios, SIM-16; reglas en JOA-57).
// Acepta lo que se copia desde Excel (separado por tabulaciones) o un archivo CSV con punto y
// coma o coma. Cada fila se valida con las mismas reglas del formulario (validarVehiculo).

export const MAXIMO_FILAS = 500;

// Columnas de la plantilla, en el orden en que se descargan.
export const COLUMNAS = [
  "Patente",
  "Tipo",
  "Marca",
  "Modelo",
  "Año",
  "Capacidad de pasajeros",
  "Número interno",
  "Color",
  "Observaciones",
] as const;

type Campo = "patente" | "tipo" | "marca" | "modelo" | "anio" | "capacidadPasajeros" | "numeroInterno" | "color" | "observaciones";

const OBLIGATORIAS: Campo[] = ["patente", "tipo", "marca", "modelo", "anio", "capacidadPasajeros"];

const NOMBRE_CAMPO: Record<Campo, string> = {
  patente: "Patente",
  tipo: "Tipo",
  marca: "Marca",
  modelo: "Modelo",
  anio: "Año",
  capacidadPasajeros: "Capacidad de pasajeros",
  numeroInterno: "Número interno",
  color: "Color",
  observaciones: "Observaciones",
};

// Sin tildes, en minúsculas y sin signos, para reconocer "Año", "ANO" o "N° interno".
export function simplificar(texto: string) {
  return texto
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

const ENCABEZADOS: Record<string, Campo> = {
  patente: "patente",
  ppu: "patente",
  tipo: "tipo",
  "tipo de vehiculo": "tipo",
  marca: "marca",
  modelo: "modelo",
  ano: "anio",
  anio: "anio",
  "ano de fabricacion": "anio",
  capacidad: "capacidadPasajeros",
  "capacidad de pasajeros": "capacidadPasajeros",
  pasajeros: "capacidadPasajeros",
  asientos: "capacidadPasajeros",
  "numero interno": "numeroInterno",
  "n interno": "numeroInterno",
  "no interno": "numeroInterno",
  "nro interno": "numeroInterno",
  interno: "numeroInterno",
  color: "color",
  observaciones: "observaciones",
  observacion: "observaciones",
  obs: "observaciones",
};

const TIPO_POR_NOMBRE: Record<string, Tipo> = {
  ...Object.fromEntries(TIPOS.map((tipo) => [simplificar(ETIQUETA_TIPO[tipo]), tipo])),
  ...Object.fromEntries(TIPOS.map((tipo) => [tipo, tipo])),
  micro: "bus",
  microbus: "minibus",
  auto: "automovil",
  furgoneta: "furgon",
  camioneta: "otro",
};

// Separa el texto en filas y celdas. Respeta las comillas de Excel ("a;b" es una sola celda).
export function leerTabla(texto: string): string[][] {
  const limpio = texto.replace(/^﻿/, "").replace(/\r\n?/g, "\n");
  const primeraLinea = limpio.split("\n", 1)[0] ?? "";
  const separador = primeraLinea.includes("\t") ? "\t" : primeraLinea.includes(";") ? ";" : ",";

  const filas: string[][] = [];
  let fila: string[] = [];
  let celda = "";
  let entreComillas = false;

  for (let i = 0; i < limpio.length; i++) {
    const letra = limpio[i];
    if (entreComillas) {
      if (letra === '"' && limpio[i + 1] === '"') {
        celda += '"';
        i++;
      } else if (letra === '"') entreComillas = false;
      else celda += letra;
    } else if (letra === '"' && celda === "") entreComillas = true;
    else if (letra === separador) {
      fila.push(celda);
      celda = "";
    } else if (letra === "\n") {
      fila.push(celda);
      filas.push(fila);
      fila = [];
      celda = "";
    } else celda += letra;
  }
  fila.push(celda);
  filas.push(fila);

  // Sin filas vacías (Excel suele dejar una al final).
  return filas.filter((celdas) => celdas.some((valor) => valor.trim() !== ""));
}

export type FilaImportada = {
  // Número de la fila en la planilla, contando el encabezado como la 1.
  numero: number;
  patente: string;
  datos: DatosVehiculo | null;
  errores: string[];
};

export type Importacion =
  | { ok: false; error: string }
  | { ok: true; filas: FilaImportada[]; conErrores: number };

// Lee la planilla y valida cada fila. No guarda nada.
export function prepararImportacion(texto: string, anioActual?: number): Importacion {
  if (typeof texto !== "string" || texto.trim() === "") {
    return { ok: false, error: "Pega las filas de tu planilla o elige un archivo." };
  }
  const [encabezado, ...resto] = leerTabla(texto);

  const posicion = new Map<Campo, number>();
  encabezado.forEach((titulo, indice) => {
    const campo = ENCABEZADOS[simplificar(titulo)];
    if (campo && !posicion.has(campo)) posicion.set(campo, indice);
  });
  const faltan = OBLIGATORIAS.filter((campo) => !posicion.has(campo));
  if (faltan.length > 0) {
    return {
      ok: false,
      error: `La primera fila debe tener los títulos de las columnas. Falta: ${faltan.map((campo) => NOMBRE_CAMPO[campo]).join(", ")}. Usa la plantilla.`,
    };
  }
  if (resto.length === 0) return { ok: false, error: "La planilla tiene los títulos, pero ningún vehículo." };
  if (resto.length > MAXIMO_FILAS) {
    return { ok: false, error: `Puedes cargar hasta ${MAXIMO_FILAS} vehículos a la vez. Divide la planilla en partes.` };
  }

  const vistas = new Map<string, number>();
  const filas = resto.map((celdas, indice): FilaImportada => {
    const numero = indice + 2;
    const valor = (campo: Campo) => (celdas[posicion.get(campo) ?? -1] ?? "").trim();

    const tipoEscrito = valor("tipo");
    // "Bus urbano" o "Bus interurbano" cuentan como bus.
    const primeraPalabra = simplificar(tipoEscrito).split(" ")[0];
    const tipo =
      TIPO_POR_NOMBRE[simplificar(tipoEscrito)] ??
      (primeraPalabra === "bus" ? "bus" : tipoEscrito === "" ? "" : "desconocido");
    const datos = {
      patente: valor("patente"),
      tipo,
      marca: valor("marca"),
      modelo: valor("modelo"),
      // "2.022" o "19 pasajeros" pasan a número.
      anio: valor("anio").replace(/\D/g, ""),
      capacidadPasajeros: valor("capacidadPasajeros").replace(/\D/g, ""),
      numeroInterno: valor("numeroInterno"),
      color: valor("color"),
      observaciones: valor("observaciones"),
      estado: "activo",
    };

    const resultado = validarVehiculo(datos, anioActual);
    const errores: string[] = [];
    if (!resultado.ok) {
      for (const [campo, mensaje] of Object.entries(resultado.errores)) {
        if (campo === "tipo" && tipoEscrito !== "") {
          errores.push(`Tipo «${tipoEscrito}» no reconocido. Usa: ${TIPOS.map((t) => ETIQUETA_TIPO[t]).join(", ")}.`);
        } else if (mensaje) errores.push(mensaje);
      }
    }

    const patente = normalizarPatente(datos.patente);
    if (patente !== "") {
      const anterior = vistas.get(patente);
      if (anterior) errores.push(`La patente ${formatearPatente(patente)} ya está en la fila ${anterior}.`);
      else vistas.set(patente, numero);
    }

    return {
      numero,
      patente,
      datos: resultado.ok && errores.length === 0 ? resultado.datos : null,
      errores,
    };
  });

  return { ok: true, filas, conErrores: filas.filter((fila) => fila.errores.length > 0).length };
}

// Agrega el error de las patentes que la empresa ya tiene registradas.
export function marcarExistentes(filas: FilaImportada[], existentes: Iterable<string>): FilaImportada[] {
  const registradas = new Set(existentes);
  return filas.map((fila) =>
    registradas.has(fila.patente)
      ? {
          ...fila,
          datos: null,
          errores: [...fila.errores, `Ya tienes registrado el vehículo ${formatearPatente(fila.patente)}.`],
        }
      : fila,
  );
}
