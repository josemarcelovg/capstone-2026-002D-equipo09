"use server";

import { revalidatePath } from "next/cache";
import { redirect, unstable_rethrow } from "next/navigation";
import { validarEmpresa, type ErroresEmpresa } from "@/lib/empresa";
import {
  actualizarMiEmpresa,
  obtenerMiEmpresa,
  RutDeEmpresaDuplicadoError,
  RutYaRegistradoError,
} from "@/lib/empresa-datos";
import { cambiarModuloIngresos } from "@/lib/ingresos-datos";
import { contextoDeLaSesion } from "@/lib/sesion";

// Guarda los datos de la empresa de la sesión.
export async function guardarEmpresa(formulario: FormData): Promise<ErroresEmpresa> {
  // Revisa que los datos tengan la forma esperada, por si llaman la acción sin el formulario.
  if (!(formulario instanceof FormData)) return { general: "No pudimos guardar los datos." };

  try {
    const actual = await obtenerMiEmpresa();
    if (!actual) return { general: "No encontramos los datos de tu empresa." };

    const resultado = validarEmpresa(Object.fromEntries(formulario), actual.rut);
    if (!resultado.ok) return resultado.errores;

    await actualizarMiEmpresa(resultado.datos);
  } catch (error) {
    // Si no hay sesión, se deja pasar la redirección al login.
    unstable_rethrow(error);
    if (error instanceof RutDeEmpresaDuplicadoError) {
      // No se dice que el RUT es de otra empresa.
      return { rut: "No pudimos registrar ese RUT. Revisa que sea el de tu empresa o escríbenos." };
    }
    if (error instanceof RutYaRegistradoError) {
      return { general: "El RUT de tu empresa ya estaba registrado. Recarga la página." };
    }
    console.error(error);
    return { general: "No pudimos guardar los datos. Intenta nuevamente." };
  }

  // Actualiza el nombre de la empresa en el menú.
  revalidatePath("/", "layout");
  redirect("/empresa?mensaje=guardado");
}

// Activa o desactiva el módulo de ingresos de la empresa de la sesión (PB-21).
// Desactivarlo no borra los ingresos registrados.
export async function cambiarModuloDeIngresos(activo: boolean): Promise<string> {
  if (typeof activo !== "boolean") return "No pudimos cambiar el módulo de ingresos.";
  try {
    await cambiarModuloIngresos(await contextoDeLaSesion(), activo);
  } catch (error) {
    unstable_rethrow(error);
    console.error(error);
    return "No pudimos cambiar el módulo de ingresos. Intenta nuevamente.";
  }

  // Muestra u oculta "Ingresos" en el menú.
  revalidatePath("/", "layout");
  redirect(`/empresa?mensaje=${activo ? "ingresos-activado" : "ingresos-desactivado"}`);
}
