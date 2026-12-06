"use server";

import { revalidatePath } from "next/cache";
import { redirect, unstable_rethrow } from "next/navigation";
import { MENSAJES_INGRESO, periodoDelMes, validarIngreso, type ErroresIngreso } from "@/lib/ingresos";
import {
  actualizarIngreso,
  anularIngreso,
  crearIngreso,
  IngresoNoModificableError,
  IngresoNoValidoError,
} from "@/lib/ingresos-datos";
import { contextoDeIngresos } from "@/lib/ingresos-sesion";

const NO_ENCONTRADO = "No encontramos el ingreso. Vuelve a los ingresos.";

// Después de guardar se vuelve al listado, en el mes del ingreso.
function volverAlMes(fecha: string, hoy: string, mensaje: string) {
  const { desde, hasta } = periodoDelMes(fecha, hoy);
  return `/ingresos?desde=${desde}&hasta=${hasta}&mensaje=${mensaje}`;
}

// Registra un ingreso nuevo o guarda los cambios de uno existente. Vuelve al mes del ingreso.
export async function guardarIngreso(id: string | null, formulario: FormData): Promise<ErroresIngreso> {
  // Revisa que los datos tengan la forma esperada, por si llaman la acción sin el formulario.
  if (!(formulario instanceof FormData) || (id !== null && typeof id !== "string")) {
    return { general: NO_ENCONTRADO };
  }

  let destino: string;
  try {
    const contexto = await contextoDeIngresos();
    if (!contexto) return { general: MENSAJES_INGRESO.moduloInactivo };
    const resultado = validarIngreso(Object.fromEntries(formulario), contexto.hoy);
    if (!resultado.ok) return resultado.errores;

    if (id !== null) {
      if (!(await actualizarIngreso(contexto, id, resultado.datos))) return { general: NO_ENCONTRADO };
    } else {
      await crearIngreso(contexto, resultado.datos);
    }
    destino = volverAlMes(resultado.datos.fecha, contexto.hoy, id !== null ? "editado" : "registrado");
  } catch (error) {
    // Si no hay sesión, se deja pasar la redirección al login.
    unstable_rethrow(error);
    if (error instanceof IngresoNoValidoError) return error.errores;
    if (error instanceof IngresoNoModificableError) return { general: MENSAJES_INGRESO.noModificable };
    console.error(error);
    return { general: MENSAJES_INGRESO.errorServidor };
  }

  revalidatePath("/ingresos");
  redirect(destino);
}

// Marca el ingreso como anulado. Nunca se borra.
export async function anularDesdePantalla(id: string): Promise<string> {
  if (typeof id !== "string") return NO_ENCONTRADO;

  let destino: string | undefined;
  try {
    const contexto = await contextoDeIngresos();
    if (!contexto) return MENSAJES_INGRESO.moduloInactivo;
    const ingreso = await anularIngreso(contexto, id);
    if (ingreso) destino = volverAlMes(ingreso.fecha, contexto.hoy, "anulado");
  } catch (error) {
    unstable_rethrow(error);
    if (error instanceof IngresoNoModificableError) return MENSAJES_INGRESO.noModificable;
    console.error(error);
    return MENSAJES_INGRESO.errorServidor;
  }
  if (!destino) return NO_ENCONTRADO;

  revalidatePath("/ingresos");
  redirect(destino);
}
