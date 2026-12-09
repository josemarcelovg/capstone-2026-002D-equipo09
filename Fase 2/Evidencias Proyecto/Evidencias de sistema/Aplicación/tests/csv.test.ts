import assert from "node:assert/strict";
import { test } from "node:test";
import { aCsv } from "../src/lib/csv.ts";

const BOM = "﻿";

test("separa con punto y coma, empieza con BOM y termina cada fila con salto de línea", () => {
  assert.equal(
    aCsv([
      ["Fecha", "Monto"],
      ["05-12-2026", 150000],
    ]),
    `${BOM}Fecha;Monto\r\n05-12-2026;150000\r\n`,
  );
});

test("las celdas vacías quedan vacías y se respetan las tildes", () => {
  assert.equal(aCsv([["Revisión técnica", null, undefined, "Muñoz"]]), `${BOM}Revisión técnica;;;Muñoz\r\n`);
});

test("pone entre comillas los textos con punto y coma, comillas o saltos de línea", () => {
  assert.equal(aCsv([['Viaje "ida; vuelta"', "dos\nlíneas"]]), `${BOM}"Viaje ""ida; vuelta""";"dos\nlíneas"\r\n`);
});

test("un texto que Excel tomaría como fórmula se exporta como texto", () => {
  assert.equal(aCsv([["=HYPERLINK(\"x\")", "+56912345678", "-5", "@suma", "Normal"]]), `${BOM}"'=HYPERLINK(""x"")";'+56912345678;'-5;'@suma;Normal\r\n`);
  assert.equal(aCsv([[-5]]), `${BOM}-5\r\n`);
});
