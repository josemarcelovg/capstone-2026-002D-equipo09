import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { vehiculosParaIngresos } from "@/lib/ingresos-datos";
import { contextoDeIngresos } from "@/lib/ingresos-sesion";
import { IngresoForm } from "../ingreso-form";

// Con el módulo desactivado, la pestaña también dice "No encontrado".
export async function generateMetadata(): Promise<Metadata> {
  return { title: (await contextoDeIngresos()) ? "Registrar ingreso" : "No encontrado" };
}

export default async function PaginaNuevoIngreso() {
  const contexto = await contextoDeIngresos();
  if (!contexto) notFound();
  const vehiculos = await vehiculosParaIngresos(contexto);

  return (
    <>
      <Link href="/ingresos" className="text-sm font-medium text-orange-800 hover:underline">
        ← Volver a los ingresos
      </Link>
      <h1 className="mt-2 mb-4 text-2xl font-bold tracking-tight text-stone-900 sm:text-3xl">Registrar ingreso</h1>
      <IngresoForm
        hoy={contexto.hoy}
        valores={{ fecha: contexto.hoy, monto: "", vehiculoId: "", descripcion: "" }}
        vehiculos={vehiculos}
        volver="/ingresos"
      />
    </>
  );
}
