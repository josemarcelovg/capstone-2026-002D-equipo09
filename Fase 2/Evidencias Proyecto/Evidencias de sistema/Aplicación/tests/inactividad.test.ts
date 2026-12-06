import assert from "node:assert/strict";
import { test } from "node:test";
import { RUTA_LOGIN } from "../src/lib/acceso.ts";
import {
  COOKIE_ACTIVIDAD,
  idDeSesion,
  idDeSesionDelToken,
  LIMITE_SIN_USO_MS,
  MOTIVO_INACTIVIDAD,
  opcionesCookieActividad,
  secretoDeActividad,
  sesionVencidaPorInactividad,
  URL_LOGIN_POR_INACTIVIDAD,
  valorCookieActividad,
} from "../src/lib/inactividad.ts";

const AHORA = Date.UTC(2026, 11, 6, 15, 0, 0);
const MINUTO = 60 * 1000;
const SESION = "5b0c7f2e-1a2b-4c3d-8e9f-000000000001";
const OTRA_SESION = "5b0c7f2e-1a2b-4c3d-8e9f-000000000002";
const SECRETO = "clave-de-prueba-para-los-tests-de-inactividad";

// Cookie firmada como la escribe el servidor, con la última actividad hace `minutos`.
function cookieDeHace(minutos: number, sesion = SESION, secreto = SECRETO) {
  return valorCookieActividad(sesion, AHORA - minutos * MINUTO, secreto);
}

function vencida(valor: string | undefined, sesion = SESION, secreto = SECRETO) {
  return sesionVencidaPorInactividad(valor, sesion, AHORA, secreto);
}

test("el límite es de 40 minutos", () => {
  assert.equal(LIMITE_SIN_USO_MS, 40 * MINUTO);
});

test("la cookie lleva la hora y una firma", async () => {
  assert.match(await cookieDeHace(0), new RegExp(`^${AHORA}\\.[A-Za-z0-9_-]{43}$`));
});

test("la sesión sigue si la última actividad fue hace menos de 40 minutos", async () => {
  assert.equal(await vencida(await cookieDeHace(0)), false);
  assert.equal(await vencida(await cookieDeHace(39)), false);
  const justoAntes = await valorCookieActividad(SESION, AHORA - LIMITE_SIN_USO_MS + 1, SECRETO);
  assert.equal(await vencida(justoAntes), false);
});

test("la sesión vence a los 40 minutos sin usar la aplicación", async () => {
  assert.equal(await vencida(await cookieDeHace(40)), true);
  assert.equal(await vencida(await cookieDeHace(41)), true);
  assert.equal(await vencida(await cookieDeHace(24 * 60)), true);
});

test("cambiar la hora a mano invalida la cookie", async () => {
  const vieja = await cookieDeHace(41);
  const firma = vieja.split(".")[1];
  assert.equal(await vencida(`${AHORA}.${firma}`), true);
  assert.equal(await vencida(`${AHORA - 5 * MINUTO}.${firma}`), true);
});

test("la cookie de otra sesión o firmada con otra clave no sirve", async () => {
  assert.equal(await vencida(await cookieDeHace(1, OTRA_SESION)), true);
  assert.equal(await vencida(await cookieDeHace(1, SESION, "otra-clave-que-no-es-la-del-servidor")), true);
});

test("sin la cookie, con el formato antiguo o con un valor armado a mano, se da por vencida", async () => {
  const buena = await cookieDeHace(1);
  const valores = [
    undefined,
    "",
    "abc",
    String(AHORA),
    `${AHORA}.`,
    `${AHORA}.${"A".repeat(43)}`,
    `${buena}x`,
    ` ${buena}`,
    `-${buena}`,
  ];
  for (const valor of valores) {
    assert.equal(await vencida(valor), true, String(valor));
  }
});

test("una hora del futuro no alarga la sesión, aunque esté bien firmada", async () => {
  assert.equal(await vencida(await valorCookieActividad(SESION, AHORA + 30 * 1000, SECRETO)), false);
  assert.equal(await vencida(await valorCookieActividad(SESION, AHORA + 2 * MINUTO, SECRETO)), true);
});

test("la clave sale de SECRETO_SESION y, si no está, de DATABASE_URL", () => {
  assert.equal(secretoDeActividad({ SECRETO_SESION: " propia ", DATABASE_URL: "postgres://x" }), "propia");
  assert.equal(secretoDeActividad({ SECRETO_SESION: "", DATABASE_URL: "postgres://x" }), "micrologist-actividad:postgres://x");
  assert.equal(secretoDeActividad({}), null);
  assert.equal(secretoDeActividad({ SECRETO_SESION: "  ", DATABASE_URL: " " }), null);
});

test("la sesión se identifica por session_id y, si no viene, por el usuario", () => {
  assert.equal(idDeSesion({ session_id: SESION, sub: "usuario" }), SESION);
  assert.equal(idDeSesion({ sub: "usuario" }), "usuario");
  assert.equal(idDeSesion({ session_id: "", sub: "usuario" }), "usuario");
  assert.equal(idDeSesion({ session_id: 5 }), null);
  assert.equal(idDeSesion({}), null);
});

test("el id de sesión se lee del token que entrega Supabase", () => {
  const base64url = (texto: string) => Buffer.from(texto).toString("base64url");
  const token = [
    base64url(JSON.stringify({ alg: "HS256", typ: "JWT" })),
    base64url(JSON.stringify({ sub: "usuario", session_id: SESION, nombre: "Ñuñoa ü" })),
    "firma",
  ].join(".");
  assert.equal(idDeSesionDelToken(token), SESION);
  assert.equal(idDeSesionDelToken("no-es-un-token"), null);
  assert.equal(idDeSesionDelToken("a.%%%.c"), null);
  assert.equal(idDeSesionDelToken(`a.${base64url("null")}.c`), null);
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
