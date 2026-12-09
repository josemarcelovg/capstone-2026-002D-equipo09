"use server";

import { revalidatePath } from "next/cache";
import { redirect, unstable_rethrow } from "next/navigation";
import { marcarExistentes, prepararImportacion, type FilaImportada } from "@/lib/importar-vehiculos";
import { crearVehiculos, PatenteDuplicadaError, patentesRegistradas } from "@/lib/vehiculos-datos";

export type ResultadoImportacion = { error?: string; filas?: FilaImportada[] };

// Revisa la planilla contra la base (patentes ya registradas) sin guardar nada.
export async function revisarPlanilla(texto: string): Promise<ResultadoImportacion> {
  const importacion = prepararImportacion(texto);
  if (!importacion.ok) return { error: importacion.error };
  try {
    const existentes = await patentesRegistradas(importacion.filas.map((fila) => fila.patente).filter(Boolean));
    return { filas: marcarExistentes(importacion.filas, existentes) };
  } catch (error) {
    unstable_rethrow(error);
    console.error(error);
    return { error: "No pudimos revisar la planilla. Intenta nuevamente." };
  }
}

// Registra todos los vehículos de la planilla, o ninguno si alguna fila tiene un error.
export async function importarVehiculos(texto: string): Promise<ResultadoImportacion> {
  const revision = await revisarPlanilla(texto);
  if (revision.error || !revision.filas) return revision;
  if (revision.filas.some((fila) => !fila.datos)) return revision;

  let cantidad: number;
  try {
    cantidad = await crearVehiculos(revision.filas.map((fila) => fila.datos!));
  } catch (error) {
    unstable_rethrow(error);
    if (error instanceof PatenteDuplicadaError) {
      // Alguien registró una de estas patentes mientras tanto: se vuelve a revisar.
      return revisarPlanilla(texto);
    }
    console.error(error);
    return { error: "No pudimos registrar los vehículos. No se guardó ninguno; intenta nuevamente." };
  }

  revalidatePath("/vehiculos");
  redirect(`/vehiculos?mensaje=importados&cantidad=${cantidad}`);
}
