import assert from "node:assert/strict";
import { test } from "node:test";
import { OBLIGATORIOS_CONDUCTOR, OBLIGATORIOS_VEHICULO, resumirDocumentos, sumarResumenes } from "../src/lib/acreditacion.ts";

const HOY = "2026-12-09";

test("un vehículo con sus tres documentos vigentes o por vencer está al día", () => {
  const resumen = resumirDocumentos(
    [
      { tipo: "revision_tecnica", fechaVencimiento: "2027-06-01" },
      { tipo: "soap", fechaVencimiento: "2026-12-20" },
      { tipo: "permiso_circulacion", fechaVencimiento: "2027-03-31" },
    ],
    OBLIGATORIOS_VEHICULO,
    HOY,
  );
  assert.deepEqual(resumen, { conteo: { vencido: 0, por_vencer: 1, vigente: 2 }, faltan: [], alDia: true });
});

test("un documento vencido o uno obligatorio sin registrar deja de estar al día", () => {
  const vencido = resumirDocumentos([{ tipo: "licencia_conducir", fechaVencimiento: "2026-12-08" }], OBLIGATORIOS_CONDUCTOR, HOY);
  assert.equal(vencido.alDia, false);
  assert.equal(vencido.conteo.vencido, 1);
  const faltante = resumirDocumentos([{ tipo: "soap", fechaVencimiento: "2027-01-01" }], OBLIGATORIOS_VEHICULO, HOY);
  assert.deepEqual(faltante.faltan, ["revision_tecnica", "permiso_circulacion"]);
  assert.equal(faltante.alDia, false);
  const hoyVence = resumirDocumentos([{ tipo: "licencia_conducir", fechaVencimiento: HOY }], OBLIGATORIOS_CONDUCTOR, HOY);
  assert.equal(hoyVence.alDia, true);
});

test("el resumen total suma vehículo y conductor", () => {
  const total = sumarResumenes(
    { conteo: { vencido: 0, por_vencer: 1, vigente: 2 }, faltan: [], alDia: true },
    { conteo: { vencido: 1, por_vencer: 0, vigente: 0 }, faltan: ["licencia_conducir"], alDia: false },
  );
  assert.deepEqual(total, { conteo: { vencido: 1, por_vencer: 1, vigente: 2 }, faltan: ["licencia_conducir"], alDia: false });
});
