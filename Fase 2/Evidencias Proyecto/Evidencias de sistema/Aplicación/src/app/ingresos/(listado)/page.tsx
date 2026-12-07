import type { Metadata } from "next";
import Form from "next/form";
import Link from "next/link";
import { notFound } from "next/navigation";
import { formatearFecha } from "@/lib/fechas";
import {
  formatearPesos,
  leerPeriodo,
  MENSAJES_INGRESO,
  sePuedeModificar,
  textoCantidad,
} from "@/lib/ingresos";
import { ingresosDelPeriodo, vehiculosParaIngresos } from "@/lib/ingresos-datos";
import { contextoDeIngresos } from "@/lib/ingresos-sesion";
import { formatearPatente } from "@/lib/vehiculos";
import { Encabezado, MensajeExito } from "../../encabezado";
import { BOTON_PRINCIPAL, BOTON_SECUNDARIO, CONTROL, ETIQUETA_PATENTE, TARJETA } from "../../estilos";
import { IconoDescarga, IconoIngreso, IconoMas } from "../../iconos";
import { Insignia } from "../../insignia";

// Con el módulo desactivado, la pestaña también dice "No encontrado".
export async function generateMetadata(): Promise<Metadata> {
  return { title: (await contextoDeIngresos()) ? "Ingresos" : "No encontrado" };
}

const MENSAJES = new Map([
  ["registrado", MENSAJES_INGRESO.registrado],
  ["editado", MENSAJES_INGRESO.editado],
  ["anulado", MENSAJES_INGRESO.anulado],
]);

const primero = (valor: string | string[] | undefined) =>
  (Array.isArray(valor) ? valor[0] : valor) ?? "";

