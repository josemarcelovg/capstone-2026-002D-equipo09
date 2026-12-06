import assert from "node:assert/strict";
import { after, describe, test } from "node:test";
import { PrismaPg } from "@prisma/adapter-pg";
import { Prisma, PrismaClient } from "../../src/generated/prisma/client.ts";
import { fechaParaBase } from "../../src/lib/fechas.ts";
import { MENSAJES_INGRESO, validarIngreso } from "../../src/lib/ingresos.ts";
import {
  actualizarIngreso,
  anularIngreso,
  cambiarModuloIngresos,
  crearIngreso,
  IngresoNoModificableError,
  IngresoNoValidoError,
  ingresosDelPeriodo,
  moduloIngresosActivo,
  obtenerIngreso,
  vehiculosParaIngresos,
  type ContextoIngresos,
} from "../../src/lib/ingresos-datos.ts";

// Pruebas del acceso a datos de ingresos (JOA-56) con la base de datos. Cada prueba trabaja en
// una transacción que se deshace al final, así que no dependen del seed.

const sinBase = process.env.DATABASE_URL ? false : "Falta DATABASE_URL en el .env (ver .env.example).";

const prisma = new PrismaClient({
  adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL }),
});

after(() => prisma.$disconnect());

type Tx = Prisma.TransactionClient;

const NOMBRE_DE_PRUEBA = "(prueba de integración)";

// Se usa una fecha fija como hoy para que las pruebas no dependan del día en que se corren.
const HOY = "2026-12-06";

class Deshacer extends Error {}

// Corre la prueba en una transacción y la deshace al final.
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

// Empresa con dos vehículos, uno activo y uno inactivo.
async function empresaConFlota(tx: Tx, nombre: string) {
  const empresa = await tx.empresa.create({
    data: { nombre: `${nombre} ${NOMBRE_DE_PRUEBA}`, emailContacto: "contacto@ejemplo.cl" },
    select: { id: true },
  });
  const vehiculo = (patente: string, estado: "activo" | "inactivo" = "activo") =>
    tx.vehiculo.create({
      data: {
        empresaId: empresa.id,
        patente,
        tipo: "bus",
        marca: "Prueba",
        modelo: "Prueba",
        anio: 2020,
        capacidadPasajeros: 40,
        estado,
      },
      select: { id: true, patente: true },
    });
  return {
    contexto: { db: tx, empresaId: empresa.id, hoy: HOY } satisfies ContextoIngresos,
    bus: await vehiculo("BBCD12"),
    vendido: await vehiculo("XY4321", "inactivo"),
  };
}

// Valida con el mismo esquema que usa la app. Por defecto, 100.000 pesos ayer y sin vehículo.
function datos(cambios: Record<string, unknown> = {}) {
  const resultado = validarIngreso({ fecha: "2026-12-05", monto: "100.000", ...cambios }, HOY);
  assert.ok(resultado.ok, `Datos de prueba inválidos: ${JSON.stringify(resultado)}`);
  return resultado.datos;
}

// Los mensajes por campo con que se rechazó el ingreso.
async function errores(guardar: Promise<unknown>) {
  try {
    await guardar;
  } catch (error) {
    if (error instanceof IngresoNoValidoError) return error.errores;
    throw error;
  }
  assert.fail("Se guardó un ingreso que se tenía que rechazar.");
}

const DICIEMBRE = { desde: "2026-12-01", hasta: HOY };

