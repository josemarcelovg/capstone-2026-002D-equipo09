import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { cache } from "react";
import { formatearFecha } from "@/lib/fechas";
import { formatearPesos, MENSAJES_INGRESO, periodoDelMes, preguntaAnular, sePuedeModificar } from "@/lib/ingresos";
import { obtenerIngreso, vehiculosParaIngresos } from "@/lib/ingresos-datos";
import { contextoDeIngresos } from "@/lib/ingresos-sesion";
import { formatearPatente } from "@/lib/vehiculos";
import { TARJETA } from "../../estilos";
import { Insignia } from "../../insignia";
import { BotonAnular } from "../boton-anular";
import { IngresoForm } from "../ingreso-form";

// El título y la página usan la misma consulta. Con el módulo desactivado no hay ingreso.
const buscarIngreso = cache(async (id: string) => {
  const contexto = await contextoDeIngresos();
  return contexto ? { contexto, ingreso: await obtenerIngreso(contexto, id) } : null;
});

// Si el ingreso no existe o es de otra empresa, la pestaña también dice "No encontrado".
export async function generateMetadata({ params }: PageProps<"/ingresos/[id]">): Promise<Metadata> {
  const { id } = await params;
  return { title: (await buscarIngreso(id))?.ingreso ? "Detalle del ingreso" : "No encontrado" };
}

export default async function PaginaIngreso({ params }: PageProps<"/ingresos/[id]">) {
  const { id } = await params;
  const encontrado = await buscarIngreso(id);
  if (!encontrado?.ingreso) notFound();
  const { contexto, ingreso } = encontrado;

  const { desde, hasta } = periodoDelMes(ingreso.fecha, contexto.hoy);
  const listado = `/ingresos?desde=${desde}&hasta=${hasta}`;
  const volver = (
    <Link href={listado} className="text-sm font-medium text-orange-800 hover:underline">
      ← Volver a los ingresos
    </Link>
  );

  if (!sePuedeModificar(ingreso)) {
    return (
      <>
        {volver}
        <h1 className="mt-2 mb-4 text-2xl font-bold tracking-tight text-stone-900 sm:text-3xl">Detalle del ingreso</h1>
        <p role="status" className="mb-4 rounded-lg border border-amber-200 bg-amber-50 px-4 py-2.5 text-sm font-medium text-amber-900">
          {MENSAJES_INGRESO.noModificable}
        </p>
        <article className={`${TARJETA} p-4`}>
          <p className="flex flex-wrap items-center gap-2 text-sm text-stone-700">
            {formatearFecha(ingreso.fecha)}
            {ingreso.vehiculo && <span>· {formatearPatente(ingreso.vehiculo.patente)}</span>}
            <Insignia tono="gris">Anulado</Insignia>
          </p>
          <p className="mt-1 text-lg font-semibold text-stone-900 line-through">{formatearPesos(ingreso.monto)}</p>
          {ingreso.descripcion && <p className="mt-1 text-sm break-words text-stone-700">{ingreso.descripcion}</p>}
        </article>
      </>
    );
  }

  const vehiculos = await vehiculosParaIngresos(contexto);

  return (
    <>
      {volver}
      <h1 className="mt-2 mb-4 text-2xl font-bold tracking-tight text-stone-900 sm:text-3xl">Editar ingreso</h1>
      <IngresoForm
        ingresoId={ingreso.id}
        hoy={contexto.hoy}
        valores={{
          fecha: ingreso.fecha,
          monto: formatearPesos(ingreso.monto),
          vehiculoId: ingreso.vehiculo?.id ?? "",
          descripcion: ingreso.descripcion ?? "",
        }}
        vehiculos={vehiculos}
        volver={listado}
      />
      <section className={`${TARJETA} mt-6 flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between sm:p-6`}>
        <p className="text-sm text-stone-700">
          Si este ingreso se registró por error, anúlalo. No se borra y deja de sumar en el total.
        </p>
        <BotonAnular
          id={ingreso.id}
          pregunta={preguntaAnular({
            fecha: ingreso.fecha,
            monto: ingreso.monto,
            patente: ingreso.vehiculo?.patente ?? null,
          })}
        />
      </section>
    </>
  );
}
