import { Prisma } from "../generated/prisma/client.ts";
import { fechaDesdeBase, fechaParaBase } from "./fechas.ts";
import {
  MENSAJES_INGRESO,
  sePuedeModificar,
  totalDeIngresos,
  type DatosIngreso,
  type ErroresIngreso,
  type Periodo,
} from "./ingresos.ts";
import type { Estado as EstadoVehiculo } from "./vehiculos.ts";

// Lectura y guardado de ingresos (JOA-56). Todas las consultas filtran por la empresa.
// Reciben la base, la empresa y la fecha de hoy para poder probarlas con la base de datos;
// la app las llama con contextoDeIngresos() (ingresos-sesion.ts), que toma la empresa de la
// sesión y revisa que el módulo esté activo.

type BaseDeDatos = Pick<Prisma.TransactionClient, "ingreso" | "vehiculo" | "empresa">;

export type ContextoIngresos = { db: BaseDeDatos; empresaId: string; hoy: string };

export type Ingreso = {
  id: string;
  fecha: string;
  monto: number;
  descripcion: string | null;
  anulado: boolean;
  vehiculo: { id: string; patente: string; numeroInterno: string | null } | null;
};

const CAMPOS = {
  id: true,
  fecha: true,
  monto: true,
  descripcion: true,
  anulado: true,
  vehiculo: { select: { id: true, patente: true, numeroInterno: true } },
} satisfies Prisma.IngresoSelect;

type Fila = Prisma.IngresoGetPayload<{ select: typeof CAMPOS }>;

function aIngreso({ fecha, ...ingreso }: Fila): Ingreso {
  return { ...ingreso, fecha: fechaDesdeBase(fecha) };
}

// Los más recientes primero, y en el mismo día, el último registrado arriba.
const ORDEN_INGRESOS = [
  { fecha: "desc" },
  { createdAt: "desc" },
] satisfies Prisma.IngresoOrderByWithRelationInput[];

// Un id que no tiene formato UUID se trata como no encontrado.
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

const codigoPrisma = (error: unknown) =>
  error instanceof Prisma.PrismaClientKnownRequestError ? error.code : null;

// El ingreso no se puede guardar. Trae un mensaje por campo para mostrarlo junto a cada uno.
export class IngresoNoValidoError extends Error {
  readonly errores: ErroresIngreso;

  constructor(errores: ErroresIngreso) {
    super("Ingreso no válido");
    this.errores = errores;
  }
}

// Ingreso anulado: ya no se edita ni se anula de nuevo.
export class IngresoNoModificableError extends Error {}

// --- Módulo (PB-21) ---

export async function moduloIngresosActivo({ db, empresaId }: Pick<ContextoIngresos, "db" | "empresaId">) {
  const empresa = await db.empresa.findUnique({ where: { id: empresaId }, select: { moduloIngresos: true } });
  return empresa?.moduloIngresos ?? false;
}

// Activa o desactiva el módulo. Desactivarlo no borra ni anula los ingresos registrados.
export async function cambiarModuloIngresos(
  { db, empresaId }: Pick<ContextoIngresos, "db" | "empresaId">,
  activo: boolean,
) {
  await db.empresa.update({ where: { id: empresaId }, data: { moduloIngresos: activo } });
}

// --- Lectura (PB-23) ---

export type FiltroIngresos = Periodo & { vehiculoId?: string };

export type IngresosDelPeriodo = { ingresos: Ingreso[]; total: number; cantidad: number };

// Ingresos de un período, incluidos los anulados, que se muestran tachados y no suman.
export async function ingresosDelPeriodo(
  { db, empresaId }: ContextoIngresos,
  { desde, hasta, vehiculoId }: FiltroIngresos,
): Promise<IngresosDelPeriodo> {
  if (vehiculoId !== undefined && !UUID.test(vehiculoId)) return { ingresos: [], total: 0, cantidad: 0 };
  const filas = await db.ingreso.findMany({
    where: { empresaId, vehiculoId, fecha: { gte: fechaParaBase(desde), lte: fechaParaBase(hasta) } },
    select: CAMPOS,
    orderBy: ORDEN_INGRESOS,
  });
  const ingresos = filas.map(aIngreso);
  return {
    ingresos,
    total: totalDeIngresos(ingresos),
    cantidad: ingresos.filter((ingreso) => !ingreso.anulado).length,
  };
}

