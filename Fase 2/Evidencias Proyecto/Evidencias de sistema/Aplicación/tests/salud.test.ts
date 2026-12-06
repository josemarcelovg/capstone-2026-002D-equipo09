import assert from "node:assert/strict";
import { test } from "node:test";
import { respuestaDeSalud, revisarSalud } from "../src/lib/salud.ts";

const responde = () => Promise.resolve(null);
const falla = (mensaje: string) => () => Promise.reject(new Error(mensaje));

test("si todas las tablas responden, la base está bien", async () => {
  assert.deepEqual(await revisarSalud([responde, responde, responde]), { estado: "ok" });
});

test("si una tabla falla, por ejemplo por una columna que falta, la base no está bien", async (t) => {
  t.mock.method(console, "error", () => {});
  assert.deepEqual(
    await revisarSalud([responde, falla('The column `empresa.modulo_ingresos` does not exist'), responde]),
    { estado: "sin base" },
  );
});

test("si la base no responde, no lanza el error", async (t) => {
  t.mock.method(console, "error", () => {});
  await assert.doesNotReject(revisarSalud([falla("connect ECONNREFUSED"), falla("connect ECONNREFUSED")]));
});

test("responde 200 o 503, sin detalles y sin caché", async () => {
  const bien = respuestaDeSalud({ estado: "ok" });
  assert.equal(bien.status, 200);
  assert.deepEqual(await bien.json(), { estado: "ok" });
  assert.equal(bien.headers.get("cache-control"), "no-store");

  const mal = respuestaDeSalud({ estado: "sin base" });
  assert.equal(mal.status, 503);
  assert.deepEqual(await mal.json(), { estado: "sin base" });
  assert.equal(mal.headers.get("cache-control"), "no-store");
});
