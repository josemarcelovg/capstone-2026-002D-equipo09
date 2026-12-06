import { cache } from "react";
import { type ContextoIngresos, moduloIngresosActivo } from "@/lib/ingresos-datos";
import { contextoDeLaSesion } from "@/lib/sesion";

// Base, empresa de la sesión y fecha de hoy en Chile para las funciones de ingresos-datos.ts.
// Devuelve null si la empresa tiene el módulo de ingresos desactivado (JOA-56, criterio 2):
// las páginas responden "No encontrado" y las acciones no guardan nada. Se consulta una vez por
// solicitud, aunque la llamen el layout del listado y la página.
export const contextoDeIngresos = cache(async (): Promise<ContextoIngresos | null> => {
  const contexto = await contextoDeLaSesion();
  return (await moduloIngresosActivo(contexto)) ? contexto : null;
});
