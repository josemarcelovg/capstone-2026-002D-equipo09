import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  OBLIGATORIOS_CONDUCTOR,
  OBLIGATORIOS_VEHICULO,
  resumirDocumentos,
  sumarResumenes,
} from "@/lib/acreditacion";
import { formatearTelefono } from "@/lib/conductores";
import { obtenerConductor } from "@/lib/conductores-datos";
import {
  calcularEstado,
  describirVencimiento,
  ETIQUETA_ESTADO_DOCUMENTO,
  ETIQUETA_TIPO_DOCUMENTO,
  nombreDelDocumento,
  type Documento,
  type TipoDocumento,
} from "@/lib/documentos";
import { documentosDe } from "@/lib/documentos-datos";
import { obtenerMiEmpresa } from "@/lib/empresa-datos";
import { formatearFecha, hoyEnChile } from "@/lib/fechas";
import { formatearRut } from "@/lib/rut";
import { ETIQUETA_ESTADO, ETIQUETA_TIPO, formatearPatente } from "@/lib/vehiculos";
import { obtenerVehiculo } from "@/lib/vehiculos-datos";
import { BotonImprimir } from "../../../turnos/boton-imprimir";

export const metadata: Metadata = { title: "Reporte de documentos" };

const COLOR_ESTADO = { vencido: "text-red-800", por_vencer: "text-amber-800", vigente: "text-emerald-800" } as const;

