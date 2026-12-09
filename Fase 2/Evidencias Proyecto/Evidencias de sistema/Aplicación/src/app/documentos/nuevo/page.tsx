import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { obtenerConductor } from "@/lib/conductores-datos";
import { fichaDelDueno, mensajeDuenoInactivo, tiposPara, type DuenoDocumento } from "@/lib/documentos";
import { formatearPatente } from "@/lib/vehiculos";
import { obtenerVehiculo } from "@/lib/vehiculos-datos";
import { DocumentoForm } from "../documento-form";
import { opcionesDeDueno } from "../opciones";

export const metadata: Metadata = { title: "Registrar documento" };

type Parametros = Awaited<PageProps<"/documentos/nuevo">["searchParams"]>;

const primero = (valor: string | string[] | undefined) =>
  (Array.isArray(valor) ? valor[0] : valor) ?? "";

// Si se llegó desde una ficha, el vehículo o conductor queda elegido. Devuelve null si no es de la empresa.
async function duenoDeLaFicha(parametros: Parametros): Promise<DuenoDocumento | null | undefined> {
  const idVehiculo = primero(parametros.vehiculo);
  const idConductor = primero(parametros.conductor);
  if (idVehiculo) {
    const vehiculo = await obtenerVehiculo(idVehiculo);
    return (
      vehiculo && {
        tipo: "vehiculo",
        id: vehiculo.id,
        nombre: formatearPatente(vehiculo.patente),
        activo: vehiculo.estado !== "inactivo",
      }
    );
  }
  if (idConductor) {
    const conductor = await obtenerConductor(idConductor);
    return (
      conductor && { tipo: "conductor", id: conductor.id, nombre: conductor.nombre, activo: conductor.activo }
    );
  }
  return undefined;
}

export default async function PaginaNuevoDocumento({ searchParams }: PageProps<"/documentos/nuevo">) {
  const parametros = await searchParams;
  const dueno = await duenoDeLaFicha(parametros);
  // Desde "Documentos que faltan" llega el tipo elegido (tercera ronda, SIM-16).
  const tipoInicial = dueno ? tiposPara(dueno.tipo).find((tipo) => tipo === primero(parametros.tipo)) : undefined;
  if (dueno === null) notFound();

  const volver = dueno
    ? {
        href: fichaDelDueno(dueno),
        texto: dueno.tipo === "vehiculo" ? `← Volver al vehículo ${dueno.nombre}` : `← Volver a ${dueno.nombre}`,
      }
    : { href: "/documentos", texto: "← Volver al listado" };

  return (
    <>
      <Link href={volver.href} className="text-sm font-medium text-orange-800 hover:underline">
        {volver.texto}
      </Link>
      <h1 className="mt-2 text-2xl font-bold tracking-tight text-stone-900 sm:text-3xl">Registrar documento</h1>
      {dueno && (
        <p className="mt-1 text-stone-700">
          {dueno.tipo === "vehiculo" ? `Del vehículo ${dueno.nombre}` : `De ${dueno.nombre}`}
        </p>
      )}

      <div className="mt-4">
        {dueno && !dueno.activo ? (
          <p role="alert" className="rounded-xl border border-stone-200 bg-white shadow-sm px-4 py-6 text-stone-700">
            {mensajeDuenoInactivo(dueno.tipo)}
          </p>
        ) : (
          <DocumentoForm
            duenoFijo={dueno}
            tipoInicial={tipoInicial}
            origen={dueno ? "ficha" : "listado"}
            {...await opcionesDeDueno(dueno?.tipo)}
          />
        )}
      </div>
    </>
  );
}
