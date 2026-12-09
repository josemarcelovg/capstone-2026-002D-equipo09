import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { proximaMantencion } from "@/lib/mantenciones";
import { mantencionesDelVehiculo } from "@/lib/mantenciones-datos";
import { contextoDeLaSesion } from "@/lib/sesion";
import { formatearPatente } from "@/lib/vehiculos";
import { obtenerVehiculo } from "@/lib/vehiculos-datos";
import { MantencionForm } from "../../../mantencion-form";

export const metadata: Metadata = { title: "Registrar mantención" };

export default async function PaginaNuevaMantencion({ params }: PageProps<"/vehiculos/[id]/mantenciones/nueva">) {
  const { id } = await params;
  const vehiculo = await obtenerVehiculo(id);
  if (!vehiculo || vehiculo.estado === "inactivo") notFound();

  const contexto = await contextoDeLaSesion();
  const mantenciones = await mantencionesDelVehiculo(contexto, vehiculo.id);
  const kms = mantenciones.filter((m) => !m.anulada && m.kilometraje !== null).map((m) => m.kilometraje as number);
  // proximaMantencion también calcula el último kilometraje, pero solo si hay una próxima anotada.
  const ultimoKilometraje = proximaMantencion(mantenciones, contexto.hoy)?.ultimoKilometraje ?? (kms.length ? Math.max(...kms) : null);

  return (
    <>
      <Link href={`/vehiculos/${vehiculo.id}#mantenciones`} className="text-sm font-medium text-orange-800 hover:underline">
        ← Volver al vehículo
      </Link>
      <h1 className="mt-2 mb-4 text-2xl font-bold tracking-tight text-stone-900 sm:text-3xl">
        Registrar mantención · {formatearPatente(vehiculo.patente)}
      </h1>
      <MantencionForm vehiculoId={vehiculo.id} hoy={contexto.hoy} ultimoKilometraje={ultimoKilometraje} />
    </>
  );
}
