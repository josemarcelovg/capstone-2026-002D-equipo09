import assert from "node:assert/strict";
import { after, describe, test } from "node:test";
import { PrismaPg } from "@prisma/adapter-pg";
import { Prisma, PrismaClient } from "../../src/generated/prisma/client.ts";
import { documentosFaltantes, textoFaltantes } from "../../src/lib/faltantes-datos.ts";

// Documentos obligatorios que faltan (tercera ronda de SIM-16). Cada prueba trabaja en una
// transacción que se deshace al final, así que no depende del seed.

const sinBase = process.env.DATABASE_URL ? false : "Falta DATABASE_URL en el .env (ver .env.example).";

const prisma = new PrismaClient({ adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL }) });
after(() => prisma.$disconnect());

type Tx = Prisma.TransactionClient;
class Deshacer extends Error {}

async function sinGuardar(prueba: (tx: Tx) => Promise<void>) {
  try {
    await prisma.$transaction(
      async (tx) => {
        await prueba(tx);
        throw new Deshacer();
      },
      { maxWait: 10_000, timeout: 30_000 },
    );
  } catch (error) {
    if (!(error instanceof Deshacer)) throw error;
  }
}

describe("documentosFaltantes", { skip: sinBase }, () => {
  test("lista vehículos no inactivos y conductores activos a los que les falta un obligatorio, solo de su empresa", () =>
    sinGuardar(async (tx) => {
      const empresa = async (nombre: string) =>
        (await tx.empresa.create({ data: { nombre, emailContacto: "contacto@ejemplo.cl" }, select: { id: true } })).id;
      const empresaId = await empresa("Faltantes A (prueba de integración)");
      const otraEmpresa = await empresa("Faltantes B (prueba de integración)");

      const vehiculo = (eid: string, patente: string, estado: "activo" | "en_mantencion" | "inactivo" = "activo") =>
        tx.vehiculo.create({
          data: { empresaId: eid, patente, tipo: "bus", marca: "Prueba", modelo: "Prueba", anio: 2020, capacidadPasajeros: 40, estado },
          select: { id: true },
        });
      const conductor = (eid: string, rut: string, nombre: string, activo = true) =>
        tx.conductor.create({ data: { empresaId: eid, rut, nombre, telefono: "+56912345678", activo }, select: { id: true } });
      const documento = (eid: string, tipo: "revision_tecnica" | "soap" | "permiso_circulacion" | "licencia_conducir", dueno: object) =>
        tx.documento.create({ data: { empresaId: eid, tipo, ...dueno, fechaVencimiento: new Date("2027-06-30") } });

      const completo = await vehiculo(empresaId, "FALT01");
      for (const tipo of ["revision_tecnica", "soap", "permiso_circulacion"] as const) {
        await documento(empresaId, tipo, { vehiculoId: completo.id });
      }
      const sinSoap = await vehiculo(empresaId, "FALT02", "en_mantencion");
      await documento(empresaId, "revision_tecnica", { vehiculoId: sinSoap.id });
      await documento(empresaId, "permiso_circulacion", { vehiculoId: sinSoap.id });
      await vehiculo(empresaId, "FALT03", "inactivo");
      await vehiculo(otraEmpresa, "FALT04");

      const conLicencia = await conductor(empresaId, "11111111-1", "Ana Soto");
      await documento(empresaId, "licencia_conducir", { conductorId: conLicencia.id });
      const sinLicencia = await conductor(empresaId, "12345678-5", "Luis Díaz");
      await conductor(empresaId, "7654321-6", "Pedro Rojas", false);

      const faltantes = await documentosFaltantes({ db: tx, empresaId });
      assert.deepEqual(faltantes, [
        { dueno: "vehiculo", id: sinSoap.id, nombre: "FALT02", faltan: ["soap"] },
        { dueno: "conductor", id: sinLicencia.id, nombre: "Luis Díaz", faltan: ["licencia_conducir"] },
      ]);
      assert.equal(textoFaltantes(faltantes), "1 vehículo y 1 conductor sin documentos obligatorios registrados");
    }));
});
