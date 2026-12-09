import { validarConductor, type DatosConductor } from "./conductores.ts";
import { leerTabla, MAXIMO_FILAS, simplificar } from "./importar-vehiculos.ts";
import { formatearRut, normalizarRut } from "./rut.ts";

// Carga masiva de conductores desde una planilla (tercera ronda de SIM-16; reglas en JOA-59).
// Funciona igual que la de vehículos: cada fila se valida con las reglas del formulario
// (validarConductor) y nada se guarda hasta que el usuario lo confirma.

export const COLUMNAS_CONDUCTORES = ["Nombre", "RUT", "Teléfono", "Correo"] as const;

type Campo = "nombre" | "rut" | "telefono" | "email";

const OBLIGATORIAS: Campo[] = ["nombre", "rut", "telefono"];

const NOMBRE_CAMPO: Record<Campo, string> = {
  nombre: "Nombre",
  rut: "RUT",
  telefono: "Teléfono",
  email: "Correo",
};

const ENCABEZADOS: Record<string, Campo> = {
  nombre: "nombre",
  "nombre completo": "nombre",
  "nombre y apellido": "nombre",
  conductor: "nombre",
  rut: "rut",
  run: "rut",
  telefono: "telefono",
  celular: "telefono",
  fono: "telefono",
  movil: "telefono",
  correo: "email",
  "correo electronico": "email",
  email: "email",
  "e mail": "email",
  mail: "email",
};

export type FilaConductor = {
  // Número de la fila en la planilla, contando el encabezado como la 1.
  numero: number;
  rut: string;
  datos: DatosConductor | null;
  errores: string[];
};

export type ImportacionConductores =
  | { ok: false; error: string }
  | { ok: true; filas: FilaConductor[]; conErrores: number };

// Lee la planilla y valida cada fila. No guarda nada.
export function prepararImportacionConductores(texto: string): ImportacionConductores {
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
  if (resto.length === 0) return { ok: false, error: "La planilla tiene los títulos, pero ningún conductor." };
  if (resto.length > MAXIMO_FILAS) {
    return { ok: false, error: `Puedes cargar hasta ${MAXIMO_FILAS} conductores a la vez. Divide la planilla en partes.` };
  }

  const vistos = new Map<string, number>();
  const filas = resto.map((celdas, indice): FilaConductor => {
    const numero = indice + 2;
    const valor = (campo: Campo) => (celdas[posicion.get(campo) ?? -1] ?? "").trim();
    const datos = { nombre: valor("nombre"), rut: valor("rut"), telefono: valor("telefono"), email: valor("email") };

    const resultado = validarConductor(datos);
    const errores: string[] = resultado.ok ? [] : Object.values(resultado.errores).filter((m): m is string => !!m);

    const rut = normalizarRut(datos.rut);
    if (rut !== "") {
      const anterior = vistos.get(rut);
      if (anterior) errores.push(`El RUT ${formatearRut(rut)} ya está en la fila ${anterior}.`);
      else vistos.set(rut, numero);
    }

    return { numero, rut, datos: resultado.ok && errores.length === 0 ? resultado.datos : null, errores };
  });

  return { ok: true, filas, conErrores: filas.filter((fila) => fila.errores.length > 0).length };
}

// Agrega el error de los RUT que la empresa ya tiene registrados (activos o desactivados).
export function marcarConductoresExistentes(
  filas: FilaConductor[],
  existentes: Iterable<{ rut: string; activo: boolean }>,
): FilaConductor[] {
  const registrados = new Map([...existentes].map((c) => [c.rut, c.activo]));
  return filas.map((fila) => {
    if (!registrados.has(fila.rut)) return fila;
    const mensaje = registrados.get(fila.rut)
      ? `Ya tienes registrado al conductor con RUT ${formatearRut(fila.rut)}.`
      : `El conductor con RUT ${formatearRut(fila.rut)} ya existe, pero está desactivado. Reactívalo desde su ficha.`;
    return { ...fila, datos: null, errores: [...fila.errores, mensaje] };
  });
}
