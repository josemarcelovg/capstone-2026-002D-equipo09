import assert from "node:assert/strict";
import { test } from "node:test";
import {
  costoTotal,
  describirProxima,
  estadoDeLaProxima,
  leerKilometros,
  proximaMantencion,
  validarMantencion,
  type Mantencion,
} from "../src/lib/mantenciones.ts";

const HOY = "2026-12-09";

const base = {
  fecha: "2026-12-01",
  tipo: "preventiva",
  descripcion: "Cambio de aceite y filtros",
  kilometraje: "",
  costo: "",
  taller: "",
  proximaFecha: "",
  proximoKilometraje: "",
};

test("una mantención con solo lo obligatorio es válida y lo opcional queda en null", () => {
  const resultado = validarMantencion(base, HOY);
  assert.ok(resultado.ok);
  if (!resultado.ok) return;
  assert.deepEqual(resultado.datos, {
    fecha: "2026-12-01",
    tipo: "preventiva",
    descripcion: "Cambio de aceite y filtros",
    kilometraje: null,
    costo: null,
    taller: null,
    proximaFecha: null,
    proximoKilometraje: null,
  });
});

test("lee kilómetros y costos como los escribe la gente", () => {
  assert.equal(leerKilometros("125.000"), 125000);
  assert.equal(leerKilometros("125000 km"), 125000);
  assert.equal(leerKilometros("12,5"), null);
  const resultado = validarMantencion({ ...base, kilometraje: "125.000", costo: "$180.000", proximoKilometraje: "135000" }, HOY);
  assert.ok(resultado.ok);
  if (!resultado.ok) return;
  assert.equal(resultado.datos.kilometraje, 125000);
  assert.equal(resultado.datos.costo, 180000);
  assert.equal(resultado.datos.proximoKilometraje, 135000);
});

test("rechaza fecha futura, sin tipo, descripción corta y próxima antes de esta", () => {
  const resultado = validarMantencion(
    { ...base, fecha: "2026-12-10", tipo: "", descripcion: "ok", proximaFecha: "2026-12-01", kilometraje: "100000", proximoKilometraje: "90000" },
    HOY,
  );
  assert.equal(resultado.ok, false);
  if (resultado.ok) return;
  assert.deepEqual(Object.keys(resultado.errores).sort(), ["descripcion", "fecha", "tipo"]);
  // La próxima se compara con esta cuando los demás campos ya están bien.
  const cruzado = validarMantencion({ ...base, kilometraje: "100000", proximoKilometraje: "90000" }, HOY);
  assert.match(!cruzado.ok ? cruzado.errores.proximoKilometraje ?? "" : "", /mayores que los de esta/);
  const antes = validarMantencion({ ...base, proximaFecha: "2026-11-30" }, HOY);
  assert.match(!antes.ok ? antes.errores.proximaFecha ?? "" : "", /posterior a esta/);
  const lejana = validarMantencion({ ...base, proximaFecha: "2032-01-01" }, HOY);
  assert.match(!lejana.ok ? lejana.errores.proximaFecha ?? "" : "", /5 años/);
});

const m = (datos: Partial<Mantencion>): Mantencion => ({
  id: crypto.randomUUID(),
  fecha: "2026-06-01",
  tipo: "preventiva",
  descripcion: "Mantención",
  kilometraje: null,
  costo: null,
  taller: null,
  proximaFecha: null,
  proximoKilometraje: null,
  anulada: false,
  ...datos,
});

test("la próxima sale de la última mantención no anulada que la tiene anotada", () => {
  const proxima = proximaMantencion(
    [
      m({ fecha: "2026-06-01", proximaFecha: "2026-12-01", kilometraje: 100000 }),
      m({ fecha: "2026-11-01", proximaFecha: "2027-05-01", proximoKilometraje: 120000, kilometraje: 110000 }),
      m({ fecha: "2026-12-01", proximaFecha: "2026-12-05", anulada: true, kilometraje: 999999 }),
      m({ fecha: "2026-11-20", tipo: "correctiva", kilometraje: 112000 }),
    ],
    HOY,
  );
  assert.deepEqual(proxima, { fecha: "2027-05-01", kilometraje: 120000, ultimoKilometraje: 112000, estado: "al_dia" });
  assert.equal(proximaMantencion([m({})], HOY), null);
});

test("atrasada si pasó la fecha o los kilómetros; pronto a 15 días o 1.000 km", () => {
  assert.equal(estadoDeLaProxima({ fecha: "2026-12-08", kilometraje: null, ultimoKilometraje: null }, HOY), "atrasada");
  assert.equal(estadoDeLaProxima({ fecha: "2026-12-24", kilometraje: null, ultimoKilometraje: null }, HOY), "pronto");
  assert.equal(estadoDeLaProxima({ fecha: "2026-12-25", kilometraje: null, ultimoKilometraje: null }, HOY), "al_dia");
  assert.equal(estadoDeLaProxima({ fecha: null, kilometraje: 120000, ultimoKilometraje: 120500 }, HOY), "atrasada");
  assert.equal(estadoDeLaProxima({ fecha: "2027-06-01", kilometraje: 120000, ultimoKilometraje: 119000 }, HOY), "pronto");
  assert.equal(estadoDeLaProxima({ fecha: null, kilometraje: 120000, ultimoKilometraje: null }, HOY), "al_dia");
});

test("texto de la próxima y costo total sin las anuladas", () => {
  assert.equal(describirProxima({ fecha: "2027-01-15", kilometraje: 130000 }), "el 15-01-2027 o a los 130.000 km");
  assert.equal(describirProxima({ fecha: null, kilometraje: 130000 }), "a los 130.000 km");
  assert.equal(costoTotal([m({ costo: 100000 }), m({ costo: 50000, anulada: true }), m({ costo: null })]), 100000);
});
