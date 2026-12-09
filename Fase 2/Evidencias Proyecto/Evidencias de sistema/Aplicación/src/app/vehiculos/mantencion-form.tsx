"use client";

import Link from "next/link";
import { unstable_rethrow } from "next/navigation";
import { useState, useTransition, type FormEvent, type ReactNode } from "react";
import { llamarAlServidor, SIN_CONEXION } from "@/lib/guardado";
import {
  ETIQUETA_TIPO_MANTENCION,
  TIPOS_MANTENCION,
  validarMantencion,
  type DatosMantencion,
  type ErroresMantencion,
} from "@/lib/mantenciones";
import { BOTON_PRINCIPAL, BOTON_SECUNDARIO, CONTROL } from "../estilos";
import { guardarMantencion } from "./mantenciones-acciones";

function Campo({
  nombre,
  etiqueta,
  error,
  ayuda,
  opcional = false,
  ancho = false,
  children,
}: {
  nombre: string;
  etiqueta: string;
  error?: string;
  ayuda?: string;
  opcional?: boolean;
  ancho?: boolean;
  children: ReactNode;
}) {
  return (
    <div className={ancho ? "sm:col-span-2" : undefined}>
      <label htmlFor={nombre} className="text-sm font-medium text-stone-800">
        {etiqueta}
        {opcional && <span className="font-normal text-stone-500"> (opcional)</span>}
      </label>
      {children}
      {error ? (
        <p id={`${nombre}-error`} className="mt-1 text-sm text-red-700">{error}</p>
      ) : (
        ayuda && <p id={`${nombre}-ayuda`} className="mt-1 text-xs text-stone-600">{ayuda}</p>
      )}
    </div>
  );
}

// Formulario para registrar una mantención de un vehículo (JOA-58).
export function MantencionForm({
  vehiculoId,
  hoy,
  ultimoKilometraje,
}: {
  vehiculoId: string;
  hoy: string;
  ultimoKilometraje: number | null;
}) {
  const [errores, setErrores] = useState<ErroresMantencion>({});
  const [guardando, iniciarGuardado] = useTransition();

  function enviar(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault();
    const formulario = evento.currentTarget;
    const datos = new FormData(formulario);
    const mostrar = (nuevos: ErroresMantencion) => {
      setErrores(nuevos);
      const primero = formulario.elements.namedItem(Object.keys(nuevos)[0]);
      if (primero instanceof HTMLElement) primero.focus();
    };
    const resultado = validarMantencion(Object.fromEntries(datos), hoy);
    if (!resultado.ok) return mostrar(resultado.errores);
    iniciarGuardado(async () => {
      const delServidor = await llamarAlServidor(
        () => guardarMantencion(vehiculoId, datos),
        { general: SIN_CONEXION },
        unstable_rethrow,
      );
      if (delServidor) mostrar(delServidor);
    });
  }

  // Al corregir un campo se quita su mensaje de error.
  function limpiarError(evento: FormEvent<HTMLFormElement>) {
    const nombre = (evento.target as HTMLInputElement).name as keyof ErroresMantencion;
    if (!errores[nombre]) return;
    setErrores((actuales) => {
      const quedan = { ...actuales };
      delete quedan[nombre];
      return quedan;
    });
  }

  const control = (nombre: keyof DatosMantencion, ayuda = false) => ({
    id: nombre,
    name: nombre,
    className: CONTROL,
    "aria-invalid": Boolean(errores[nombre]),
    "aria-describedby": errores[nombre] ? `${nombre}-error` : ayuda ? `${nombre}-ayuda` : undefined,
  });

  return (
    <form onSubmit={enviar} onChange={limpiarError} noValidate className="rounded-xl border border-stone-200 bg-white p-4 shadow-sm sm:p-6">
      {errores.general && (
        <p role="alert" className="mb-4 rounded-lg border border-red-200 bg-red-50 px-4 py-2.5 text-sm font-medium text-red-800">
          {errores.general}
        </p>
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        <Campo nombre="fecha" etiqueta="Fecha" error={errores.fecha}>
          <input {...control("fecha")} type="date" defaultValue={hoy} max={hoy} />
        </Campo>

        <Campo nombre="tipo" etiqueta="Tipo" error={errores.tipo}>
          <select {...control("tipo")} defaultValue="">
            <option value="">Selecciona un tipo</option>
            {TIPOS_MANTENCION.map((tipo) => (
              <option key={tipo} value={tipo}>{ETIQUETA_TIPO_MANTENCION[tipo]}</option>
            ))}
          </select>
        </Campo>

        <Campo nombre="descripcion" etiqueta="Qué se hizo" error={errores.descripcion} ancho>
          <textarea {...control("descripcion")} rows={2} maxLength={300} placeholder="Ej.: Cambio de aceite y filtros; frenos delanteros" />
        </Campo>

        <Campo
          nombre="kilometraje"
          etiqueta="Kilómetros del vehículo"
          error={errores.kilometraje}
          opcional
          ayuda={ultimoKilometraje !== null ? `La última vez se anotaron ${ultimoKilometraje.toLocaleString("es-CL")} km.` : undefined}
        >
          <input {...control("kilometraje", ultimoKilometraje !== null)} inputMode="numeric" maxLength={12} placeholder="Ej.: 125.000" />
        </Campo>

        <Campo nombre="costo" etiqueta="Costo" error={errores.costo} opcional>
          <input {...control("costo")} inputMode="numeric" maxLength={14} placeholder="Ej.: 180.000" />
        </Campo>

        <Campo nombre="taller" etiqueta="Taller o mecánico" error={errores.taller} opcional ancho>
          <input {...control("taller")} maxLength={100} />
        </Campo>
      </div>

      <fieldset className="mt-6 rounded-lg border border-stone-200 p-4">
        <legend className="px-1 text-sm font-semibold text-stone-900">Próxima mantención (opcional)</legend>
        <p className="text-xs text-stone-600">
          Anota cuándo toca la siguiente, por fecha, por kilómetros o ambas. MicroLogist te avisa en Inicio cuando falten
          15 días o 1.000 km.
        </p>
        <div className="mt-3 grid gap-4 sm:grid-cols-2">
          <Campo nombre="proximaFecha" etiqueta="Fecha" error={errores.proximaFecha} opcional>
            <input {...control("proximaFecha")} type="date" min={hoy} />
          </Campo>
          <Campo nombre="proximoKilometraje" etiqueta="A los kilómetros" error={errores.proximoKilometraje} opcional>
            <input {...control("proximoKilometraje")} inputMode="numeric" maxLength={12} placeholder="Ej.: 135.000" />
          </Campo>
        </div>
      </fieldset>

      <div className="sticky bottom-0 -mx-4 mt-6 flex flex-col-reverse gap-3 border-t border-stone-200 bg-white px-4 py-3 sm:static sm:mx-0 sm:flex-row sm:justify-end sm:border-0 sm:p-0">
        <Link href={`/vehiculos/${vehiculoId}#mantenciones`} className={BOTON_SECUNDARIO}>
          Cancelar
        </Link>
        <button type="submit" disabled={guardando} className={BOTON_PRINCIPAL}>
          {guardando ? "Guardando…" : "Registrar mantención"}
        </button>
      </div>
    </form>
  );
}
