import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";
import { accesoDelEntorno, debeRedirigirAlLogin, RUTA_LOGIN } from "@/lib/acceso";
import {
  COOKIE_ACTIVIDAD,
  idDeSesion,
  MOTIVO_INACTIVIDAD,
  opcionesCookieActividad,
  RUTA_ACTIVIDAD,
  secretoDeActividad,
  sesionVencidaPorInactividad,
  valorCookieActividad,
} from "@/lib/inactividad";

// Se ejecuta antes de cada página: renueva la sesión, la cierra si pasaron 40 minutos sin usar
// la aplicación y manda al login a quien no la tiene.
// Igual cada página vuelve a revisar la sesión por su cuenta.

export async function proxy(request: NextRequest) {
  const acceso = accesoDelEntorno();
  if (acceso.modo !== "supabase") return NextResponse.next();

  let respuesta = NextResponse.next({ request });
  const supabase = createServerClient(acceso.url, acceso.clave, {
    cookies: {
      getAll: () => request.cookies.getAll(),
      setAll(cookiesNuevas, encabezados) {
        for (const { name, value } of cookiesNuevas) request.cookies.set(name, value);
        respuesta = NextResponse.next({ request });
        for (const { name, value, options } of cookiesNuevas) {
          respuesta.cookies.set(name, value, options);
        }
        for (const [nombre, valor] of Object.entries(encabezados)) {
          respuesta.headers.set(nombre, valor);
        }
      },
    },
  });

  const { data } = await supabase.auth.getClaims();
  const claims = data?.claims;
  let conSesion = Boolean(claims);
  let vencida = false;

  if (claims) {
    const ahora = Date.now();
    const sesion = idDeSesion(claims);
    const secreto = secretoDeActividad(process.env);
    if (!secreto) console.error("Falta SECRETO_SESION o DATABASE_URL para firmar la cookie de actividad.");

    const vigente =
      sesion !== null &&
      secreto !== null &&
      !(await sesionVencidaPorInactividad(
        request.cookies.get(COOKIE_ACTIVIDAD)?.value,
        sesion,
        ahora,
        secreto,
      ));

    if (vigente) {
      respuesta.cookies.set(
        COOKIE_ACTIVIDAD,
        await valorCookieActividad(sesion, ahora, secreto),
        opcionesCookieActividad(process.env.NODE_ENV === "production"),
      );
    } else {
      // 40 minutos sin usar la aplicación (o la cookie no es válida): se cierra la sesión en
      // Supabase y se borran sus cookies.
      const { error } = await supabase.auth.signOut({ scope: "local" });
      if (error) console.error("No se pudo cerrar en Supabase la sesión vencida.", error.message);
      respuesta = borrarCookiesDeSesion(request);
      conSesion = false;
      vencida = true;
    }
  }

  const ruta = request.nextUrl.pathname;
  // La página pregunta si la sesión sigue: sin sesión responde 401 para que vaya al login.
  if (ruta === RUTA_ACTIVIDAD && !conSesion) {
    return conLasCookiesDe(respuesta, new NextResponse(null, { status: 401 }));
  }

  const redirigir = debeRedirigirAlLogin({
    ruta,
    conSesion,
    esAccion: request.headers.has("next-action"),
  });
  if (!redirigir) return respuesta;

  const login = new URL(RUTA_LOGIN, request.url);
  if (vencida) login.searchParams.set("motivo", MOTIVO_INACTIVIDAD);
  return conLasCookiesDe(respuesta, NextResponse.redirect(login));
}

// Borra las cookies de Supabase y la de actividad, en la solicitud (para que la página ya no vea
// la sesión) y en la respuesta (para que el navegador las elimine). No depende de que Supabase
// responda: si no se pudo cerrar allá, igual se cierra en el navegador.
function borrarCookiesDeSesion(request: NextRequest) {
  const nombres = request.cookies
    .getAll()
    .map(({ name }) => name)
    .filter((nombre) => nombre.startsWith("sb-") || nombre === COOKIE_ACTIVIDAD);
  for (const nombre of nombres) request.cookies.delete(nombre);
  const respuesta = NextResponse.next({ request });
  for (const nombre of nombres) respuesta.cookies.set(nombre, "", { path: "/", maxAge: 0 });
  return respuesta;
}

function conLasCookiesDe(origen: NextResponse, destino: NextResponse) {
  for (const cookie of origen.cookies.getAll()) destino.cookies.set(cookie);
  return destino;
}

export const config = {
  // Todo menos los archivos estáticos (CSS, JS e imágenes).
  matcher: ["/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico)$).*)"],
};