function TablaDocumentos({ documentos, hoy, faltan }: { documentos: Documento[]; hoy: string; faltan: string[] }) {
  return (
    <table className="mt-2 w-full border-collapse text-left text-sm print:text-xs">
      <thead>
        <tr className="border-b-2 border-stone-400">
          <th scope="col" className="py-2 pr-3">Documento</th>
          <th scope="col" className="py-2 pr-3">Vence</th>
          <th scope="col" className="py-2">Estado</th>
        </tr>
      </thead>
      <tbody>
        {documentos.map((documento) => {
          const { estado } = calcularEstado(documento.fechaVencimiento, hoy);
          return (
            <tr key={documento.id} className="break-inside-avoid border-b border-stone-300">
              <td className="py-2 pr-3">{nombreDelDocumento(documento)}</td>
              <td className="py-2 pr-3 whitespace-nowrap">{formatearFecha(documento.fechaVencimiento)}</td>
              <td className={`py-2 font-medium ${COLOR_ESTADO[estado]}`}>
                {ETIQUETA_ESTADO_DOCUMENTO[estado]}
                {estado !== "vigente" && (
                  <span className="font-normal"> · {describirVencimiento(documento.fechaVencimiento, hoy)}</span>
                )}
              </td>
            </tr>
          );
        })}
        {faltan.map((tipo) => (
          <tr key={tipo} className="border-b border-stone-300">
            <td className="py-2 pr-3">{ETIQUETA_TIPO_DOCUMENTO[tipo as TipoDocumento]}</td>
            <td className="py-2 pr-3">—</td>
            <td className="py-2 font-medium text-red-800">No registrado</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

// Reporte para acreditar un vehículo ante un cliente: sus documentos y los de su conductor,
// con el estado a la fecha. Se imprime o se guarda como PDF (prueba con usuarios, SIM-16).
export default async function PaginaReporteVehiculo({ params }: PageProps<"/vehiculos/[id]/reporte">) {
  const { id } = await params;
  const vehiculo = await obtenerVehiculo(id);
  if (!vehiculo) notFound();

  const hoy = hoyEnChile();
  const [empresa, documentosVehiculo, conductor] = await Promise.all([
    obtenerMiEmpresa(),
    documentosDe({ tipo: "vehiculo", id: vehiculo.id }),
    vehiculo.conductorId ? obtenerConductor(vehiculo.conductorId) : null,
  ]);
  const documentosConductor = conductor ? await documentosDe({ tipo: "conductor", id: conductor.id }) : [];

  const resumenVehiculo = resumirDocumentos(documentosVehiculo, OBLIGATORIOS_VEHICULO, hoy);
  const resumenConductor = conductor ? resumirDocumentos(documentosConductor, OBLIGATORIOS_CONDUCTOR, hoy) : null;
  const total = resumenConductor ? sumarResumenes(resumenVehiculo, resumenConductor) : resumenVehiculo;
  const patente = formatearPatente(vehiculo.patente);

  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-3 print:hidden">
        <Link href={`/vehiculos/${vehiculo.id}`} className="text-sm font-medium text-orange-800 hover:underline">
          ← Volver al vehículo
        </Link>
        <BotonImprimir />
      </div>
      <p className="mt-2 text-sm text-stone-600 print:hidden">
        Para enviarlo a tu cliente, aprieta Imprimir y elige «Guardar como PDF».
      </p>

      <article className="mt-4 rounded-xl border border-stone-200 bg-white p-4 sm:p-6 print:mt-0 print:border-0 print:p-0">
        <header className="flex flex-wrap items-start justify-between gap-2 border-b-2 border-stone-400 pb-3">
          <div>
            <p className="text-sm font-semibold text-stone-700">{empresa?.nombre}</p>
            {empresa?.rut && <p className="text-xs text-stone-600">RUT {formatearRut(empresa.rut)}</p>}
            <h1 className="mt-1 text-2xl font-bold tracking-tight text-stone-900 print:text-xl">
              Documentos del vehículo {patente}
            </h1>
          </div>
          <p className="text-sm text-stone-700">Estado al {formatearFecha(hoy)}</p>
        </header>

        <p
          className={`mt-4 rounded-lg border px-4 py-2.5 font-semibold ${total.alDia ? "border-emerald-300 bg-emerald-50 text-emerald-900" : "border-red-300 bg-red-50 text-red-900"}`}
        >
          {total.alDia
            ? "Documentación al día: ningún documento vencido ni faltante."
            : `Documentación con problemas: ${[
                total.conteo.vencido > 0 && `${total.conteo.vencido} vencido${total.conteo.vencido === 1 ? "" : "s"}`,
                total.faltan.length > 0 && `${total.faltan.length} sin registrar`,
              ]
                .filter(Boolean)
                .join(" y ")}.`}
          {total.conteo.por_vencer > 0 && ` ${total.conteo.por_vencer} por vencer en los próximos 30 días.`}
        </p>

        <section className="mt-5 break-inside-avoid">
          <h2 className="font-semibold text-stone-900">Vehículo</h2>
          <dl className="mt-1 grid grid-cols-2 gap-x-4 gap-y-1 text-sm sm:grid-cols-4">
            <div><dt className="text-stone-600">Patente</dt><dd className="font-semibold">{patente}</dd></div>
            <div><dt className="text-stone-600">Tipo</dt><dd>{ETIQUETA_TIPO[vehiculo.tipo]}</dd></div>
            <div><dt className="text-stone-600">Marca y modelo</dt><dd>{vehiculo.marca} {vehiculo.modelo}</dd></div>
            <div><dt className="text-stone-600">Año</dt><dd>{vehiculo.anio}</dd></div>
            <div><dt className="text-stone-600">Capacidad</dt><dd>{vehiculo.capacidadPasajeros} pasajeros</dd></div>
            {vehiculo.numeroInterno && <div><dt className="text-stone-600">N.º interno</dt><dd>{vehiculo.numeroInterno}</dd></div>}
            <div><dt className="text-stone-600">Estado</dt><dd>{ETIQUETA_ESTADO[vehiculo.estado]}</dd></div>
          </dl>
          <TablaDocumentos documentos={documentosVehiculo} hoy={hoy} faltan={resumenVehiculo.faltan} />
        </section>

        <section className="mt-6 break-inside-avoid">
          <h2 className="font-semibold text-stone-900">Conductor asignado</h2>
          {conductor ? (
            <>
              <dl className="mt-1 grid grid-cols-2 gap-x-4 gap-y-1 text-sm sm:grid-cols-4">
                <div className="col-span-2"><dt className="text-stone-600">Nombre</dt><dd className="font-semibold">{conductor.nombre}</dd></div>
                <div><dt className="text-stone-600">RUT</dt><dd>{formatearRut(conductor.rut)}</dd></div>
                <div><dt className="text-stone-600">Teléfono</dt><dd>{formatearTelefono(conductor.telefono)}</dd></div>
              </dl>
              <TablaDocumentos documentos={documentosConductor} hoy={hoy} faltan={resumenConductor?.faltan ?? []} />
            </>
          ) : (
            <p className="mt-1 text-sm text-stone-700">El vehículo no tiene un conductor asignado.</p>
          )}
        </section>

        <footer className="mt-6 border-t border-stone-300 pt-2 text-xs text-stone-600">
          Generado con MicroLogist el {formatearFecha(hoy)} con los datos que registró la empresa. No reemplaza los
          documentos originales, que el cliente puede pedir para verificarlos.
        </footer>
      </article>
    </>
  );
}
