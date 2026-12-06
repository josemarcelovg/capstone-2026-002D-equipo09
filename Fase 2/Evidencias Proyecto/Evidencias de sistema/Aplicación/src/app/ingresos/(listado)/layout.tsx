import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { contextoDeIngresos } from "@/lib/ingresos-sesion";

// Con el módulo desactivado, el listado responde "No encontrado" con el código 404, igual que
// registrar y la ficha (JOA-56, criterio 2). Se revisa aquí y no solo en la página porque la
// página está dentro de "Cargando ingresos…" (loading.tsx): cuando ella lo revisa, la respuesta
// ya salió con 200.
export default async function LayoutListadoIngresos({ children }: { children: ReactNode }) {
  if (!(await contextoDeIngresos())) notFound();
  return children;
}
