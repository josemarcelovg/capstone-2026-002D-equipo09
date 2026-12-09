import Link from "next/link";
import { formatearFecha } from "@/lib/fechas";
import { formatearPesos } from "@/lib/ingresos";
import {
  costoTotal,
  describirProxima,
  ETIQUETA_TIPO_MANTENCION,
  formatearKilometros,
  proximaMantencion,
  type EstadoProxima,
} from "@/lib/mantenciones";
import { mantencionesDelVehiculo } from "@/lib/mantenciones-datos";
import { contextoDeLaSesion } from "@/lib/sesion";
import { BOTON_PRINCIPAL, TARJETA } from "../estilos";
import { IconoMas } from "../iconos";
import { BotonAnularMantencion } from "./boton-anular-mantencion";

const AVISO: Record<EstadoProxima, { clase: string; texto: string }> = {
  atrasada: { clase: "border-red-300 bg-red-50 text-red-900", texto: "Mantención atrasada" },
  pronto: { clase: "border-amber-300 bg-amber-50 text-amber-900", texto: "Mantención próxima" },
  al_dia: { clase: "border-emerald-200 bg-emerald-50 text-emerald-900", texto: "Próxima mantención" },
};

// Sección "Mantenciones" en la ficha del vehículo (JOA-58): la próxima, lo gastado y el historial.
export async function SeccionMantenciones({ vehiculoId, activo }: { vehiculoId: string; activo: boolean }) {
  const contexto = await contextoDeLaSesion();
  const mantenciones = await mantencionesDelVehiculo(contexto, vehiculoId);
  const proxima = proximaMantencion(mantenciones, contexto.hoy);
  const gastado = costoTotal(mantenciones);

  return (
    <section id="mantenciones" aria-labelledby="titulo-mantenciones" className={`${TARJETA} mt-6 scroll-mt-4 p-4 sm:p-6`}>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <h2 id="titulo-mantenciones" className="border-l-4 border-orange-600 pl-3 text-lg font-semibold text-stone-900">
          Mantenciones
        </h2>
        {activo && (
          <Link href={`/vehiculos/${vehiculoId}/mantenciones/nueva`} className={BOTON_PRINCIPAL}>
            <IconoMas className="size-4" />
            Registrar mantención
          </Link>
        )}
      </div>

      {proxima && (
        <p className={`mt-3 rounded-lg border px-4 py-2.5 text-sm ${AVISO[proxima.estado].clase}`}>
          <span className="font-semibold">{AVISO[proxima.estado].texto}:</span> {describirProxima(proxima)}
          {proxima.ultimoKilometraje !== null && ` (último registro: ${formatearKilometros(proxima.ultimoKilometraje)})`}.
        </p>
      )}

      {mantenciones.length === 0 ? (
        <p className="mt-3 text-sm text-stone-700">
          Aún no hay mantenciones registradas. Anota cada una para tener el historial de este vehículo y que MicroLogist
          te avise cuando toque la próxima.
        </p>
      ) : (
        <>
          {gastado > 0 && (
            <p className="mt-3 text-sm text-stone-700">
              Gastado en mantenciones: <span className="font-semibold tabular-nums">{formatearPesos(gastado)}</span>
            </p>
          )}
          <ul className="mt-3 divide-y divide-stone-100">
            {mantenciones.map((mantencion) => (
              <li key={mantencion.id} className="flex flex-col gap-2 py-3 sm:flex-row sm:items-start sm:justify-between">
                <div className={mantencion.anulada ? "text-stone-500 line-through" : undefined}>
                  <p className="text-sm font-semibold text-stone-900">
                    {formatearFecha(mantencion.fecha)} · {ETIQUETA_TIPO_MANTENCION[mantencion.tipo]}
                    {mantencion.anulada && <span className="ml-2 font-normal no-underline">(anulada)</span>}
                  </p>
                  <p className="text-sm text-stone-800">{mantencion.descripcion}</p>
                  <p className="text-xs text-stone-600">
                    {[
                      mantencion.kilometraje !== null && formatearKilometros(mantencion.kilometraje),
                      mantencion.costo !== null && formatearPesos(mantencion.costo),
                      mantencion.taller,
                    ]
                      .filter(Boolean)
                      .join(" · ")}
                  </p>
                </div>
                {!mantencion.anulada && (
                  <BotonAnularMantencion
                    id={mantencion.id}
                    pregunta={`¿Anular la mantención del ${formatearFecha(mantencion.fecha)}? No se borra, pero deja de contar para la próxima y para lo gastado.`}
                  />
                )}
              </li>
            ))}
          </ul>
        </>
      )}
    </section>
  );
}
