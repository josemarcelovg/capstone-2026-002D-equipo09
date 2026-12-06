import { z } from "zod";
import { diasEntre, formatearFecha, leerFecha } from "./fechas.ts";
import { formatearPatente } from "./vehiculos.ts";

// Reglas del módulo de ingresos (JOA-56): validación del formulario, del período y mensajes.
// No consulta la base de datos: que el vehículo sea de la empresa lo revisa el acceso a datos
// (ingresos-datos.ts).

// Hasta 999.999.999 pesos: cabe en la columna integer y sobra para un ingreso de una pyme.
export const MONTO_MAXIMO = 999_999_999;

// Un período puede abarcar hasta 366 días contando el primero y el último (un año, aunque sea
// bisiesto), para que la lista no crezca sin límite.
export const DIAS_MAXIMOS_DEL_PERIODO = 366;

const MENSAJES = {
  fecha: "Selecciona la fecha del ingreso.",
  fechaFutura: "La fecha no puede ser posterior a hoy.",
  monto: "Ingresa el monto.",
  montoNoValido: "El monto debe ser un número entero mayor que cero, sin decimales.",
  montoMaximo: "El monto puede ser de hasta $999.999.999.",
  descripcion: "La descripción puede tener hasta 200 caracteres.",
};

// Mensajes de las pantallas de ingresos (JOA-56, sección 4).
export const MENSAJES_INGRESO = {
  registrado: "Ingreso registrado correctamente.",
  editado: "Los cambios del ingreso se guardaron.",
  anulado: "Ingreso anulado.",
  noModificable: "Este ingreso está anulado y ya no se puede modificar.",
  errorServidor: "No pudimos guardar el ingreso. Intenta nuevamente.",
  moduloInactivo: "El módulo de ingresos está desactivado. Actívalo en \"Mi empresa\".",
  sinIngresos: "No hay ingresos en este período",
  vehiculoNoValido: "Selecciona un vehículo de la lista.",
};

// Pesos chilenos con separador de miles: $1.234.567.
const formateadorPesos = new Intl.NumberFormat("es-CL", { maximumFractionDigits: 0 });

export function formatearPesos(monto: number) {
  return `$${formateadorPesos.format(monto)}`;
}

// Lee el monto como lo escribe el usuario: 15000, 15.000 o $15.000. Devuelve null si no es un
// entero (por ejemplo, 15000,5 o 15.0000).
export function leerMonto(valor: string) {
  const texto = valor.trim().replace(/^\$\s*/, "");
  if (/^\d+$/.test(texto)) return Number(texto);
  if (/^\d{1,3}(\.\d{3})+$/.test(texto)) return Number(texto.replaceAll(".", ""));
  return null;
}

// Un texto vacío cuenta como sin valor.
const vacioANulo = (valor: unknown) =>
  valor === undefined || valor === null || (typeof valor === "string" && valor.trim() === "") ? null : valor;

const fecha = (mensaje: string) =>
  z.string({ error: mensaje }).transform((valor, contexto) => {
    const leida = leerFecha(valor);
    if (!leida) {
      contexto.addIssue({ code: "custom", message: mensaje });
      return z.NEVER;
    }
    return leida;
  });

export function esquemaIngreso(hoy: string) {
  return z.object({
    fecha: fecha(MENSAJES.fecha).refine((valor) => valor <= hoy, MENSAJES.fechaFutura),
    monto: z
      .string({ error: MENSAJES.monto })
      .trim()
      .min(1, MENSAJES.monto)
      .transform((valor, contexto) => {
        const monto = leerMonto(valor);
        if (monto === null || monto <= 0) {
          contexto.addIssue({ code: "custom", message: MENSAJES.montoNoValido });
          return z.NEVER;
        }
        return monto;
      })
      .refine((monto) => monto <= MONTO_MAXIMO, MENSAJES.montoMaximo),
    vehiculoId: z.preprocess(vacioANulo, z.string({ error: MENSAJES_INGRESO.vehiculoNoValido }).trim().nullable()),
    descripcion: z.preprocess(
      vacioANulo,
      z.string({ error: MENSAJES.descripcion }).trim().max(200, MENSAJES.descripcion).nullable(),
    ),
  });
}