export async function obtenerIngreso({ db, empresaId }: ContextoIngresos, id: string): Promise<Ingreso | null> {
  if (!UUID.test(id)) return null;
  const fila = await db.ingreso.findFirst({ where: { id, empresaId }, select: CAMPOS });
  return fila && aIngreso(fila);
}

export type OpcionVehiculo = { id: string; patente: string; numeroInterno: string | null; estado: EstadoVehiculo };

// Vehículos de la empresa para el formulario y el filtro. Se incluyen los inactivos, porque un
// ingreso puede ser de antes de que el vehículo saliera de la flota.
export async function vehiculosParaIngresos({ db, empresaId }: ContextoIngresos): Promise<OpcionVehiculo[]> {
  return db.vehiculo.findMany({
    where: { empresaId },
    select: { id: true, patente: true, numeroInterno: true, estado: true },
    orderBy: { patente: "asc" },
  });
}

// --- Guardado (PB-22) ---

// Si se eligió un vehículo, tiene que ser de la empresa.
async function revisarVehiculo({ db, empresaId }: ContextoIngresos, vehiculoId: string | null) {
  if (vehiculoId === null) return;
  const existe =
    UUID.test(vehiculoId) && (await db.vehiculo.count({ where: { id: vehiculoId, empresaId } })) > 0;
  if (!existe) throw new IngresoNoValidoError({ vehiculoId: MENSAJES_INGRESO.vehiculoNoValido });
}

function datosParaBase(datos: DatosIngreso) {
  return {
    fecha: fechaParaBase(datos.fecha),
    monto: datos.monto,
    vehiculoId: datos.vehiculoId,
    descripcion: datos.descripcion,
  };
}

// Registra un ingreso con datos ya validados con validarIngreso() y devuelve el ingreso guardado.
export async function crearIngreso(contexto: ContextoIngresos, datos: DatosIngreso): Promise<Ingreso> {
  await revisarVehiculo(contexto, datos.vehiculoId);
  const fila = await contexto.db.ingreso.create({
    data: { ...datosParaBase(datos), empresaId: contexto.empresaId },
    select: CAMPOS,
  });
  return aIngreso(fila);
}

// Busca el ingreso en la empresa y revisa que se pueda modificar. Devuelve null si no existe.
async function ingresoModificable({ db, empresaId }: ContextoIngresos, id: string) {
  if (!UUID.test(id)) return null;
  const actual = await db.ingreso.findFirst({ where: { id, empresaId }, select: { id: true, anulado: true } });
  if (!actual) return null;
  if (!sePuedeModificar(actual)) throw new IngresoNoModificableError();
  return actual;
}

// Corrige la fecha, el monto, el vehículo o la descripción. Devuelve null si el ingreso no existe en la empresa.
export async function actualizarIngreso(
  contexto: ContextoIngresos,
  id: string,
  datos: DatosIngreso,
): Promise<Ingreso | null> {
  if (!(await ingresoModificable(contexto, id))) return null;
  await revisarVehiculo(contexto, datos.vehiculoId);
  try {
    const fila = await contexto.db.ingreso.update({
      // Solo si sigue sin anular, por si se anuló desde otra pestaña.
      where: { id, empresaId: contexto.empresaId, anulado: false },
      data: datosParaBase(datos),
      select: CAMPOS,
    });
    return aIngreso(fila);
  } catch (error) {
    if (codigoPrisma(error) === "P2025") throw new IngresoNoModificableError();
    throw error;
  }
}

// Marca el ingreso como anulado. No se borra. Devuelve null si el ingreso no existe en la empresa.
export async function anularIngreso(contexto: ContextoIngresos, id: string): Promise<Ingreso | null> {
  if (!(await ingresoModificable(contexto, id))) return null;
  try {
    const fila = await contexto.db.ingreso.update({
      where: { id, empresaId: contexto.empresaId, anulado: false },
      data: { anulado: true },
      select: CAMPOS,
    });
    return aIngreso(fila);
  } catch (error) {
    if (codigoPrisma(error) === "P2025") throw new IngresoNoModificableError();
    throw error;
  }
}
