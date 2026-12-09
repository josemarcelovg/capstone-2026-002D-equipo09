import type { NextRequest } from "next/server";
import { respuestaCsv } from "@/lib/csv";
import {
  calcularEstado,
  describirVencimiento,
  ESTADOS_DOCUMENTO,
  ETIQUETA_ESTADO_DOCUMENTO,
  nombreDelDocumento,
  TIPOS_DOCUMENTO,
} from "@/lib/documentos";
import { listarDocumentos } from "@/lib/documentos-datos";
import { formatearFecha, hoyEnChile } from "@/lib/fechas";

// Descarga el listado de documentos en CSV para Excel, con los mismos filtros de la pantalla.
// Sirve para acreditar los documentos ante un cliente o una fiscalización.
export async function GET(request: NextRequest) {
  const parametros = request.nextUrl.searchParams;
  const estado = ESTADOS_DOCUMENTO.find((valor) => valor === parametros.get("estado"));
  const tipo = TIPOS_DOCUMENTO.find((valor) => valor === parametros.get("tipo"));
  const incluirInactivos = parametros.get("inactivos") === "1";
  const hoy = hoyEnChile();

  // La empresa sale de la sesión; sin sesión, redirige al inicio de sesión.
  const documentos = await listarDocumentos({ estado, tipo, incluirInactivos });

  return respuestaCsv(`documentos-${hoy}.csv`, [
    ["Documento", "Es de", "Vehículo o conductor", "Dueño activo", "Vence", "Estado", "Detalle", "Observaciones"],
    ...documentos.map((documento) => [
      nombreDelDocumento(documento),
      documento.dueno.tipo === "vehiculo" ? "Vehículo" : "Conductor",
      documento.dueno.nombre,
      documento.dueno.activo ? "Sí" : "No",
      formatearFecha(documento.fechaVencimiento),
      ETIQUETA_ESTADO_DOCUMENTO[calcularEstado(documento.fechaVencimiento, hoy).estado],
      describirVencimiento(documento.fechaVencimiento, hoy),
      documento.observaciones,
    ]),
  ]);
}
