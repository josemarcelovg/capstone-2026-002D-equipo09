import assert from "node:assert/strict";
import { test } from "node:test";
import {
  DIAS_MAXIMOS_DEL_PERIODO,
  formatearPesos,
  inicioDelMes,
  leerMonto,
  leerPeriodo,
  MONTO_MAXIMO,
  periodoDelMes,
  preguntaAnular,
  sePuedeModificar,
  textoCantidad,
  totalDeIngresos,
  validarIngreso,
} from "../src/lib/ingresos.ts";

// Ejemplos de JOA-56, sección 5: hoy es 06-12-2026 en Chile.

const HOY = "2026-12-06";
const VEHICULO = "a1000000-0000-4000-8000-000000000001";

const ingreso = (cambios: Record<string, unknown> = {}) => ({
  fecha: "05-12-2026",
  monto: "150.000",
  vehiculoId: VEHICULO,
  descripcion: "Recaudación del día",
  ...cambios,
});

function errores(datos: Record<string, unknown>) {
  const resultado = validarIngreso(datos, HOY);
  return resultado.ok ? {} : resultado.errores;
}

test("acepta un ingreso con vehículo y descripción, y lo deja listo para guardar (PB-22, criterio 1)", () => {
  assert.deepEqual(validarIngreso(ingreso(), HOY), {
    ok: true,
    datos: { fecha: "2026-12-05", monto: 150000, vehiculoId: VEHICULO, descripcion: "Recaudación del día" },
  });
});

test("el vehículo y la descripción son opcionales: sirve para recaudación diaria o por servicio (PB-22, criterio 2)", () => {
  assert.deepEqual(validarIngreso(ingreso({ vehiculoId: "", descripcion: "  " }), HOY), {
    ok: true,
    datos: { fecha: "2026-12-05", monto: 150000, vehiculoId: null, descripcion: null },
  });
  const sinCampos = validarIngreso({ fecha: "2026-12-06", monto: "85000" }, HOY);
  assert.deepEqual(sinCampos, {
    ok: true,
    datos: { fecha: "2026-12-06", monto: 85000, vehiculoId: null, descripcion: null },
  });
});

test("lee el monto con o sin puntos y con signo peso", () => {
  for (const [texto, monto] of [
    ["15000", 15000],
    ["15.000", 15000],
    ["$15.000", 15000],
    ["$ 1.250.000", 1250000],
    ["1", 1],
  ] as const) {
    assert.equal(leerMonto(texto), monto, texto);
  }
  for (const texto of ["15000,5", "15.0000", "1.5", "-500", "abc", "15 000", ""]) {
    assert.equal(leerMonto(texto), null, texto);
  }
});

test("el monto debe ser un entero mayor que cero (PB-22, criterio 3)", () => {
  const noValido = "El monto debe ser un número entero mayor que cero, sin decimales.";
  assert.deepEqual(errores(ingreso({ monto: "" })), { monto: "Ingresa el monto." });
  assert.deepEqual(errores(ingreso({ monto: undefined })), { monto: "Ingresa el monto." });
  for (const monto of ["0", "-1000", "1500,5", "mil", "0.000"]) {
    assert.deepEqual(errores(ingreso({ monto })), { monto: noValido }, monto);
  }
  assert.equal(validarIngreso(ingreso({ monto: "1" }), HOY).ok, true);
  assert.equal(validarIngreso(ingreso({ monto: String(MONTO_MAXIMO) }), HOY).ok, true);
  assert.deepEqual(errores(ingreso({ monto: "1.000.000.000" })), {
    monto: "El monto puede ser de hasta $999.999.999.",
  });
});

test("la fecha es obligatoria, puede ser pasada o de hoy, pero no futura", () => {
  assert.equal(validarIngreso(ingreso({ fecha: "06-12-2026" }), HOY).ok, true);
  assert.equal(validarIngreso(ingreso({ fecha: "2025-01-15" }), HOY).ok, true);
  assert.deepEqual(errores(ingreso({ fecha: "07-12-2026" })), { fecha: "La fecha no puede ser posterior a hoy." });
  assert.deepEqual(errores(ingreso({ fecha: "" })), { fecha: "Selecciona la fecha del ingreso." });
  assert.deepEqual(errores(ingreso({ fecha: "31-02-2026" })), { fecha: "Selecciona la fecha del ingreso." });
});

test("la descripción puede tener hasta 200 caracteres", () => {
  assert.equal(validarIngreso(ingreso({ descripcion: "a".repeat(200) }), HOY).ok, true);
  assert.deepEqual(errores(ingreso({ descripcion: "a".repeat(201) })), {
    descripcion: "La descripción puede tener hasta 200 caracteres.",
  });
});

