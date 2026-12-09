import { z } from "zod";
import { diasEntre, formatearFecha, leerFecha, sumarAnios } from "./fechas.ts";
import { leerMonto, MONTO_MAXIMO } from "./ingresos.ts";

// Reglas del historial de mantenciones (JOA-58): validación del formulario y cálculo de la
// próxima mantención. No consulta la base de datos (eso está en mantenciones-datos.ts).

export const TIPOS_MANTENCION = ["preventiva", "correctiva"] as const;
export type TipoMantencion = (typeof TIPOS_MANTENCION)[number];

export const ETIQUETA_TIPO_MANTENCION: Record<TipoMantencion, string> = {
  preventiva: "Preventiva (programada)",
  correctiva: "Correctiva (falla o panne)",
};

export const KILOMETRAJE_MAXIMO = 3_000_000;

// Una mantención "toca pronto" si faltan 15 días o menos, o 1.000 km o menos.
export const DIAS_AVISO = 15;
export const KM_AVISO = 1_000;

export const MENSAJES_MANTENCION = {
  registrada: "Mantención registrada.",
  anulada: "Mantención anulada.",
  noModificable: "Esta mantención ya está anulada.",
  errorServidor: "No pudimos guardar la mantención. Intenta nuevamente.",
  noEncontrada: "No encontramos la mantención. Vuelve al vehículo.",
};

const MENSAJES = {
  fecha: "Selecciona la fecha de la mantención.",
  fechaFutura: "La fecha no puede ser posterior a hoy.",
  fechaAntigua: "La fecha puede ser de hasta 10 años atrás.",
  tipo: "Elige si fue preventiva o correctiva.",
  descripcion: "Describe qué se hizo (entre 3 y 300 caracteres).",
  kilometraje: "Los kilómetros deben ser un número entero, por ejemplo 125000.",
  costo: "El costo debe ser un monto en pesos, sin decimales, de hasta $999.999.999.",
  taller: "El taller puede tener hasta 100 caracteres.",
  proximaFecha: "Selecciona una fecha válida.",
  proximaAntes: "La próxima mantención debe ser posterior a esta.",
  proximaLejana: "La próxima mantención puede ser hasta 5 años después.",
  proximoKm: "Los kilómetros de la próxima mantención deben ser mayores que los de esta.",
};

const vacioANulo = (valor: unknown) =>
  valor === undefined || valor === null || (typeof valor === "string" && valor.trim() === "") ? null : valor;

// "125.000", "125000" o "125.000 km" pasan a 125000.
export function leerKilometros(valor: string) {
  const texto = valor.trim().replace(/\s*km$/i, "");
  return leerMonto(texto);
}

const kilometros = (mensaje: string) =>
  z.preprocess(
    vacioANulo,
    z
      .string({ error: mensaje })
      .transform((valor, contexto) => {
        const km = leerKilometros(valor);
        if (km === null || km > KILOMETRAJE_MAXIMO) {
          contexto.addIssue({ code: "custom", message: mensaje });
          return z.NEVER;
        }
        return km;
      })
      .nullable(),
  );

const fechaOpcional = z.preprocess(
  vacioANulo,
  z
    .string({ error: MENSAJES.proximaFecha })
    .transform((valor, contexto) => {
      const leida = leerFecha(valor);
      if (!leida) {
        contexto.addIssue({ code: "custom", message: MENSAJES.proximaFecha });
        return z.NEVER;
      }
      return leida;
    })
    .nullable(),
);

export function esquemaMantencion(hoy: string) {
  return z
    .object({
      fecha: z
        .string({ error: MENSAJES.fecha })
        .transform((valor, contexto) => {
          const leida = leerFecha(valor);
          if (!leida) {
            contexto.addIssue({ code: "custom", message: MENSAJES.fecha });
            return z.NEVER;
          }
          return leida;
        })
        .refine((valor) => valor <= hoy, MENSAJES.fechaFutura)
        .refine((valor) => valor >= sumarAnios(hoy, -10), MENSAJES.fechaAntigua),
      tipo: z.enum(TIPOS_MANTENCION, { error: MENSAJES.tipo }),
      descripcion: z.string({ error: MENSAJES.descripcion }).trim().min(3, MENSAJES.descripcion).max(300, MENSAJES.descripcion),
      kilometraje: kilometros(MENSAJES.kilometraje),
      costo: z.preprocess(
        vacioANulo,
        z
          .string({ error: MENSAJES.costo })
          .transform((valor, contexto) => {
            const monto = leerMonto(valor);
            if (monto === null || monto > MONTO_MAXIMO) {
              contexto.addIssue({ code: "custom", message: MENSAJES.costo });
              return z.NEVER;
            }
            return monto;
          })
          .nullable(),
      ),
      taller: z.preprocess(vacioANulo, z.string({ error: MENSAJES.taller }).trim().max(100, MENSAJES.taller).nullable()),
      proximaFecha: fechaOpcional,
      proximoKilometraje: kilometros(MENSAJES.kilometraje),
    })
    .superRefine((datos, contexto) => {
      if (datos.proximaFecha !== null) {
        if (datos.proximaFecha <= datos.fecha) {
          contexto.addIssue({ code: "custom", path: ["proximaFecha"], message: MENSAJES.proximaAntes });
        } else if (datos.proximaFecha > sumarAnios(datos.fecha, 5)) {
          contexto.addIssue({ code: "custom", path: ["proximaFecha"], message: MENSAJES.proximaLejana });
        }
      }
      if (
        datos.proximoKilometraje !== null &&
        datos.kilometraje !== null &&
        datos.proximoKilometraje <= datos.kilometraje
      ) {
        contexto.addIssue({ code: "custom", path: ["proximoKilometraje"], message: MENSAJES.proximoKm });
      }
    });
}

