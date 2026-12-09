import type { Metadata } from "next";
import Link from "next/link";
import { FormularioImportarConductores } from "./formulario-importar";

export const metadata: Metadata = { title: "Cargar conductores desde Excel" };

export default function PaginaImportarConductores() {
  return (
    <>
      <Link href="/conductores" className="text-sm font-medium text-orange-800 hover:underline">
        ← Volver al listado
      </Link>
      <h1 className="mt-2 text-2xl font-bold tracking-tight text-stone-900 sm:text-3xl">Cargar conductores desde Excel</h1>
      <p className="mt-1 mb-4 text-sm text-stone-600">
        Registra a todos tus conductores de una vez. Las licencias y los vehículos se asignan después, desde Documentos y
        desde la ficha de cada vehículo.
      </p>
      <FormularioImportarConductores />
    </>
  );
}
