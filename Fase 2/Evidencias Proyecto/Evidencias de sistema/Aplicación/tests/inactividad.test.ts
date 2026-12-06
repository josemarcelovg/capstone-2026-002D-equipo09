import assert from "node:assert/strict";
import { test } from "node:test";
import { RUTA_LOGIN } from "../src/lib/acceso.ts";
import {
  COOKIE_ACTIVIDAD,
  LIMITE_SIN_USO_MS,
  MOTIVO_INACTIVIDAD,
  opcionesCookieActividad,
  sesionVencidaPorInactividad,
  URL_LOGIN_POR_INACTIVIDAD,
} from "../src/lib/inactividad.ts";

const AHORA = Date.UTC(2026, 11, 6, 15, 0, 0);
const MINUTO = 60 * 1000;

test("el límite es de 40 minutos", () => {
  assert.equal(LIMITE_SIN_USO_MS, 40 * MINUTO);
});

test("la sesión sigue si la última actividad fue hace menos de 40 minutos", () => {
  assert.equal(sesionVencidaPorInactividad(String(AHORA), AHORA), false);
  assert.equal(sesionVencidaPorInactividad(String(AHORA - 39 * MINUTO), AHORA), false);
  assert.equal(sesionVencidaPorInactividad(String(AHORA - LIMITE_SIN_USO_MS + 1), AHORA), false);
});

test("la sesión vence a los 40 minutos sin usar la aplicación", () => {
  assert.equal(sesionVencidaPorInactividad(String(AHORA - LIMITE_SIN_USO_MS), AHORA), true);
  assert.equal(sesionVencidaPorInactividad(String(AHORA - 41 * MINUTO), AHORA), true);
  assert.equal(sesionVencidaPorInactividad(String(AHORA - 24 * 60 * MINUTO), AHORA), true);
});

test("sin la cookie, o con un valor cambiado, la sesión se da por vencida", () => {
  for (const valor of [undefined, "", "abc", "-5", "1e20", " 123", String(AHORA) + "x"]) {
    assert.equal(sesionVencidaPorInactividad(valor, AHORA), true, String(valor));
  }
});

test("una hora del futuro no alarga la sesión", () => {
  assert.equal(sesionVencidaPorInactividad(String(AHORA + 30 * 1000), AHORA), false);
  assert.equal(sesionVencidaPorInactividad(String(AHORA + 2 * MINUTO), AHORA), true);
  assert.equal(sesionVencidaPorInactividad(String(AHORA + 365 * 24 * 60 * MINUTO), AHORA), true);
});

test("la cookie solo la lee el servidor y dura lo mismo que el límite", () => {
  assert.deepEqual(opcionesCookieActividad(true), {
    httpOnly: true,
    secure: true,
    sameSite: "lax",
    path: "/",
    maxAge: 40 * 60,
  });
  assert.equal(opcionesCookieActividad(false).secure, false);
  assert.match(COOKIE_ACTIVIDAD, /^[a-z_]+$/);
});

test("el aviso de inactividad lleva al inicio de sesión", () => {
  assert.equal(URL_LOGIN_POR_INACTIVIDAD, `${RUTA_LOGIN}?motivo=${MOTIVO_INACTIVIDAD}`);
});
