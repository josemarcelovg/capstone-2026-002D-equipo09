// La página la llama mientras la persona usa la aplicación (cierre-por-inactividad.tsx).
// No hace nada más: el proxy (src/proxy.ts) revisa la sesión y anota la hora en la cookie de
// actividad, o responde 401 si la sesión ya venció.
export function POST() {
  return new Response(null, { status: 204 });
}
