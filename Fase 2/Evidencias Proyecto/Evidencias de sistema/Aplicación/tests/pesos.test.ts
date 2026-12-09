import assert from "node:assert/strict";
import { test } from "node:test";
import { formatearPesos, leerMonto } from "../src/lib/pesos.ts";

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

test("los montos se muestran en pesos chilenos con punto de miles", () => {
  assert.equal(formatearPesos(150000), "$150.000");
  assert.equal(formatearPesos(1250000), "$1.250.000");
  assert.equal(formatearPesos(0), "$0");
});
