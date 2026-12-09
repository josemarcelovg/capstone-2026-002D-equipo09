import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { cache } from "react";
import { MENSAJES_MANTENCION } from "@/lib/mantenciones";
import { textoTurnosFuturos } from "@/lib/turnos";
import { contarTurnosDesdeHoy } from "@/lib/turnos-datos";
import { contextoDeTurnos } from "@/lib/turnos-sesion";
import { formatearPatente } from "@/lib/vehiculos";
import { obtenerVehiculo } from "@/lib/vehiculos-datos";
import { opcionesDeDueno } from "../../documentos/opciones";
import { mensajeDeDocumento, SeccionDocumentos } from "../../documentos/seccion-documentos";
import { BOTON_SECUNDARIO } from "../../estilos";
import { IconoImprimir } from "../../iconos";
import { BotonActivacion } from "../boton-activacion";
import { InsigniaEstado } from "../insignia-estado";
import { SeccionConductor } from "../seccion-conductor";
import { SeccionMantenciones } from "../seccion-mantenciones";
import { VehiculoForm } from "../vehiculo-form";

const MENSAJES_MANTENCION_FICHA = new Map([
  ["mantencion-registrada", MENSAJES_MANTENCION.registrada],
  ["mantencion-anulada", MENSAJES_MANTENCION.anulada],
]);

// El título y la página usan la misma consulta.
const buscarVehiculo = cache(obtenerVehiculo);

// Si el vehículo no existe, la pestaña también dice "No encontrado".
export async function generateMetadata({ params }: PageProps<"/vehiculos/[id]">): Promise<Metadata> {
  const { id } = await params;
  return { title: (await buscarVehiculo(id)) ? "Detalle del vehículo" : "No encontrado" };
}

export default async function PaginaVehiculo({ params, searchParams }: PageProps<"/vehiculos/[id]">) {
  const { id } = await params;
  const vehiculo = await buscarVehiculo(id);
  if (!vehiculo) notFound();

  const patente = formatearPatente(vehiculo.patente);
  const inactivo = vehiculo.estado === "inactivo";
  const parametro = (await searchParams).mensaje;
  const mensaje = MENSAJES_MANTENCION_FICHA.get(String(parametro)) ?? mensajeDeDocumento(parametro);
  // Para la confirmación al desactivar: sus turnos no se anulan solos (JOA-14, criterio 11).
  const avisoTurnos = inactivo
    ? null
    : textoTurnosFuturos(await contarTurnosDesdeHoy(await contextoDeTurnos(), { vehiculoId: vehiculo.id }));

  return (
    <>
      <Link href="/vehiculos" className="text-sm font-medium text-orange-800 hover:underline">
        ← Volver al listado
      </Link>
      <div className="mt-2 mb-4 flex flex-wrap items-center gap-3">
        <h1 className="text-2xl font-bold tracking-tight text-stone-900 sm:text-3xl">Vehículo {patente}</h1>
        <InsigniaEstado estado={vehiculo.estado} />
        <Link href={`/vehiculos/${vehiculo.id}/reporte`} className={`${BOTON_SECUNDARIO} sm:ml-auto`}>
          <IconoImprimir className="size-4" />
          Reporte para clientes
        </Link>
      </div>

      {mensaje && (
        <p role="status" className="mb-4 rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-sm font-medium text-emerald-900">
          {mensaje}
        </p>
      )}

      <VehiculoForm vehiculo={vehiculo} conductores={(await opcionesDeDueno("conductor")).conductores} />

      <SeccionDocumentos dueno={{ tipo: "vehiculo", id: vehiculo.id, nombre: patente, activo: !inactivo }} />

      <SeccionMantenciones vehiculoId={vehiculo.id} activo={!inactivo} />

      <SeccionConductor conductorId={vehiculo.conductorId} />

      <section className="mt-6 flex flex-col gap-3 rounded-xl border border-stone-200 bg-white shadow-sm p-4 sm:flex-row sm:items-center sm:justify-between sm:p-6">
        <p className="text-sm text-stone-700">
          {inactivo
            ? "Este vehículo está inactivo y no aparece en el listado. Puedes reactivarlo cuando quieras."
            : "Si el vehículo se vendió o dejó de usarse, desactívalo. No se elimina y se puede reactivar."}
        </p>
        <BotonActivacion id={vehiculo.id} patente={patente} inactivo={inactivo} avisoTurnos={avisoTurnos} />
      </section>
    </>
  );
}
