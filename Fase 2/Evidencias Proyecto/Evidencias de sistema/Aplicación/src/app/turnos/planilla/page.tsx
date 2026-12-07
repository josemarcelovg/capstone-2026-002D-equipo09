import type { Metadata } from "next";
import Link from "next/link";
import { esFechaValida, formatearFecha } from "@/lib/fechas";
import { formatearTelefono } from "@/lib/conductores";
import { formatearRut } from "@/lib/rut";
import { avisosDelTurno, ETIQUETA_JORNADA, JORNADAS } from "@/lib/turnos";
import { turnosDelDia } from "@/lib/turnos-datos";
import { contextoDeTurnos } from "@/lib/turnos-sesion";
import { formatearPatente } from "@/lib/vehiculos";
import { BotonImprimir } from "../boton-imprimir";

export const metadata: Metadata = { title: "Planilla de turnos" };

// Planilla del día para imprimir y dejar en el terminal: sirve aunque se caiga internet.
// Trae los turnos no anulados por jornada, con el teléfono del conductor y una columna en
// blanco para anotar la salida a mano (prueba con usuarios, SIM-16).
export default async function PaginaPlanilla({ searchParams }: PageProps<"/turnos/planilla">) {
  const parametros = await searchParams;
  const contexto = await contextoDeTurnos();
  const fecha =
    typeof parametros.fecha === "string" && esFechaValida(parametros.fecha) ? parametros.fecha : contexto.hoy;
  const turnos = (await turnosDelDia(contexto, fecha)).filter((turno) => !turno.anulado);

  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-3 print:hidden">
        <Link href={`/turnos?fecha=${fecha}`} className="text-sm font-medium text-orange-800 hover:underline">
          ← Volver a los turnos
        </Link>
        <BotonImprimir />
      </div>

      <h1 className="mt-4 text-2xl font-bold tracking-tight text-stone-900 print:mt-0 print:text-xl">
        Planilla de turnos · {formatearFecha(fecha)}
      </h1>
      <p className="mt-1 text-sm text-stone-600">
        {turnos.length === 1 ? "1 turno" : `${turnos.length} turnos`}. Los anulados no aparecen.
      </p>

      {turnos.length === 0 ? (
        <p className="mt-6 text-stone-700">No hay turnos para este día.</p>
      ) : (
        <table className="mt-4 w-full border-collapse bg-white text-left text-sm print:text-xs">
          <thead>
            <tr className="border-b-2 border-stone-400">
              <th scope="col" className="py-2 pr-3">Jornada</th>
              <th scope="col" className="py-2 pr-3">Vehículo</th>
              <th scope="col" className="py-2 pr-3">Conductor</th>
              <th scope="col" className="py-2 pr-3">Teléfono</th>
              <th scope="col" className="py-2 pr-3">Avisos</th>
              <th scope="col" className="w-1/5 py-2">Salida y observaciones</th>
            </tr>
          </thead>
          <tbody>
            {JORNADAS.flatMap((jornada) =>
              turnos
                .filter((turno) => turno.jornada === jornada)
                .map((turno) => {
                  const avisos = avisosDelTurno({
                    anulado: false,
                    estadoVehiculo: turno.vehiculo.estado,
                    conductorActivo: turno.conductor.activo,
                    vehiculoConDocumentosVencidos: turno.vehiculo.documentosVencidos,
                    conductorConDocumentosVencidos: turno.conductor.documentosVencidos,
                  });
                  return (
                    <tr key={turno.id} className="break-inside-avoid border-b border-stone-300 align-top">
                      <td className="py-2.5 pr-3 font-medium">{ETIQUETA_JORNADA[jornada]}</td>
                      <td className="py-2.5 pr-3">
                        <span className="font-semibold whitespace-nowrap">{formatearPatente(turno.vehiculo.patente)}</span>
                        {turno.vehiculo.numeroInterno && <span className="block text-stone-600">N° {turno.vehiculo.numeroInterno}</span>}
                      </td>
                      <td className="py-2.5 pr-3">
                        {turno.conductor.nombre}
                        <span className="block text-stone-600">{formatearRut(turno.conductor.rut)}</span>
                      </td>
                      <td className="py-2.5 pr-3 whitespace-nowrap">{formatearTelefono(turno.conductor.telefono)}</td>
                      <td className="py-2.5 pr-3 font-medium text-red-800">
                        {avisos.map((aviso) => (
                          <span key={aviso} className="block">
                            {aviso}
                          </span>
                        ))}
                      </td>
                      <td className="py-2.5" />
                    </tr>
                  );
                }),
            )}
          </tbody>
        </table>
      )}
      <p className="mt-6 hidden text-xs text-stone-500 print:block">Impreso desde MicroLogist.</p>
    </>
  );
}