export type DatosMantencion = z.infer<ReturnType<typeof esquemaMantencion>>;
export type ErroresMantencion = Partial<Record<keyof DatosMantencion | "general", string>>;

export function validarMantencion(
  datos: unknown,
  hoy: string,
): { ok: true; datos: DatosMantencion } | { ok: false; errores: ErroresMantencion } {
  const resultado = esquemaMantencion(hoy).safeParse(datos);
  if (resultado.success) return { ok: true, datos: resultado.data };
  const errores: ErroresMantencion = {};
  for (const problema of resultado.error.issues) {
    const campo = problema.path[0] as keyof DatosMantencion;
    errores[campo] ??= problema.message;
  }
  return { ok: false, errores };
}

export type Mantencion = DatosMantencion & { id: string; anulada: boolean };

export type EstadoProxima = "atrasada" | "pronto" | "al_dia";

export type Proxima = {
  fecha: string | null;
  kilometraje: number | null;
  // Los kilómetros más altos anotados en cualquier mantención: la mejor idea que hay del odómetro.
  ultimoKilometraje: number | null;
  estado: EstadoProxima;
};

// La próxima mantención es la que se anotó en la última mantención (por fecha) que no está
// anulada y que tiene próxima fecha o kilómetros. Devuelve null si no hay ninguna programada.
export function proximaMantencion(mantenciones: Mantencion[], hoy: string): Proxima | null {
  const vigentes = mantenciones.filter((mantencion) => !mantencion.anulada);
  const kms = vigentes.map((mantencion) => mantencion.kilometraje).filter((km): km is number => km !== null);
  const ultimoKilometraje = kms.length ? Math.max(...kms) : null;

  const ultima = [...vigentes]
    .sort((a, b) => (a.fecha < b.fecha ? 1 : a.fecha > b.fecha ? -1 : 0))
    .find((mantencion) => mantencion.proximaFecha !== null || mantencion.proximoKilometraje !== null);
  if (!ultima) return null;

  const { proximaFecha: fecha, proximoKilometraje: kilometraje } = ultima;
  return { fecha, kilometraje, ultimoKilometraje, estado: estadoDeLaProxima({ fecha, kilometraje, ultimoKilometraje }, hoy) };
}

export function estadoDeLaProxima(
  { fecha, kilometraje, ultimoKilometraje }: Omit<Proxima, "estado">,
  hoy: string,
): EstadoProxima {
  const dias = fecha ? diasEntre(hoy, fecha) : null;
  const kmRestantes = kilometraje !== null && ultimoKilometraje !== null ? kilometraje - ultimoKilometraje : null;
  if ((dias !== null && dias < 0) || (kmRestantes !== null && kmRestantes <= 0)) return "atrasada";
  if ((dias !== null && dias <= DIAS_AVISO) || (kmRestantes !== null && kmRestantes <= KM_AVISO)) return "pronto";
  return "al_dia";
}

const formateadorNumero = new Intl.NumberFormat("es-CL", { maximumFractionDigits: 0 });

export function formatearKilometros(km: number) {
  return `${formateadorNumero.format(km)} km`;
}

// "Próxima: 15-01-2027 o a los 130.000 km".
export function describirProxima(proxima: Pick<Proxima, "fecha" | "kilometraje">) {
  const partes = [
    proxima.fecha && `el ${formatearFecha(proxima.fecha)}`,
    proxima.kilometraje !== null && `a los ${formatearKilometros(proxima.kilometraje)}`,
  ].filter(Boolean);
  return partes.join(" o ");
}

// Suma lo gastado en mantenciones que no están anuladas.
export function costoTotal(mantenciones: Pick<Mantencion, "costo" | "anulada">[]) {
  return mantenciones.reduce((total, mantencion) => (mantencion.anulada ? total : total + (mantencion.costo ?? 0)), 0);
}
