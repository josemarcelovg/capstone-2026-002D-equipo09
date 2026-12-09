"use server";

import { revalidatePath } from "next/cache";
import { redirect, unstable_rethrow } from "next/navigation";
import {
  marcarConductoresExistentes,
  prepararImportacionConductores,
  type FilaConductor,
} from "@/lib/importar-conductores";
import { crearConductores, RutDuplicadoError, rutsRegistrados } from "@/lib/conductores-datos";

export type ResultadoImportacionConductores = { error?: string; filas?: FilaConductor[] };

// Revisa la planilla contra la base (RUT ya registrados) sin guardar nada.
export async function revisarPlanillaConductores(texto: string): Promise<ResultadoImportacionConductores> {
  const importacion = prepararImportacionConductores(texto);
  if (!importacion.ok) return { error: importacion.error };
  try {
    const existentes = await rutsRegistrados(importacion.filas.map((fila) => fila.rut).filter(Boolean));
    return { filas: marcarConductoresExistentes(importacion.filas, existentes) };
  } catch (error) {
    unstable_rethrow(error);
    console.error(error);
    return { error: "No pudimos revisar la planilla. Intenta nuevamente." };
  }
}

// Registra los conductores de la planilla. Por defecto, todos o ninguno si alguna fila tiene un
// error; con soloCorrectas, registra las filas que están bien y omite las demás.
export async function importarConductores(
  texto: string,
  soloCorrectas = false,
): Promise<ResultadoImportacionConductores> {
  const revision = await revisarPlanillaConductores(texto);
  if (revision.error || !revision.filas) return revision;
  const correctas = revision.filas.filter((fila) => fila.datos);
  const omitidas = revision.filas.length - correctas.length;
  if (correctas.length === 0 || (omitidas > 0 && soloCorrectas !== true)) return revision;

  let cantidad: number;
  try {
    cantidad = await crearConductores(correctas.map((fila) => fila.datos!));
  } catch (error) {
    unstable_rethrow(error);
    if (error instanceof RutDuplicadoError) {
      // Alguien registró uno de estos RUT mientras tanto: se vuelve a revisar.
      return revisarPlanillaConductores(texto);
    }
    console.error(error);
    return { error: "No pudimos registrar los conductores. No se guardó ninguno; intenta nuevamente." };
  }

  revalidatePath("/conductores");
  redirect(`/conductores?mensaje=importados&cantidad=${cantidad}&omitidas=${omitidas}`);
}
