import { calcularEstado, type EstadoDocumento, type TipoDocumento } from "./documentos.ts";

// Reporte de documentos de un vehículo y su conductor, para acreditarlo ante un cliente
// (prueba con usuarios, SIM-16, Usuario 4; reglas en JOA-57).

// Documentos que se esperan en Chile para un vehículo de transporte y para su conductor.
export const OBLIGATORIOS_VEHICULO: readonly TipoDocumento[] = ["revision_tecnica", "soap", "permiso_circulacion"];
export const OBLIGATORIOS_CONDUCTOR: readonly TipoDocumento[] = ["licencia_conducir"];

type DocumentoResumido = { tipo: string; fechaVencimiento: string };

export type Resumen = {
  conteo: Record<EstadoDocumento, number>;
  faltan: string[];
  alDia: boolean;
};

// Cuenta los documentos por estado y anota los obligatorios que no están registrados.
export function resumirDocumentos(
  documentos: DocumentoResumido[],
  obligatorios: readonly string[],
  hoy: string,
): Resumen {
  const conteo: Record<EstadoDocumento, number> = { vencido: 0, por_vencer: 0, vigente: 0 };
  for (const documento of documentos) conteo[calcularEstado(documento.fechaVencimiento, hoy).estado]++;
  const faltan = obligatorios.filter((tipo) => !documentos.some((documento) => documento.tipo === tipo));
  return { conteo, faltan, alDia: conteo.vencido === 0 && faltan.length === 0 };
}

// Junta el resumen del vehículo y el del conductor en uno solo.
export function sumarResumenes(...resumenes: Resumen[]): Resumen {
  return resumenes.reduce(
    (total, resumen) => ({
      conteo: {
        vencido: total.conteo.vencido + resumen.conteo.vencido,
        por_vencer: total.conteo.por_vencer + resumen.conteo.por_vencer,
        vigente: total.conteo.vigente + resumen.conteo.vigente,
      },
      faltan: [...total.faltan, ...resumen.faltan],
      alDia: total.alDia && resumen.alDia,
    }),
    { conteo: { vencido: 0, por_vencer: 0, vigente: 0 }, faltan: [], alDia: true },
  );
}
