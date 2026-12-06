// Cierre de sesión por inactividad: si pasan 40 minutos sin usar la aplicación, hay que
// iniciar sesión de nuevo. No depende de Next.js para poder probarlo directo.

export const MINUTOS_SIN_USO = 40;
export const LIMITE_SIN_USO_MS = MINUTOS_SIN_USO * 60 * 1000;

// Cookie con la hora (en milisegundos) de la última solicitud con sesión. La escribe el servidor.
export const COOKIE_ACTIVIDAD = "ml_ultima_actividad";

// La página la llama mientras la persona la usa, para que el servidor sepa que sigue ahí.
export const RUTA_ACTIVIDAD = "/api/actividad";

// El inicio de sesión muestra el aviso de inactividad cuando llega con este motivo.
export const MOTIVO_INACTIVIDAD = "inactividad";
export const URL_LOGIN_POR_INACTIVIDAD = `/login?motivo=${MOTIVO_INACTIVIDAD}`;

// Margen para relojes que no coinciden del todo entre el servidor y sus copias.
const MARGEN_FUTURO_MS = 60 * 1000;

// Decide si la sesión venció. Sin la cookie, o con una hora inválida o del futuro, se da por
// vencida: así nadie puede alargar su sesión borrando o cambiando la cookie.
export function sesionVencidaPorInactividad(valorCookie: string | undefined, ahora: number) {
  if (!valorCookie || !/^\d+$/.test(valorCookie)) return true;
  const ultima = Number(valorCookie);
  if (ultima > ahora + MARGEN_FUTURO_MS) return true;
  return ahora - ultima >= LIMITE_SIN_USO_MS;
}

// Opciones de la cookie: solo la lee el servidor y dura lo mismo que el límite.
export function opcionesCookieActividad(produccion: boolean) {
  return {
    httpOnly: true,
    secure: produccion,
    sameSite: "lax" as const,
    path: "/",
    maxAge: MINUTOS_SIN_USO * 60,
  };
}
