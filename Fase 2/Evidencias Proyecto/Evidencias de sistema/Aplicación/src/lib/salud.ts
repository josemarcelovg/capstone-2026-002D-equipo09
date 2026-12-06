// Revisión para el monitor de disponibilidad (UptimeRobot, CP-REN-05).
// El login no usa la base de datos, así que revisarlo no basta para saber si la aplicación
// funciona: el 06-12-2026 el login respondía bien mientras las demás páginas fallaban porque
// faltaba una migración en producción (ERR-05). Esta revisión lee cada tabla con todas las
// columnas que espera la aplicación. Falla si la base no responde o si a una tabla le falta
// una columna.

export type RevisionDeTabla = () => Promise<unknown>;

export type EstadoDeSalud = { estado: "ok" } | { estado: "sin base" };

// Corre todas las revisiones a la vez. Nunca lanza un error: el detalle queda en el registro
// del servidor y la respuesta no lo muestra.
export async function revisarSalud(revisiones: RevisionDeTabla[]): Promise<EstadoDeSalud> {
  const resultados = await Promise.allSettled(revisiones.map((revisar) => revisar()));
  const fallas = resultados.filter((resultado) => resultado.status === "rejected");
  for (const falla of fallas) console.error("La revisión de salud de la base falló.", falla.reason);
  return fallas.length === 0 ? { estado: "ok" } : { estado: "sin base" };
}

// 200 si todo responde y 503 si no, sin guardar la respuesta en ninguna caché.
export function respuestaDeSalud(salud: EstadoDeSalud) {
  return Response.json(salud, {
    status: salud.estado === "ok" ? 200 : 503,
    headers: { "Cache-Control": "no-store" },
  });
}
