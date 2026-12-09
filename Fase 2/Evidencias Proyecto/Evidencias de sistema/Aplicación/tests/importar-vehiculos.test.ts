import assert from "node:assert/strict";
import { test } from "node:test";
import { leerTabla, marcarExistentes, prepararImportacion } from "../src/lib/importar-vehiculos.ts";

const ANIO = 2026;
const ENCABEZADO = "Patente\tTipo\tMarca\tModelo\tAño\tCapacidad de pasajeros";

test("lee lo copiado desde Excel (tabulaciones), CSV con punto y coma y con comillas", () => {
  assert.deepEqual(leerTabla("a\tb\nc\td\n"), [["a", "b"], ["c", "d"]]);
  assert.deepEqual(leerTabla("﻿a;b\r\n\"x;y\";\"di \"\"hola\"\"\"\r\n;\r\n"), [["a", "b"], ["x;y", 'di "hola"']]);
  assert.deepEqual(leerTabla("a,b\n1,2"), [["a", "b"], ["1", "2"]]);
});

test("una planilla correcta queda lista, con la patente y el tipo normalizados", () => {
  const resultado = prepararImportacion(
    `${ENCABEZADO}\tN° interno\tColor\nsimu-01\tMinibús\tMercedes-Benz\tSprinter 515\t2022\t19 pasajeros\t12\tBlanco\nAB1234\tbus\tVolvo\tB420R\t2.020\t45\t\t`,
    ANIO,
  );
  assert.equal(resultado.ok, true);
  if (!resultado.ok) return;
  assert.equal(resultado.conErrores, 0);
  assert.equal(resultado.filas[0].datos?.patente, "SIMU01");
  assert.equal(resultado.filas[0].datos?.tipo, "minibus");
  assert.equal(resultado.filas[0].datos?.capacidadPasajeros, 19);
  assert.equal(resultado.filas[0].datos?.numeroInterno, "12");
  assert.equal(resultado.filas[1].datos?.anio, 2020);
  assert.equal(resultado.filas[1].datos?.numeroInterno, null);
  assert.equal(resultado.filas[1].datos?.estado, "activo");
});

test("las columnas se reconocen en otro orden y con otros nombres", () => {
  const resultado = prepararImportacion("MARCA;Ano;PPU;Asientos;Modelo;Tipo de vehículo\nHyundai;2021;BBCD12;20;County;Minibus", ANIO);
  assert.equal(resultado.ok && resultado.filas[0].datos?.patente, "BBCD12");
});

test("sin los títulos obligatorios, vacía, solo títulos o con demasiadas filas no se revisa", () => {
  const sinTitulos = prepararImportacion("BBCD12\tBus\tVolvo\tB7R\t2020\t40", ANIO);
  assert.equal(sinTitulos.ok, false);
  assert.match(!sinTitulos.ok ? sinTitulos.error : "", /Falta: Patente, Tipo, Marca, Modelo, Año, Capacidad de pasajeros/);
  assert.equal(prepararImportacion("  ", ANIO).ok, false);
  assert.equal(prepararImportacion(ENCABEZADO, ANIO).ok, false);
  const muchas = [ENCABEZADO, ...Array.from({ length: 501 }, () => "AB1234\tBus\tVolvo\tB7R\t2020\t40")].join("\n");
  const demasiadas = prepararImportacion(muchas, ANIO);
  assert.match(!demasiadas.ok ? demasiadas.error : "", /hasta 500 vehículos/);
});

test("cada fila con error dice por qué, con su número de fila en la planilla", () => {
  const resultado = prepararImportacion(
    `${ENCABEZADO}\nBBCD12\tCamión\tVolvo\tFH\t2020\t2\nXX\tBus\tV\tB7R\t1970\t0\nBBCD-12\tBus\tVolvo\tB7R\t2020\t40`,
    ANIO,
  );
  assert.ok(resultado.ok);
  if (!resultado.ok) return;
  assert.equal(resultado.conErrores, 3);
  assert.equal(resultado.filas[0].numero, 2);
  assert.match(resultado.filas[0].errores.join(" "), /Tipo «Camión» no reconocido/);
  assert.equal(resultado.filas[1].errores.length, 4);
  assert.match(resultado.filas[2].errores.join(" "), /BBCD-12 ya está en la fila 2/);
  assert.ok(resultado.filas.every((fila) => fila.datos === null));
});

test("las patentes que la empresa ya tiene quedan con error", () => {
  const resultado = prepararImportacion(`${ENCABEZADO}\nBBCD12\tBus\tVolvo\tB7R\t2020\t40\nAB1234\tBus\tVolvo\tB7R\t2020\t40`, ANIO);
  assert.ok(resultado.ok);
  if (!resultado.ok) return;
  const filas = marcarExistentes(resultado.filas, ["AB1234"]);
  assert.equal(filas[0].errores.length, 0);
  assert.notEqual(filas[0].datos, null);
  assert.deepEqual(filas[1].errores, ["Ya tienes registrado el vehículo AB-1234."]);
  assert.equal(filas[1].datos, null);
});
