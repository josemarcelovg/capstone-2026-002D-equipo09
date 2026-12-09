import type { Metadata } from "next";
import Link from "next/link";
import type { ComponentType, ReactNode } from "react";
import { diaDeLaSemana, formatearFecha } from "@/lib/fechas";
import {
  ENLACES_RESUMEN,
  ETIQUETA_VEHICULOS,
  MENSAJES_RESUMEN,
  saludo,
  situacionDocumentos,
  textoDocumentosPorAtender,
  textoVehiculosActivos,
  textoVencenHoy,
} from "@/lib/resumen";
import { describirProxima } from "@/lib/mantenciones";
import { mantencionesPendientes } from "@/lib/mantenciones-datos";
import { documentosFaltantes } from "@/lib/faltantes-datos";
import { resumenDeLaFlota } from "@/lib/resumen-datos";
import { contextoDeLaSesion, usuarioDeLaSesion } from "@/lib/sesion";
import { DESCRIPCION_ESTADO, ESTADOS, formatearPatente } from "@/lib/vehiculos";
import { AvisoFaltantes } from "../documentos/aviso-faltantes";
import { BOTON_PRINCIPAL, TARJETA } from "../estilos";
import { IconoBus, IconoDocumento, IconoFlecha, IconoMas, IconoReloj, IconoTurno, IconoVigente } from "../iconos";
import { COLOR_ESTADO, type Tono } from "../insignia";
import { TONOS } from "../vehiculos/insignia-estado";

export const metadata: Metadata = { title: "Inicio" };

