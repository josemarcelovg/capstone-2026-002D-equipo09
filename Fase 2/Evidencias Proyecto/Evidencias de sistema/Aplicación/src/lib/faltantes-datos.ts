import type { Prisma } from "../generated/prisma/client.ts";
import { OBLIGATORIOS_CONDUCTOR, OBLIGATORIOS_VEHICULO } from "./acreditacion.ts";
import type { TipoDocumento } from "./documentos.ts";

// Documentos obligatorios que no están registrados (tercera ronda de la prueba con usuarios,
// SIM-16): vehículos que no están inactivos sin revisión técnica, SOAP o permiso de circulación,
// y conductores activos sin licencia. Recibe la base para poder probarlo.

type BaseDeDatos = Pick<Prisma.TransactionClient, "vehiculo" | "conductor">;

export type Faltante = {
  dueno: "vehiculo" | "conductor";
  id: string;
  // Patente o nombre del conductor
  nombre: string;
  faltan: TipoDocumento[];
};

export async function documentosFaltantes({ db, empresaId }: { db: BaseDeDatos; empresaId: string }): Promise<Faltante[]> {
  const [vehiculos, conductores] = await Promise.all([
    db.vehiculo.findMany({
      where: { empresaId, estado: { not: "inactivo" } },
      select: { id: true, patente: true, documentos: { select: { tipo: true } } },
      orderBy: { patente: "asc" },
    }),
    db.conductor.findMany({
      where: { empresaId, activo: true },
      select: { id: true, nombre: true, documentos: { select: { tipo: true } } },
      orderBy: { nombre: "asc" },
    }),
  ]);

  const faltantes = (tienen: { tipo: string }[], obligatorios: readonly TipoDocumento[]) =>
    obligatorios.filter((tipo) => !tienen.some((documento) => documento.tipo === tipo));

  return [
    ...vehiculos.map((v) => ({ dueno: "vehiculo" as const, id: v.id, nombre: v.patente, faltan: faltantes(v.documentos, OBLIGATORIOS_VEHICULO) })),
    ...conductores.map((c) => ({ dueno: "conductor" as const, id: c.id, nombre: c.nombre, faltan: faltantes(c.documentos, OBLIGATORIOS_CONDUCTOR) })),
  ].filter((fila) => fila.faltan.length > 0);
}

// "3 vehículos y 1 conductor sin documentos obligatorios".
export function textoFaltantes(faltantes: Pick<Faltante, "dueno">[]) {
  const vehiculos = faltantes.filter((f) => f.dueno === "vehiculo").length;
  const conductores = faltantes.length - vehiculos;
  const partes = [
    vehiculos > 0 && (vehiculos === 1 ? "1 vehículo" : `${vehiculos} vehículos`),
    conductores > 0 && (conductores === 1 ? "1 conductor" : `${conductores} conductores`),
  ].filter(Boolean);
  return `${partes.join(" y ")} sin documentos obligatorios registrados`;
}
