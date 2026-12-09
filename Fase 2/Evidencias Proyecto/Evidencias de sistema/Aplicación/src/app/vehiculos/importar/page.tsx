import type { Metadata } from "next";
import Link from "next/link";
import { FormularioImportar } from "./formulario-importar";

export const metadata: Metadata = { title: "Cargar vehículos desde Excel" };

export default function PaginaImportarVehiculos() {
  return (
    <>
      <Link href="/vehiculos" className="text-sm font-medium text-orange-800 hover:underline">
        ← Volver al listado
      </Link>
      <h1 className="mt-2 text-2xl font-bold tracking-tight text-stone-900 sm:text-3xl">Cargar vehículos desde Excel</h1>
      <p className="mt-1 mb-4 text-sm text-stone-600">
        Registra toda tu flota de una vez. Los conductores y documentos se asignan después, desde la ficha de cada vehículo.
      </p>
      <FormularioImportar />
    </>
  );
}
