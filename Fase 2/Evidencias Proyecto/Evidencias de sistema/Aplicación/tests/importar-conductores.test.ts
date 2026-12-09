import assert from "node:assert/strict";
import { test } from "node:test";
import {
  marcarConductoresExistentes,
  prepararImportacionConductores,
} from "../src/lib/importar-conductores.ts";

const ENCABEZADO = "Nombre\tRUT\tTeléfono\tCorreo";

test("una planilla correcta queda lista, con RUT, teléfono y correo normalizados", () => {
  const resultado = prepararImportacionConductores(
    `${ENCABEZADO}\nJuan  Pérez\t12.345.678-5\t+56 9 1234 5678\tJUAN@Correo.cl\nAna Soto\t7654321-6\t912345679\t`,
  );
  assert.equal(resultado.ok, true);
  if (!resultado.ok) return;
  assert.equal(resultado.conErrores, 0);
  assert.deepEqual(resultado.filas[0].datos, {
    nombre: "Juan Pérez",
    rut: "12345678-5",
    telefono: "+56912345678",
    email: "juan@correo.cl",
  });
  assert.equal(resultado.filas[1].datos?.email, null);
});

test("las columnas se reconocen en otro orden, con otros nombres y sin la de correo", () => {
  const resultado = prepararImportacionConductores("Celular;RUN;Nombre completo\n912345678;11.111.111-1;Pedro Rojas");
  assert.equal(resultado.ok && resultado.filas[0].datos?.rut, "11111111-1");
});

test("sin los títulos obligatorios, vacía o solo con títulos no se revisa", () => {
  const sinTitulos = prepararImportacionConductores("Juan Pérez\t12345678-5\t912345678");
  assert.match(!sinTitulos.ok ? sinTitulos.error : "", /Falta: Nombre, RUT, Teléfono/);
  assert.equal(prepararImportacionConductores(" ").ok, false);
  assert.match(
    (() => {
      const r = prepararImportacionConductores(ENCABEZADO);
      return r.ok ? "" : r.error;
    })(),
    /ningún conductor/,
  );
});

test("cada fila con error dice qué corregir y su número de fila; los RUT repetidos se marcan", () => {
  const resultado = prepararImportacionConductores(
    `${ENCABEZADO}\nJuan\t12345678-4\t123\tno-es-correo\nAna Soto\t12345678-5\t912345678\t\nLuis Díaz\t12.345.678-5\t912345670\t`,
  );
  assert.equal(resultado.ok, true);
  if (!resultado.ok) return;
  assert.equal(resultado.conErrores, 2);
  const [primera, segunda, tercera] = resultado.filas;
  assert.equal(primera.numero, 2);
  assert.equal(primera.datos, null);
  assert.ok(primera.errores.some((e) => /nombre y apellido/.test(e)));
  assert.ok(primera.errores.some((e) => /dígito verificador/.test(e)));
  assert.ok(primera.errores.some((e) => /9 dígitos/.test(e)));
  assert.ok(primera.errores.some((e) => /correo válido/.test(e)));
  assert.equal(segunda.errores.length, 0);
  assert.deepEqual(tercera.errores, ["El RUT 12.345.678-5 ya está en la fila 3."]);
});

test("los RUT que la empresa ya tiene se marcan, y se avisa si el conductor está desactivado", () => {
  const revision = prepararImportacionConductores(
    `${ENCABEZADO}\nAna Soto\t12345678-5\t912345678\t\nPedro Rojas\t11111111-1\t912345670\t\nLuis Díaz\t7654321-6\t912345671\t`,
  );
  assert.equal(revision.ok, true);
  if (!revision.ok) return;
  const filas = marcarConductoresExistentes(revision.filas, [
    { rut: "12345678-5", activo: true },
    { rut: "11111111-1", activo: false },
  ]);
  assert.equal(filas[0].datos, null);
  assert.match(filas[0].errores[0], /Ya tienes registrado/);
  assert.match(filas[1].errores[0], /desactivado/);
  assert.notEqual(filas[2].datos, null);
});