describe("Acceso a datos de ingresos", { skip: sinBase }, () => {
  test("PB-21 · el módulo viene desactivado, se activa y se desactiva sin borrar los ingresos (criterios 1 y 3)", async () => {
    await sinGuardar(async (tx) => {
      const { contexto } = await empresaConFlota(tx, "Empresa A");
      assert.equal(await moduloIngresosActivo(contexto), false);

      await cambiarModuloIngresos(contexto, true);
      assert.equal(await moduloIngresosActivo(contexto), true);
      await crearIngreso(contexto, datos());

      await cambiarModuloIngresos(contexto, false);
      assert.equal(await moduloIngresosActivo(contexto), false);
      assert.equal(await tx.ingreso.count({ where: { empresaId: contexto.empresaId, anulado: false } }), 1);

      await cambiarModuloIngresos(contexto, true);
      assert.equal((await ingresosDelPeriodo(contexto, DICIEMBRE)).total, 100000);
    });
  });

  test("PB-22 · registra un ingreso con vehículo o sin él, y queda en la empresa de la sesión (criterios 1 y 2)", async () => {
    await sinGuardar(async (tx) => {
      const { contexto, bus, vendido } = await empresaConFlota(tx, "Empresa A");
      const conBus = await crearIngreso(
        contexto,
        datos({ monto: "$150.000", vehiculoId: bus.id, descripcion: "Recaudación del día" }),
      );
      assert.deepEqual(
        { ...conBus, id: undefined },
        {
          id: undefined,
          fecha: "2026-12-05",
          monto: 150000,
          descripcion: "Recaudación del día",
          anulado: false,
          vehiculo: { id: bus.id, patente: "BBCD12", numeroInterno: null },
        },
      );
      // Un servicio de turismo, sin vehículo.
      const servicio = await crearIngreso(contexto, datos({ monto: "480000", descripcion: "Viaje a Valparaíso" }));
      assert.equal(servicio.vehiculo, null);
      // Un vehículo que ya salió de la flota también sirve, para ingresos de antes.
      await crearIngreso(contexto, datos({ fecha: "2026-11-20", vehiculoId: vendido.id }));

      const guardados = await tx.ingreso.findMany({ where: { empresaId: contexto.empresaId } });
      assert.equal(guardados.length, 3);
      assert.deepEqual(
        (await vehiculosParaIngresos(contexto)).map((vehiculo) => [vehiculo.patente, vehiculo.estado]),
        [
          ["BBCD12", "activo"],
          ["XY4321", "inactivo"],
        ],
      );
    });
  });

  test("PB-22 · la base rechaza un monto de cero o negativo aunque se salte la validación (criterio 3)", async () => {
    await sinGuardar(async (tx) => {
      const { contexto } = await empresaConFlota(tx, "Empresa A");
      for (const monto of [0, -5000]) {
        await assert.rejects(
          tx.$executeRaw`savepoint monto`.then(() =>
            tx.ingreso.create({
              data: { empresaId: contexto.empresaId, fecha: fechaParaBase(HOY), monto },
            }),
          ),
          /ingreso_monto_check/,
        );
        await tx.$executeRaw`rollback to savepoint monto`;
      }
      assert.equal(await tx.ingreso.count({ where: { empresaId: contexto.empresaId } }), 0);
    });
  });

  test("PB-22 · corrige un ingreso, y uno anulado ya no se edita ni se vuelve a anular (criterio 4)", async () => {
    await sinGuardar(async (tx) => {
      const { contexto, bus } = await empresaConFlota(tx, "Empresa A");
      const ingreso = await crearIngreso(contexto, datos({ monto: "10.000" }));

      const corregido = await actualizarIngreso(
        contexto,
        ingreso.id,
        datos({ fecha: "2026-12-04", monto: "100.000", vehiculoId: bus.id, descripcion: "Faltaba un cero" }),
      );
      assert.equal(corregido?.monto, 100000);
      assert.equal(corregido?.fecha, "2026-12-04");
      assert.equal(corregido?.vehiculo?.patente, "BBCD12");

      const anulado = await anularIngreso(contexto, ingreso.id);
      assert.equal(anulado?.anulado, true);
      // No se borra.
      assert.equal(await tx.ingreso.count({ where: { id: ingreso.id } }), 1);

      await assert.rejects(actualizarIngreso(contexto, ingreso.id, datos()), IngresoNoModificableError);
      await assert.rejects(anularIngreso(contexto, ingreso.id), IngresoNoModificableError);
      assert.equal((await obtenerIngreso(contexto, ingreso.id))?.monto, 100000);
    });
  });

  test("PB-23 · los ingresos de un período con su total, sin sumar los anulados (criterio 1)", async () => {
    await sinGuardar(async (tx) => {
      const { contexto, bus } = await empresaConFlota(tx, "Empresa A");
      await crearIngreso(contexto, datos({ fecha: "2026-11-30", monto: "70.000" }));
      await crearIngreso(contexto, datos({ fecha: "2026-12-01", monto: "150.000", vehiculoId: bus.id }));
      await crearIngreso(contexto, datos({ fecha: HOY, monto: "85.000" }));
      const error = await crearIngreso(contexto, datos({ fecha: "2026-12-03", monto: "999.999" }));
      await anularIngreso(contexto, error.id);

      const diciembre = await ingresosDelPeriodo(contexto, DICIEMBRE);
      assert.equal(diciembre.total, 235000);
      assert.equal(diciembre.cantidad, 2);
      // Los más recientes primero; el anulado aparece, pero no suma.
      assert.deepEqual(
        diciembre.ingresos.map((ingreso) => [ingreso.fecha, ingreso.monto, ingreso.anulado]),
        [
          [HOY, 85000, false],
          ["2026-12-03", 999999, true],
          ["2026-12-01", 150000, false],
        ],
      );

      // Los extremos del período se incluyen.
      const unDia = await ingresosDelPeriodo(contexto, { desde: "2026-11-30", hasta: "2026-11-30" });
      assert.equal(unDia.total, 70000);
      assert.deepEqual(await ingresosDelPeriodo(contexto, { desde: "2026-10-01", hasta: "2026-10-31" }), {
        ingresos: [],
        total: 0,
        cantidad: 0,
      });
    });
  });

  test("PB-23 · filtra por vehículo (criterio 2)", async () => {
    await sinGuardar(async (tx) => {
      const { contexto, bus, vendido } = await empresaConFlota(tx, "Empresa A");
      await crearIngreso(contexto, datos({ monto: "150.000", vehiculoId: bus.id }));
      await crearIngreso(contexto, datos({ monto: "120.000", vehiculoId: bus.id, fecha: "2026-12-02" }));
      await crearIngreso(contexto, datos({ monto: "90.000", vehiculoId: vendido.id }));
      await crearIngreso(contexto, datos({ monto: "40.000" }));

      const delBus = await ingresosDelPeriodo(contexto, { ...DICIEMBRE, vehiculoId: bus.id });
      assert.equal(delBus.total, 270000);
      assert.ok(delBus.ingresos.every((ingreso) => ingreso.vehiculo?.id === bus.id));
      assert.equal((await ingresosDelPeriodo(contexto, DICIEMBRE)).total, 400000);
      assert.deepEqual(await ingresosDelPeriodo(contexto, { ...DICIEMBRE, vehiculoId: "no-es-uuid" }), {
        ingresos: [],
        total: 0,
        cantidad: 0,
      });
    });
  });

  test("Separación entre empresas · A no ve, no edita ni anula ingresos de B, ni usa sus vehículos (RNF-SEG-02 y 03)", async () => {
    await sinGuardar(async (tx) => {
      const a = await empresaConFlota(tx, "Empresa A");
      const b = await empresaConFlota(tx, "Empresa B");
      const deB = await crearIngreso(b.contexto, datos({ monto: "500.000", vehiculoId: b.bus.id }));
      await crearIngreso(a.contexto, datos({ monto: "100.000" }));

      // A no ve el ingreso de B en su período ni por su dirección.
      assert.equal((await ingresosDelPeriodo(a.contexto, DICIEMBRE)).total, 100000);
      assert.equal(await obtenerIngreso(a.contexto, deB.id), null);
      assert.deepEqual(await ingresosDelPeriodo(a.contexto, { ...DICIEMBRE, vehiculoId: b.bus.id }), {
        ingresos: [],
        total: 0,
        cantidad: 0,
      });

      // Editar o anular el ingreso de B desde A no lo encuentra y no lo cambia.
      assert.equal(await actualizarIngreso(a.contexto, deB.id, datos({ monto: "1" })), null);
      assert.equal(await anularIngreso(a.contexto, deB.id), null);
      const intacto = await obtenerIngreso(b.contexto, deB.id);
      assert.equal(intacto?.monto, 500000);
      assert.equal(intacto?.anulado, false);

      // Con un vehículo de B no se guarda nada en A.
      assert.deepEqual(await errores(crearIngreso(a.contexto, datos({ vehiculoId: b.bus.id }))), {
        vehiculoId: MENSAJES_INGRESO.vehiculoNoValido,
      });
      assert.deepEqual(await errores(crearIngreso(a.contexto, datos({ vehiculoId: "no-es-uuid" }))), {
        vehiculoId: MENSAJES_INGRESO.vehiculoNoValido,
      });
      assert.equal(await tx.ingreso.count({ where: { empresaId: a.contexto.empresaId } }), 1);

      // Activar el módulo en A no lo activa en B.
      await cambiarModuloIngresos(a.contexto, true);
      assert.equal(await moduloIngresosActivo(b.contexto), false);
    });
  });
});
