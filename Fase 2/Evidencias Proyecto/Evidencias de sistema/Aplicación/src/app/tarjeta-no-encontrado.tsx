import type { ReactNode } from "react";
import { IconoBuscar } from "./iconos";

export const CLASE_ENLACE_VOLVER = "mt-4 inline-block font-medium text-orange-800 hover:underline";

// Tarjeta de "No encontrado". Cada sección decide a dónde lleva el enlace para volver.
export function TarjetaNoEncontrado({ children }: { children: ReactNode }) {
  return (
    <div className="rounded-xl border border-stone-200 bg-white shadow-sm px-4 py-12 text-center">
      <span className="mx-auto flex size-12 items-center justify-center rounded-full bg-orange-100 text-orange-800">
        <IconoBuscar className="size-6" />
      </span>
      <h1 className="mt-4 text-2xl font-bold tracking-tight text-stone-900">No encontrado</h1>
      <p className="mt-2 text-stone-700">No encontramos lo que buscas.</p>
      {children}
    </div>
  );
}