test("descarta los campos que no son del ingreso, como empresa_id o anulado", () => {
  const resultado = validarIngreso(ingreso({ empresaId: "otra", anulado: "true" }), HOY);
  assert.ok(resultado.ok);
  assert.deepEqual(Object.keys(resultado.datos).sort(), ["descripcion", "fecha", "monto", "vehiculoId"]);
});

test("muestra un mensaje por cada campo con error", () => {
  assert.deepEqual(errores({ fecha: "", monto: "0", descripcion: "a".repeat(201) }), {
    fecha: "Selecciona la fecha del ingreso.",
    monto: "El monto debe ser un número entero mayor que cero, sin decimales.",
    descripcion: "La descripción puede tener hasta 200 caracteres.",
  });
});

test("un ingreso anulado ya no se edita ni se anula (PB-22, criterio 4)", () => {
  assert.equal(sePuedeModificar({ anulado: false }), true);
  assert.equal(sePuedeModificar({ anulado: true }), false);
});

test("sin fechas, el período es el mes en curso hasta hoy (PB-23)", () => {
  assert.equal(inicioDelMes(HOY), "2026-12-01");
  assert.deepEqual(leerPeriodo({}, HOY), { periodo: { desde: "2026-12-01", hasta: HOY } });
  assert.deepEqual(leerPeriodo({ desde: "2026-11-01", hasta: "2026-11-30" }, HOY), {
    periodo: { desde: "2026-11-01", hasta: "2026-11-30" },
  });
  assert.deepEqual(leerPeriodo({ desde: "2026-11-15" }, HOY), { periodo: { desde: "2026-11-15", hasta: HOY } });
});

test("un período con fechas que no sirven vuelve al mes en curso y dice por qué (PB-23)", () => {
  const mes = { desde: "2026-12-01", hasta: HOY };
  assert.deepEqual(leerPeriodo({ desde: "2026-02-31", hasta: HOY }, HOY), {
    periodo: mes,
    error: "Revisa las fechas del período.",
  });
  assert.deepEqual(leerPeriodo({ desde: "2026-12-05", hasta: "2026-12-01" }, HOY), {
    periodo: mes,
    error: "La fecha \"Desde\" no puede ser posterior a \"Hasta\".",
  });
  assert.equal(DIAS_MAXIMOS_DEL_PERIODO, 366);
  assert.deepEqual(leerPeriodo({ desde: "2025-12-05", hasta: "2026-12-06" }, HOY), {
    periodo: mes,
    error: "El período puede abarcar hasta un año.",
  });
  assert.deepEqual(leerPeriodo({ desde: "2025-12-06", hasta: "2026-12-06" }, HOY), {
    periodo: { desde: "2025-12-06", hasta: "2026-12-06" },
  });
});

test("el mes de un ingreso llega hasta su último día, o hasta hoy si es el mes en curso", () => {
  assert.deepEqual(periodoDelMes("2026-11-18", HOY), { desde: "2026-11-01", hasta: "2026-11-30" });
  assert.deepEqual(periodoDelMes("2024-02-10", HOY), { desde: "2024-02-01", hasta: "2024-02-29" });
  assert.deepEqual(periodoDelMes("2026-12-02", HOY), { desde: "2026-12-01", hasta: HOY });
});

test("el total suma solo los ingresos que no están anulados (PB-23, criterio 1)", () => {
  assert.equal(
    totalDeIngresos([
      { monto: 150000, anulado: false },
      { monto: 85000, anulado: false },
      { monto: 999999, anulado: true },
    ]),
    235000,
  );
  assert.equal(totalDeIngresos([]), 0);
  assert.equal(textoCantidad(1), "1 ingreso");
  assert.equal(textoCantidad(0), "0 ingresos");
  assert.equal(textoCantidad(12), "12 ingresos");
});

test("los anulados del período se cuentan aparte", () => {
  assert.equal(textoCantidad(0, 1), "0 ingresos (1 anulado)");
  assert.equal(textoCantidad(3, 2), "3 ingresos (2 anulados)");
  assert.equal(textoCantidad(1, 1), "1 ingreso (1 anulado)");
  assert.equal(textoCantidad(2, 0), "2 ingresos");
});

test("los montos se muestran en pesos chilenos con punto de miles", () => {
  assert.equal(formatearPesos(150000), "$150.000");
  assert.equal(formatearPesos(1250000), "$1.250.000");
  assert.equal(formatearPesos(0), "$0");
});

test("la confirmación de anular dice el monto, la fecha y la patente (JOA-56, sección 3.3)", () => {
  assert.equal(
    preguntaAnular({ fecha: "2026-12-05", monto: 150000, patente: "BBCD12" }),
    "¿Anular el ingreso de $150.000 del 05-12-2026 (BBCD-12)? No se borra y deja de sumar en el total.",
  );
  assert.equal(
    preguntaAnular({ fecha: "2026-12-05", monto: 85000, patente: null }),
    "¿Anular el ingreso de $85.000 del 05-12-2026? No se borra y deja de sumar en el total.",
  );
});