export default async function PaginaIngresos({ searchParams }: PageProps<"/ingresos">) {
  const contexto = await contextoDeIngresos();
  // Con el módulo desactivado no se puede entrar (PB-21, criterio 2).
  if (!contexto) notFound();
  const parametros = await searchParams;

  const { periodo, error } = leerPeriodo(
    { desde: primero(parametros.desde) || undefined, hasta: primero(parametros.hasta) || undefined },
    contexto.hoy,
  );
  const vehiculoId = primero(parametros.vehiculo) || undefined;
  const mensaje = MENSAJES.get(primero(parametros.mensaje));

  const [{ ingresos, total, cantidad }, vehiculos] = await Promise.all([
    ingresosDelPeriodo(contexto, { ...periodo, vehiculoId }),
    vehiculosParaIngresos(contexto),
  ]);
  const filtrando = Boolean(vehiculoId);
  // La descarga lleva el mismo período y vehículo que la pantalla.
  const filtros = new URLSearchParams({ desde: periodo.desde, hasta: periodo.hasta });
  if (vehiculoId) filtros.set("vehiculo", vehiculoId);
  const enlaceExportar = `/ingresos/exportar?${filtros}`;
  const patenteFiltrada = vehiculos.find((vehiculo) => vehiculo.id === vehiculoId)?.patente;

  return (
    <>
      <Encabezado titulo="Ingresos" descripcion="Registra lo que recauda tu operación y revisa el total de un período.">
        {ingresos.length > 0 && (
          // Descarga directa (no es una página), por eso es un <a> y no un <Link>.
          <a href={enlaceExportar} className={BOTON_SECUNDARIO} download>
            <IconoDescarga className="size-4" />
            Exportar a Excel
          </a>
        )}
        <Link href="/ingresos/nuevo" className={BOTON_PRINCIPAL}>
          <IconoMas className="size-4" />
          Registrar ingreso
        </Link>
      </Encabezado>

      {mensaje && <MensajeExito>{mensaje}</MensajeExito>}

      <Form
        action="/ingresos"
        className={`${TARJETA} mt-6 grid gap-3 p-4 sm:grid-cols-2 lg:grid-cols-[1fr_1fr_1.4fr_auto] lg:items-end`}
      >
        <div className="min-w-0">
          <label htmlFor="desde" className="text-sm font-medium text-stone-800">
            Desde
          </label>
          <input id="desde" name="desde" type="date" defaultValue={periodo.desde} className={CONTROL} />
        </div>
        <div className="min-w-0">
          <label htmlFor="hasta" className="text-sm font-medium text-stone-800">
            Hasta
          </label>
          <input id="hasta" name="hasta" type="date" defaultValue={periodo.hasta} className={CONTROL} />
        </div>
        <div className="min-w-0">
          <label htmlFor="vehiculo" className="text-sm font-medium text-stone-800">
            Filtrar por vehículo
          </label>
          <select id="vehiculo" name="vehiculo" defaultValue={vehiculoId ?? ""} className={CONTROL}>
            <option value="">Todos</option>
            {vehiculos.map((vehiculo) => (
              <option key={vehiculo.id} value={vehiculo.id}>
                {formatearPatente(vehiculo.patente)}
                {vehiculo.numeroInterno ? ` · N° ${vehiculo.numeroInterno}` : ""}
              </option>
            ))}
          </select>
        </div>
        <div className="flex gap-2">
          <button type="submit" className={`${BOTON_SECUNDARIO} flex-1`}>
            Ver
          </button>
          {(filtrando || primero(parametros.desde) || primero(parametros.hasta)) && (
            <Link
              href="/ingresos"
              className="rounded-lg px-3 py-2.5 text-sm font-medium text-orange-800 hover:underline"
            >
              Limpiar
            </Link>
          )}
        </div>
      </Form>

      {error && (
        <p role="alert" className="mt-4 rounded-lg border border-amber-200 bg-amber-50 px-4 py-2.5 text-sm font-medium text-amber-900">
          {error} Se muestra el mes en curso.
        </p>
      )}

      <section aria-labelledby="titulo-total" className={`${TARJETA} mt-6 p-4 sm:p-6`}>
        <h2 id="titulo-total" className="text-sm font-medium text-stone-600">
          Total del {formatearFecha(periodo.desde)} al {formatearFecha(periodo.hasta)}
          {patenteFiltrada && ` · ${formatearPatente(patenteFiltrada)}`}
        </h2>
        <p className="mt-1 text-3xl font-bold tracking-tight text-stone-900 tabular-nums">{formatearPesos(total)}</p>
        <p className="mt-1 text-sm text-stone-600">
          {textoCantidad(cantidad, ingresos.length - cantidad)}. Los anulados no suman.
        </p>
      </section>

      {ingresos.length === 0 ? (
        <div className="mt-6 rounded-xl border-2 border-dashed border-stone-300 bg-white px-4 py-12 text-center">
          <span className="mx-auto flex size-12 items-center justify-center rounded-full bg-orange-100 text-orange-800">
            <IconoIngreso className="size-6" />
          </span>
          <p className="mt-3 font-medium text-stone-800">{MENSAJES_INGRESO.sinIngresos}</p>
          <Link href="/ingresos/nuevo" className={`mt-4 ${BOTON_PRINCIPAL}`}>
            <IconoMas className="size-4" />
            Registrar ingreso
          </Link>
        </div>
      ) : (
        <ul className="mt-6 grid gap-2" aria-label="Ingresos del período">
          {ingresos.map((ingreso) => {
            const tachado = ingreso.anulado ? "line-through text-stone-500" : "";
            return (
              <li
                key={ingreso.id}
                className={`${TARJETA} flex flex-col gap-2 p-3 sm:flex-row sm:items-center sm:justify-between sm:gap-4`}
              >
                <div className="min-w-0">
                  <p className={`flex flex-wrap items-center gap-2 text-sm text-stone-700 ${tachado}`}>
                    <span className="font-medium">{formatearFecha(ingreso.fecha)}</span>
                    {ingreso.vehiculo && (
                      <span className={ETIQUETA_PATENTE}>{formatearPatente(ingreso.vehiculo.patente)}</span>
                    )}
                    {ingreso.anulado && <Insignia tono="gris">Anulado</Insignia>}
                  </p>
                  {ingreso.descripcion && (
                    <p className={`mt-1 text-sm break-words text-stone-700 ${tachado}`}>{ingreso.descripcion}</p>
                  )}
                </div>
                <div className="flex items-center justify-between gap-4 sm:justify-end">
                  <p className={`text-lg font-semibold tabular-nums text-stone-900 ${tachado}`}>
                    {formatearPesos(ingreso.monto)}
                  </p>
                  {sePuedeModificar(ingreso) && (
                    <Link
                      href={`/ingresos/${ingreso.id}`}
                      aria-label={`Editar el ingreso de ${formatearPesos(ingreso.monto)} del ${formatearFecha(ingreso.fecha)}`}
                      className="text-sm font-medium text-orange-800 hover:underline"
                    >
                      Editar
                    </Link>
                  )}
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </>
  );
}
