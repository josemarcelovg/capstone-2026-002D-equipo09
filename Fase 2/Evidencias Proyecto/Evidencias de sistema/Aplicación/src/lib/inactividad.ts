// Cierre de sesión por inactividad: si pasan 40 minutos sin usar la aplicación, hay que
// iniciar sesión de nuevo. No depende de Next.js para poder probarlo directo.

export const MINUTOS_SIN_USO = 40;
export const LIMITE_SIN_USO_MS = MINUTOS_SIN_USO * 60 * 1000;

// Cookie con la hora (en milisegundos) de la última solicitud con sesión. La escribe el servidor,
// firmada: "hora.firma".
export const COOKIE_ACTIVIDAD = "ml_ultima_actividad";

// La página la llama mientras la persona la usa, para que el servidor sepa que sigue ahí.
export const RUTA_ACTIVIDAD = "/api/actividad";

// El inicio de sesión muestra el aviso de inactividad cuando llega con este motivo.
export const MOTIVO_INACTIVIDAD = "inactividad";
export const URL_LOGIN_POR_INACTIVIDAD = `/login?motivo=${MOTIVO_INACTIVIDAD}`;

// Margen para relojes que no coinciden del todo entre el servidor y sus copias.
const MARGEN_FUTURO_MS = 60 * 1000;

// Hora en milisegundos, un punto y la firma (HMAC-SHA256 en base64url: 43 caracteres).
const FORMATO_COOKIE = /^(\d{1,15})\.([A-Za-z0-9_-]{43})$/;

// Clave para firmar la cookie. Sirve SECRETO_SESION si está; si no, se saca de DATABASE_URL,
// que el servidor ya tiene y nunca llega al navegador. Sin ninguna de las dos no hay clave, y
// entonces toda sesión se da por vencida.
export function secretoDeActividad(entorno: Record<string, string | undefined>) {
  const propio = entorno.SECRETO_SESION?.trim();
  if (propio) return propio;
  const base = entorno.DATABASE_URL?.trim();
  return base ? `micrologist-actividad:${base}` : null;
}

// La firma va atada a la sesión de Supabase (session_id), para que la cookie de una sesión no
// sirva en otra. Si no viene session_id se usa el usuario (sub).
export function idDeSesion(claims: { session_id?: unknown; sub?: unknown }) {
  for (const valor of [claims.session_id, claims.sub]) {
    if (typeof valor === "string" && valor !== "") return valor;
  }
  return null;
}

// Lo mismo, leyendo el token que entrega Supabase al iniciar sesión. No revisa la firma del
// token: solo se usa con el que Supabase acaba de responder.
export function idDeSesionDelToken(token: string) {
  try {
    const parte = token.split(".")[1];
    if (!parte) return null;
    const bytes = Uint8Array.from(atob(desdeBase64Url(parte)), (letra) => letra.charCodeAt(0));
    const claims: unknown = JSON.parse(new TextDecoder().decode(bytes));
    return claims && typeof claims === "object" ? idDeSesion(claims) : null;
  } catch {
    return null;
  }
}

// Valor de la cookie para esta sesión y esta hora.
export async function valorCookieActividad(sesion: string, ahora: number, secreto: string) {
  const firma = await crypto.subtle.sign("HMAC", await claveHmac(secreto), mensaje(sesion, ahora));
  return `${ahora}.${aBase64Url(new Uint8Array(firma))}`;
}

// Decide si la sesión venció. Sin la cookie, con la firma mala (alguien cambió la hora, la
// copió de otra sesión o la armó a mano) o con una hora del futuro, se da por vencida: así nadie
// puede alargar su sesión borrando o cambiando la cookie.
export async function sesionVencidaPorInactividad(
  valorCookie: string | undefined,
  sesion: string,
  ahora: number,
  secreto: string,
) {
  const partes = valorCookie ? FORMATO_COOKIE.exec(valorCookie) : null;
  if (!partes) return true;
  const ultima = Number(partes[1]);
  if (ultima > ahora + MARGEN_FUTURO_MS) return true;
  if (ahora - ultima >= LIMITE_SIN_USO_MS) return true;

  const firma = Uint8Array.from(atob(desdeBase64Url(partes[2])), (letra) => letra.charCodeAt(0));
  const valida = await crypto.subtle.verify(
    "HMAC",
    await claveHmac(secreto),
    firma,
    mensaje(sesion, ultima),
  );
  return !valida;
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

// La hora va primero porque solo tiene dígitos: así no se confunde con el id de la sesión.
function mensaje(sesion: string, hora: number) {
  return new TextEncoder().encode(`${hora}.${sesion}`);
}

let claveGuardada: { secreto: string; clave: Promise<CryptoKey> } | null = null;

function claveHmac(secreto: string) {
  if (claveGuardada?.secreto !== secreto) {
    const clave = crypto.subtle.importKey(
      "raw",
      new TextEncoder().encode(secreto),
      { name: "HMAC", hash: "SHA-256" },
      false,
      ["sign", "verify"],
    );
    claveGuardada = { secreto, clave };
  }
  return claveGuardada.clave;
}

function aBase64Url(bytes: Uint8Array) {
  let texto = "";
  for (const byte of bytes) texto += String.fromCharCode(byte);
  return btoa(texto).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function desdeBase64Url(valor: string) {
  const base64 = valor.replace(/-/g, "+").replace(/_/g, "/");
  return base64 + "=".repeat((4 - (base64.length % 4)) % 4);
}
