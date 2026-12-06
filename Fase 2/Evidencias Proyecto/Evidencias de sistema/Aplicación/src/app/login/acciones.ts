"use server";

import { revalidatePath } from "next/cache";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import {
  accesoDelEntorno,
  mensajeDeErrorDeAcceso,
  RUTA_LOGIN,
  validarCredenciales,
  type ErroresAcceso,
} from "@/lib/acceso";
import { COOKIE_ACTIVIDAD, opcionesCookieActividad } from "@/lib/inactividad";
import { prisma } from "@/lib/prisma";
import { crearClienteSupabase } from "@/lib/supabase";

export type EstadoLogin = { errores: ErroresAcceso; correo: string };

const ERROR_GENERAL = "No pudimos iniciar sesión. Intenta nuevamente.";

// Inicia sesión con Supabase Auth y lleva al listado de vehículos.
export async function iniciarSesion(
  _anterior: EstadoLogin,
  formulario: FormData,
): Promise<EstadoLogin> {
  const correo = String(formulario.get("correo") ?? "");
  const resultado = validarCredenciales({ correo, contrasena: formulario.get("contrasena") });
  if (!resultado.ok) return { errores: resultado.errores, correo };

  const acceso = accesoDelEntorno();
  if (acceso.modo !== "supabase") return { errores: { general: ERROR_GENERAL }, correo };

  try {
    const supabase = await crearClienteSupabase(acceso.url, acceso.clave);
    const { data, error } = await supabase.auth.signInWithPassword({
      email: resultado.datos.correo,
      password: resultado.datos.contrasena,
    });
    if (error) {
      if (error.status !== 400) console.error(error);
      return { errores: { general: mensajeDeErrorDeAcceso(error) }, correo };
    }

    // Sin perfil en la tabla usuario no sabemos de qué empresa es la cuenta.
    const perfil = await prisma.usuario.findUnique({
      where: { id: data.user.id },
      select: { id: true },
    });
    if (!perfil) {
      await supabase.auth.signOut({ scope: "local" });
      return {
        errores: { general: "Tu cuenta no tiene una empresa asignada. Contacta al equipo de MicroLogist." },
        correo,
      };
    }
  } catch (error) {
    console.error(error);
    return { errores: { general: ERROR_GENERAL }, correo };
  }

  // Desde aquí corren los 40 minutos sin uso que cierran la sesión (src/lib/inactividad.ts).
  (await cookies()).set(
    COOKIE_ACTIVIDAD,
    String(Date.now()),
    opcionesCookieActividad(process.env.NODE_ENV === "production"),
  );
  revalidatePath("/", "layout");
  redirect("/");
}

export async function cerrarSesion() {
  const acceso = accesoDelEntorno();
  if (acceso.modo === "supabase") {
    const supabase = await crearClienteSupabase(acceso.url, acceso.clave);
    await supabase.auth.signOut({ scope: "local" });
  }
  (await cookies()).delete(COOKIE_ACTIVIDAD);
  // Borra las páginas privadas que el navegador tenía guardadas.
  revalidatePath("/", "layout");
  redirect(RUTA_LOGIN);
}