// Resumen de la flota (JOA-50): lo primero que se ve al entrar. Se calcula cada vez que se abre.
export default async function PaginaInicio() {
  const contexto = await contextoDeLaSesion();
  const usuario = await usuarioDeLaSesion();
  const { hoy } = contexto;
  const { vehiculos, documentos } = await resumenDeLaFlota(contexto);
  const situacion = situacionDocumentos(documentos);
  const pendientes = await mantencionesPendientes(contexto);
  const faltantes = await documentosFaltantes(contexto);

  return (
    <>
      <h1 className="sr-only">Resumen de la flota</h1>
      <Letrero
        saludo={saludo({ nombre: usuario?.nombre ?? "", modo: usuario?.modo ?? "desarrollo" })}
        empresa={usuario?.empresaNombre ?? ""}
        fecha={`${diaDeLaSemana(hoy)} ${formatearFecha(hoy)}`}
        vehiculos={vehiculos.total === 1 ? "1 vehículo" : `${vehiculos.total} vehículos`}
      />

      <div className="mt-8 grid items-start gap-6 md:grid-cols-2">
        <Bloque
          titulo="Vehículos"
          Icono={IconoBus}
          total={
            vehiculos.total > 0 && (
              <Link
                href={ENLACES_RESUMEN.totalVehiculos}
                aria-label={`Ver los ${vehiculos.total} vehículos`}
                className="inline-flex items-center gap-1 rounded-md text-sm text-stone-600 hover:text-stone-900"
              >
                <span className="font-semibold tabular-nums text-stone-900">{vehiculos.total}</span>
                en total
                <IconoFlecha className="size-4" />
              </Link>
            )
          }
        >
          {vehiculos.total === 0 ? (
            <SinDatos mensaje={MENSAJES_RESUMEN.sinVehiculos} href="/vehiculos/nuevo" boton="Registrar vehículo" />
          ) : (
            <div className={`${TARJETA} overflow-hidden`}>
              <Barra partes={ESTADOS.map((estado) => ({ valor: vehiculos[estado], tono: TONOS[estado] }))} />
              <p className="px-4 pb-3 pt-2 text-sm text-stone-600 sm:px-5">
                {textoVehiculosActivos(vehiculos.activo, vehiculos.total)}
              </p>
              <ul>
                {ESTADOS.map((estado) => (
                  <Fila
                    key={estado}
                    href={ENLACES_RESUMEN[estado]}
                    numero={vehiculos[estado]}
                    texto={ETIQUETA_VEHICULOS[estado]}
                    tono={TONOS[estado]}
                  />
                ))}
              </ul>
              <details className="border-t border-stone-200 px-4 py-3 text-sm sm:px-5">
                <summary className="cursor-pointer font-medium text-stone-700">¿Qué significa cada estado?</summary>
                <dl className="mt-2 grid gap-1.5 text-stone-700">
                  {ESTADOS.map((estado) => (
                    <div key={estado}>
                      <dt className="inline font-semibold">{ETIQUETA_VEHICULOS[estado]}:</dt>{" "}
                      <dd className="inline">{DESCRIPCION_ESTADO[estado]}</dd>
                    </div>
                  ))}
                </dl>
              </details>
            </div>
          )}
        </Bloque>

        <Bloque titulo="Documentos" Icono={IconoDocumento}>
          <AvisoFaltantes faltantes={faltantes} className="mb-3" />
          {situacion === "sin-documentos" && (
            <SinDatos mensaje={MENSAJES_RESUMEN.sinDocumentos} href="/documentos/nuevo" boton="Registrar documento" />
          )}
          {situacion === "al-dia" && (
            <div className="flex flex-col items-start gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-emerald-900">
              <p className="flex items-start gap-2 text-sm font-medium">
                <IconoVigente className="size-5 shrink-0" />
                {MENSAJES_RESUMEN.alDia}
              </p>
              <Link href="/documentos" className="text-sm font-medium text-orange-800 hover:underline">
                Ver documentos
              </Link>
            </div>
          )}
          {situacion === "con-avisos" && (
            <div className={`${TARJETA} overflow-hidden`}>
              <p className="px-4 pb-3 pt-4 text-sm text-stone-600 sm:px-5">
                {textoDocumentosPorAtender(documentos.vencidos + documentos.porVencer)}
              </p>
              <ul>
                <Fila
                  href={ENLACES_RESUMEN.vencidos}
                  numero={documentos.vencidos}
                  texto="Vencidos"
                  tono="rojo"
                  alerta={documentos.vencidos > 0}
                />
                <Fila
                  href={ENLACES_RESUMEN.porVencer}
                  numero={documentos.porVencer}
                  texto="Por vencer"
                  tono="amarillo"
                  detalle={textoVencenHoy(documentos.vencenHoy)}
                />
              </ul>
            </div>
          )}
        </Bloque>

        {pendientes.length > 0 && (
          <div className="md:col-span-2">
            <Bloque titulo="Mantenciones por hacer" Icono={IconoReloj}>
              <ul className={`${TARJETA} divide-y divide-stone-100`}>
                {pendientes.map(({ vehiculo, proxima }) => (
                  <li key={vehiculo.id}>
                    <Link
                      href={`/vehiculos/${vehiculo.id}#mantenciones`}
                      className="flex flex-wrap items-center justify-between gap-2 px-4 py-3 text-sm hover:bg-orange-50/60 sm:px-5"
                    >
                      <span>
                        <span className="font-semibold text-stone-900">{formatearPatente(vehiculo.patente)}</span>
                        {vehiculo.numeroInterno && <span className="text-stone-600"> · N.º {vehiculo.numeroInterno}</span>}
                        <span className="block text-stone-700">Toca {describirProxima(proxima)}</span>
                      </span>
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${proxima.estado === "atrasada" ? "bg-red-100 text-red-900" : "bg-amber-100 text-amber-900"}`}
                      >
                        {proxima.estado === "atrasada" ? "Atrasada" : "Pronto"}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </Bloque>
          </div>
        )}
      </div>
    </>
  );
}

// El letrero de arriba: saludo, la empresa, el día y cuántos vehículos tiene.
function Letrero({
  saludo,
  empresa,
  fecha,
  vehiculos,
}: {
  saludo: string;
  empresa: string;
  fecha: string;
  vehiculos: string;
}) {
  const boton =
    "foco-claro inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg px-4 py-2.5 text-sm transition-colors";
  const etiqueta =
    "inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 py-1 pl-2.5 pr-3 text-sm font-medium text-orange-50 [&_svg]:text-orange-200";
  return (
    <section
      aria-label="Tu empresa hoy"
      className="flex flex-col gap-6 rounded-2xl bg-[#9a3412] px-5 py-5 shadow-sm [background-image:radial-gradient(circle_at_88%_0%,rgba(251,146,60,0.55),transparent_45%)] sm:flex-row sm:items-center sm:justify-between sm:px-7 sm:py-6"
    >
      <div className="min-w-0">
        <p className="text-[15px] text-orange-50">{saludo} Así está tu flota hoy.</p>
        <p className="mt-1.5 break-words text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl">
          {empresa}
        </p>
        <p className="mt-3 flex flex-wrap gap-2">
          <span className={etiqueta}>
            <IconoTurno className="size-4" />
            {fecha}
          </span>
          <span className={etiqueta}>
            <IconoBus className="size-4" />
            {vehiculos}
          </span>
        </p>
      </div>
      <Recorrido />
      <div className="flex shrink-0 flex-col gap-2">
        <Link href="/vehiculos/nuevo" className={`${boton} bg-orange-50 font-semibold text-orange-900 hover:bg-white`}>
          <IconoMas className="size-4" />
          Registrar vehículo
        </Link>
        <Link
          href="/documentos/nuevo"
          className={`${boton} border border-white/30 bg-orange-950/40 font-medium text-orange-50 hover:bg-orange-950/55`}
        >
          <IconoMas className="size-4" />
          Registrar documento
        </Link>
      </div>
    </section>
  );
}

// Adorno del letrero: un recorrido con paradas. Solo se ve en pantallas anchas,
// donde queda espacio entre el texto y los botones.
function Recorrido() {
  const linea = "rgb(254 215 170 / 0.45)";
  const borde = "rgb(254 215 170 / 0.7)";
  return (
    <svg
      viewBox="0 0 300 110"
      fill="none"
      aria-hidden="true"
      focusable="false"
      className="hidden h-24 min-w-0 max-w-72 flex-1 xl:block"
    >
      <path
        d="M12 92 C70 92 80 30 150 40 S 240 88 288 20"
        stroke={linea}
        strokeWidth={3}
        strokeDasharray="9 8"
        strokeLinecap="round"
      />
      <circle cx="12" cy="92" r="6" fill="#9a3412" stroke={borde} strokeWidth={3} />
      <circle cx="150" cy="40" r="6" fill="#9a3412" stroke={borde} strokeWidth={3} />
      <circle cx="288" cy="20" r="6" fill="#fed7aa" />
    </svg>
  );
}

function Bloque({
  titulo,
  Icono,
  total,
  children,
}: {
  titulo: string;
  Icono: ComponentType<{ className?: string }>;
  total?: ReactNode;
  children: ReactNode;
}) {
  return (
    <section>
      <div className="flex items-center justify-between gap-3">
        <h2 className="flex items-center gap-2 text-lg font-semibold text-stone-900">
          <span className="flex size-8 items-center justify-center rounded-lg bg-orange-100 text-orange-800">
            <Icono className="size-5" />
          </span>
          {titulo}
        </h2>
        {total}
      </div>
      <div className="mt-3">{children}</div>
    </section>
  );
}

// Barra con la proporción de cada estado. Es solo visual: el texto de abajo dice lo mismo.
function Barra({ partes }: { partes: { valor: number; tono: Tono }[] }) {
  return (
    <div aria-hidden="true" className="mx-4 mt-4 flex h-2.5 gap-0.5 overflow-hidden rounded-full bg-stone-100 sm:mx-5">
      {partes
        .filter((parte) => parte.valor > 0)
        .map((parte) => (
          <span key={parte.tono} className={COLOR_ESTADO[parte.tono]} style={{ flexGrow: parte.valor }} />
        ))}
    </div>
  );
}

// Un estado con su número, que lleva al listado ya filtrado.
function Fila({
  href,
  numero,
  texto,
  tono,
  detalle,
  alerta = false,
}: {
  href: string;
  numero: number;
  texto: string;
  tono: Tono;
  detalle?: string | null;
  alerta?: boolean;
}) {
  return (
    <li className="border-t border-stone-100">
      <Link href={href} className="flex items-center gap-3 px-4 py-3 transition-colors hover:bg-stone-50 sm:px-5">
        <span aria-hidden="true" className={`size-2.5 shrink-0 rounded-full ${COLOR_ESTADO[tono]}`} />
        <span className="flex min-w-0 flex-1 flex-wrap items-center gap-x-2 gap-y-1 font-medium text-stone-700">
          {texto}
          {detalle && (
            <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2 py-0.5 text-xs font-medium text-amber-900">
              <IconoReloj className="size-3.5" />
              {detalle}
            </span>
          )}
        </span>
        <span className={`text-2xl font-bold tabular-nums ${alerta ? "text-red-700" : "text-stone-900"}`}>
          {numero}
        </span>
        <IconoFlecha className="size-4 shrink-0 text-stone-400" />
      </Link>
    </li>
  );
}

function SinDatos({ mensaje, href, boton }: { mensaje: string; href: string; boton: string }) {
  return (
    <div className="rounded-xl border-2 border-dashed border-stone-300 bg-white px-4 py-8 text-center">
      <p className="font-medium text-stone-800">{mensaje}</p>
      <Link href={href} className={`mt-4 ${BOTON_PRINCIPAL}`}>
        <IconoMas className="size-4" />
        {boton}
      </Link>
    </div>
  );
}
