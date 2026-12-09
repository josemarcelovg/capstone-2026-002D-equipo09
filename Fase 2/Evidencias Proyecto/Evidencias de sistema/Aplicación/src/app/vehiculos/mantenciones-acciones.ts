"use server";

import { revalidatePath } from "next/cache";
import { redirect, unstable_rethrow } from "next/navigation";
import { MENSAJES_MANTENCION, validarMantencion, type ErroresMantencion } from "@/lib/mantenciones";
import {
  anularMantencion,
  crearMantencion,
  MantencionNoModificableError,
  VehiculoNoEncontradoError,
} from "@/lib/mantenciones-datos";
import { contextoDeLaSesion } from "@/lib/sesion";

// Registra una mantención y vuelve a la ficha del vehículo (JOA-58).
export async function guardarMantencion(vehiculoId: string, formulario: FormData): Promise<ErroresMantencion> {
  if (typeof vehiculoId !== "string" || !(formulario instanceof FormData)) {
    return { general: MENSAJES_MANTENCION.noEncontrada };
  }
  try {
    const contexto = await contextoDeLaSesion();
    const resultado = validarMantencion(Object.fromEntries(formulario), contexto.hoy);
    if (!resultado.ok) return resultado.errores;
    await crearMantencion(contexto, vehiculoId, resultado.datos);
  } catch (error) {
    unstable_rethrow(error);
    if (error instanceof VehiculoNoEncontradoError) return { general: MENSAJES_MANTENCION.noEncontrada };
    console.error(error);
    return { general: MENSAJES_MANTENCION.errorServidor };
  }
  revalidatePath(`/vehiculos/${vehiculoId}`);
  redirect(`/vehiculos/${vehiculoId}?mensaje=mantencion-registrada#mantenciones`);
}

// Anula una mantención registrada por error. Nunca se borra.
export async function anularMantencionDesdePantalla(id: string): Promise<string> {
  if (typeof id !== "string") return MENSAJES_MANTENCION.noEncontrada;
  let vehiculoId: string | null;
  try {
    vehiculoId = await anularMantencion(await contextoDeLaSesion(), id);
  } catch (error) {
    unstable_rethrow(error);
    if (error instanceof MantencionNoModificableError) return MENSAJES_MANTENCION.noModificable;
    console.error(error);
    return MENSAJES_MANTENCION.errorServidor;
  }
  if (!vehiculoId) return MENSAJES_MANTENCION.noEncontrada;
  revalidatePath(`/vehiculos/${vehiculoId}`);
  redirect(`/vehiculos/${vehiculoId}?mensaje=mantencion-anulada#mantenciones`);
}
