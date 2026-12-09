import { Prisma } from "../generated/prisma/client.ts";
import { fechaDesdeBase, fechaParaBase } from "./fechas.ts";
import {
  proximaMantencion,
  type DatosMantencion,
  type Mantencion,
  type Proxima,
} from "./mantenciones.ts";

// Lectura y guardado del historial de mantenciones (JOA-58). Todas las consultas filtran por la
// empresa. Reciben la base, la empresa y la fecha de hoy (contextoDeLaSesion() en la app) para
// poder probarlas con la base de datos.

type BaseDeDatos = Pick<Prisma.TransactionClient, "mantencion" | "vehiculo">;

export type ContextoMantenciones = { db: BaseDeDatos; empresaId: string; hoy: string };

const CAMPOS = {
  id: true,
  fecha: true,
  tipo: true,
  descripcion: true,
  kilometraje: true,
  costo: true,
  taller: true,
  proximaFecha: true,
  proximoKilometraje: true,
  anulada: true,
} satisfies Prisma.MantencionSelect;

type Fila = Prisma.MantencionGetPayload<{ select: typeof CAMPOS }>;

function aMantencion({ fecha, proximaFecha, ...resto }: Fila): Mantencion {
  return { ...resto, fecha: fechaDesdeBase(fecha), proximaFecha: proximaFecha && fechaDesdeBase(proximaFecha) };
}

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export class VehiculoNoEncontradoError extends Error {}
export class MantencionNoModificableError extends Error {}

// Historial de un vehículo, de la más reciente a la más antigua, con las anuladas.
export async function mantencionesDelVehiculo({ db, empresaId }: ContextoMantenciones, vehiculoId: string) {
  if (!UUID.test(vehiculoId)) return [];
  const filas = await db.mantencion.findMany({
    where: { empresaId, vehiculoId },
    select: CAMPOS,
    orderBy: [{ fecha: "desc" }, { createdAt: "desc" }],
  });
  return filas.map(aMantencion);
}

// Registra una mantención de un vehículo de la empresa (datos ya validados con validarMantencion).
export async function crearMantencion(
  { db, empresaId }: ContextoMantenciones,
  vehiculoId: string,
  datos: DatosMantencion,
): Promise<Mantencion> {
  const existe = UUID.test(vehiculoId) && (await db.vehiculo.count({ where: { id: vehiculoId, empresaId } })) > 0;
  if (!existe) throw new VehiculoNoEncontradoError();
  const fila = await db.mantencion.create({
    data: {
      ...datos,
      fecha: fechaParaBase(datos.fecha),
      proximaFecha: datos.proximaFecha && fechaParaBase(datos.proximaFecha),
      empresaId,
      vehiculoId,
    },
    select: CAMPOS,
  });
  return aMantencion(fila);
}

// Marca la mantención como anulada. No se borra. Devuelve el id del vehículo, o null si no existe.
export async function anularMantencion({ db, empresaId }: ContextoMantenciones, id: string): Promise<string | null> {
  if (!UUID.test(id)) return null;
  const actual = await db.mantencion.findFirst({ where: { id, empresaId }, select: { anulada: true, vehiculoId: true } });
  if (!actual) return null;
  if (actual.anulada) throw new MantencionNoModificableError();
  const { count } = await db.mantencion.updateMany({ where: { id, empresaId, anulada: false }, data: { anulada: true } });
  if (count === 0) throw new MantencionNoModificableError();
  return actual.vehiculoId;
}

export type MantencionPendiente = {
  vehiculo: { id: string; patente: string; numeroInterno: string | null };
  proxima: Proxima;
};

// Vehículos que no están inactivos y cuya próxima mantención está atrasada o toca pronto, para
// "Inicio". Primero las atrasadas.
export async function mantencionesPendientes({ db, empresaId, hoy }: ContextoMantenciones): Promise<MantencionPendiente[]> {
  const filas = await db.mantencion.findMany({
    where: {
      empresaId,
      anulada: false,
      vehiculo: { estado: { not: "inactivo" } },
    },
    select: { ...CAMPOS, vehiculo: { select: { id: true, patente: true, numeroInterno: true } } },
  });

  const porVehiculo = new Map<string, { vehiculo: MantencionPendiente["vehiculo"]; mantenciones: Mantencion[] }>();
  for (const { vehiculo, ...fila } of filas) {
    const grupo = porVehiculo.get(vehiculo.id) ?? { vehiculo, mantenciones: [] };
    grupo.mantenciones.push(aMantencion(fila));
    porVehiculo.set(vehiculo.id, grupo);
  }

  const pendientes: MantencionPendiente[] = [];
  for (const { vehiculo, mantenciones } of porVehiculo.values()) {
    const proxima = proximaMantencion(mantenciones, hoy);
    if (proxima && proxima.estado !== "al_dia") pendientes.push({ vehiculo, proxima });
  }
  const orden = { atrasada: 0, pronto: 1, al_dia: 2 };
  return pendientes.sort(
    (a, b) =>
      orden[a.proxima.estado] - orden[b.proxima.estado] ||
      (a.proxima.fecha ?? "9999").localeCompare(b.proxima.fecha ?? "9999") ||
      a.vehiculo.patente.localeCompare(b.vehiculo.patente),
  );
}
