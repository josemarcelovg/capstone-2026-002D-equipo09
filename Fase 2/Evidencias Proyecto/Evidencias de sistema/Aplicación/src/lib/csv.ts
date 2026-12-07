// Archivos CSV para abrir en Excel (exportar documentos e ingresos). Excel en español usa
// punto y coma como separador, y necesita la marca BOM para leer bien las tildes y la ñ.

export type Celda = string | number | null | undefined;

const SEPARADOR = ";";
const BOM = "﻿";

// Un texto que empieza con =, +, - o @ Excel lo ejecuta como fórmula: se antepone un apóstrofo.
// Los números se dejan tal cual, para que Excel los sume.
function aTexto(celda: Celda) {
  if (celda === null || celda === undefined) return "";
  if (typeof celda === "number") return String(celda);
  const texto = /^[=+\-@\t\r]/.test(celda) ? `'${celda}` : celda;
  return /[";\n\r]/.test(texto) ? `"${texto.replaceAll('"', '""')}"` : texto;
}

export function aCsv(filas: Celda[][]) {
  return BOM + filas.map((fila) => fila.map(aTexto).join(SEPARADOR)).join("\r\n") + "\r\n";
}

// Respuesta de descarga con el nombre del archivo, por ejemplo documentos-2026-12-06.csv.
export function respuestaCsv(nombre: string, filas: Celda[][]) {
  return new Response(aCsv(filas), {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="${nombre}"`,
      "Cache-Control": "no-store",
    },
  });
}
