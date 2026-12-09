import assert from "node:assert/strict";
import { after, describe, test } from "node:test";
import { PrismaPg } from "@prisma/adapter-pg";
import { Prisma, PrismaClient } from "../../src/generated/prisma/client.ts";
import { validarMantencion } from "../../src/lib/mantenciones.ts";
import {
  anularMantencion,
  crearMantencion,
  MantencionNoModificableError,
  mantencionesDelVehiculo,
  mantencionesPendientes,
  VehiculoNoEncontradoError,
  type ContextoMantenciones,
} from "../../src/lib/mantenciones-datos.ts";

// Pruebas del acceso a datos de mantenciones (JOA-58) con la base de datos. Cada prueba trabaja
// en una transacción que se deshace al final, así que no dependen del seed.

const sinBase = process.env.DATABASE_URL ? false : "Falta DATABASE_URL en el .env (ver .env.example).";

const prisma = new PrismaClient({ adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL }) });
after(() => prisma.$disconnect());

type Tx = Prisma.TransactionClient;
const HOY = "2026-12-09";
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

async function empresaConVehiculos(tx: Tx, nombre: string) {
  const empresa = await tx.empresa.create({
    data: { nombre: `${nombre} (prueba de integración)`, emailContacto: "contacto@ejemplo.cl" },
    select: { id: true },
  });
  const vehiculo = (patente: string, estado: "activo" | "inactivo" = "activo") =>
    tx.vehiculo.create({
      data: { empresaId: empresa.id, patente, tipo: "bus", marca: "Prueba", modelo: "Prueba", anio: 2020, capacidadPasajeros: 40, estado },
      select: { id: true },
    });
  return { empresaId: empresa.id, activo: (await vehiculo("MANT01")).id, inactivo: (await vehiculo("MANT02", "inactivo")).id };
}

function datos(campos: Record<string, string>) {
  const resultado = validarMantencion({ fecha: "2026-11-01", tipo: "preventiva", descripcion: "Cambio de aceite", ...campos }, HOY);
  assert.ok(resultado.ok, JSON.stringify(!resultado.ok && resultado.errores));
  return resultado.datos;
}

describe("Mantenciones con la base de datos (JOA-58)", { skip: sinBase }, () => {
  test("registra, lista y anula sin borrar; una anulada no se anula de nuevo", () =>
    sinGuardar(async (tx) => {
      const flota = await empresaConVehiculos(tx, "Empresa A");
      const contexto: ContextoMantenciones = { db: tx, empresaId: flota.empresaId, hoy: HOY };
      const creada = await crearMantencion(contexto, flota.activo, datos({ kilometraje: "120.000", costo: "180.000", proximaFecha: "2026-12-20" }));
      assert.equal(creada.kilometraje, 120000);
      assert.equal(creada.proximaFecha, "2026-12-20");

      assert.equal(await anularMantencion(contexto, creada.id), flota.activo);
      await assert.rejects(anularMantencion(contexto, creada.id), MantencionNoModificableError);
      const lista = await mantencionesDelVehiculo(contexto, flota.activo);
      assert.equal(lista.length, 1);
      assert.equal(lista[0].anulada, true);
    }));

  test("Inicio muestra las atrasadas y próximas, no las al día, anuladas ni de vehículos inactivos", () =>
    sinGuardar(async (tx) => {
      const flota = await empresaConVehiculos(tx, "Empresa A");
      const contexto: ContextoMantenciones = { db: tx, empresaId: flota.empresaId, hoy: HOY };
      await crearMantencion(contexto, flota.activo, datos({ proximaFecha: "2026-12-05" }));
      await crearMantencion(contexto, flota.inactivo, datos({ proximaFecha: "2026-12-05" }));
      let pendientes = await mantencionesPendientes(contexto);
      assert.deepEqual(pendientes.map((p) => [p.vehiculo.id, p.proxima.estado]), [[flota.activo, "atrasada"]]);

      // Una mantención más reciente reprograma la próxima a más de 15 días: deja de estar pendiente.
      await crearMantencion(contexto, flota.activo, datos({ fecha: "2026-12-08", proximaFecha: "2027-06-08" }));
      pendientes = await mantencionesPendientes(contexto);
      assert.equal(pendientes.length, 0);
    }));

  test("una empresa no registra, ve ni anula mantenciones de otra (RNF-SEG-02)", () =>
    sinGuardar(async (tx) => {
      const a = await empresaConVehiculos(tx, "Empresa A");
      const b = await empresaConVehiculos(tx, "Empresa B");
      const deA: ContextoMantenciones = { db: tx, empresaId: a.empresaId, hoy: HOY };
      const deB: ContextoMantenciones = { db: tx, empresaId: b.empresaId, hoy: HOY };
      const creada = await crearMantencion(deA, a.activo, datos({ proximaFecha: "2026-12-10" }));

      await assert.rejects(crearMantencion(deB, a.activo, datos({})), VehiculoNoEncontradoError);
      assert.deepEqual(await mantencionesDelVehiculo(deB, a.activo), []);
      assert.equal(await anularMantencion(deB, creada.id), null);
      assert.deepEqual(await mantencionesPendientes(deB), []);
      assert.equal((await mantencionesDelVehiculo(deA, a.activo))[0].anulada, false);
    }));
});