export type DatosIngreso = z.infer<ReturnType<typeof esquemaIngreso>>;
export type ErroresIngreso = Partial<Record<keyof DatosIngreso | "general", string>>;

// Valida el formulario de registrar y de editar, y devuelve un mensaje de error por campo.
// Los campos que no son del ingreso, como empresa_id, se descartan: la empresa sale de la sesión.
export function validarIngreso(
  datos: unknown,
  hoy: string,
): { ok: true; datos: DatosIngreso } | { ok: false; errores: ErroresIngreso } {
  const resultado = esquemaIngreso(hoy).safeParse(datos);
  if (resultado.success) return { ok: true, datos: resultado.data };

  const errores: ErroresIngreso = {};
  for (const problema of resultado.error.issues) {
    const campo = problema.path[0] as keyof DatosIngreso;
    errores[campo] ??= problema.message;
  }
  return { ok: false, errores };
}

// Solo se editan o anulan los ingresos que no están anulados. Los de fechas pasadas sí se
// corrigen: el módulo sirve para registrar lo que ya se recaudó.
export function sePuedeModificar(ingreso: { anulado: boolean }) {
  return !ingreso.anulado;
}

// Primer día del mes de una fecha AAAA-MM-DD.
export function inicioDelMes(fecha: string) {
  return `${fecha.slice(0, 8)}01`;
}

export type Periodo = { desde: string; hasta: string };

// El mes de una fecha, desde el día 1 hasta el último día del mes o hasta hoy si es el mes en curso.
export function periodoDelMes(fecha: string, hoy: string): Periodo {
  const [anio, mes] = fecha.split("-").map(Number);
  const finDelMes = new Date(Date.UTC(anio, mes, 0)).toISOString().slice(0, 10);
  return { desde: inicioDelMes(fecha), hasta: finDelMes < hoy ? finDelMes : hoy };
}

// Lee el período de la dirección. Sin fechas, es el mes en curso hasta hoy. Si las fechas no
// sirven, se usa el mes en curso y se devuelve el motivo para mostrarlo.
export function leerPeriodo(
  { desde, hasta }: { desde?: string; hasta?: string },
  hoy: string,
): { periodo: Periodo; error?: string } {
  const porDefecto = { desde: inicioDelMes(hoy), hasta: hoy };
  if (!desde && !hasta) return { periodo: porDefecto };

  const inicio = desde ? leerFecha(desde) : porDefecto.desde;
  const fin = hasta ? leerFecha(hasta) : porDefecto.hasta;
  if (!inicio || !fin) return { periodo: porDefecto, error: "Revisa las fechas del período." };
  if (inicio > fin) {
    return { periodo: porDefecto, error: "La fecha \"Desde\" no puede ser posterior a \"Hasta\"." };
  }
  if (diasEntre(inicio, fin) + 1 > DIAS_MAXIMOS_DEL_PERIODO) {
    return { periodo: porDefecto, error: "El período puede abarcar hasta un año." };
  }
  return { periodo: { desde: inicio, hasta: fin } };
}

// Suma los ingresos que no están anulados.
export function totalDeIngresos(ingresos: { monto: number; anulado: boolean }[]) {
  return ingresos.reduce((total, ingreso) => (ingreso.anulado ? total : total + ingreso.monto), 0);
}

// "3 ingresos", "1 ingreso". Si en el período hay anulados, también se cuentan aparte, para que
// "0 ingresos" no confunda cuando la lista muestra un anulado: "0 ingresos (1 anulado)".
export function textoCantidad(cantidad: number, anulados = 0) {
  const ingresos = cantidad === 1 ? "1 ingreso" : `${cantidad} ingresos`;
  if (anulados <= 0) return ingresos;
  return `${ingresos} (${anulados === 1 ? "1 anulado" : `${anulados} anulados`})`;
}

// Confirmación antes de anular (JOA-56, sección 3.3).
export function preguntaAnular(ingreso: { fecha: string; monto: number; patente: string | null }) {
  const vehiculo = ingreso.patente ? ` (${formatearPatente(ingreso.patente)})` : "";
  return `¿Anular el ingreso de ${formatearPesos(ingreso.monto)} del ${formatearFecha(ingreso.fecha)}${vehiculo}? No se borra y deja de sumar en el total.`;
}
