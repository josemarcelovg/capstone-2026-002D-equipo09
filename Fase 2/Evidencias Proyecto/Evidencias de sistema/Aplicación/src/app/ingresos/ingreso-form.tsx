"use client";

import Link from "next/link";
import { unstable_rethrow } from "next/navigation";
import { useState, useTransition, type FormEvent, type ReactNode } from "react";
import { llamarAlServidor, SIN_CONEXION } from "@/lib/guardado";
import { validarIngreso, type DatosIngreso, type ErroresIngreso } from "@/lib/ingresos";
import type { OpcionVehiculo } from "@/lib/ingresos-datos";
import { ETIQUETA_ESTADO, formatearPatente } from "@/lib/vehiculos";
import { BOTON_PRINCIPAL, BOTON_SECUNDARIO, CONTROL } from "../estilos";
import { guardarIngreso } from "./acciones";

function Campo({
  nombre,
  etiqueta,
  error,
  ayuda,
  opcional = false,
  children,
}: {
  nombre: string;
  etiqueta: string;
  error?: string;
  ayuda?: string;
  opcional?: boolean;
  children: ReactNode;
}) {
  return (
    <div className="min-w-0">
      <label htmlFor={nombre} className="text-sm font-medium text-stone-800">
        {etiqueta}
        {opcional && <span className="font-normal text-stone-500"> (opcional)</span>}
      </label>
      {children}
      {error ? (
        <p id={`${nombre}-error`} className="mt-1 text-sm text-red-700">
          {error}
        </p>
      ) : (
        ayuda && (
          <p id={`${nombre}-ayuda`} className="mt-1 text-xs text-stone-600">
            {ayuda}
          </p>
        )
      )}
    </div>
  );
}

export type ValoresIngreso = { fecha: string; monto: string; vehiculoId: string; descripcion: string };

// Formulario para registrar o corregir un ingreso.
export function IngresoForm({
  ingresoId,
  hoy,
  valores,
  vehiculos,
  volver,
}: {
  ingresoId?: string;
  hoy: string;
  valores: ValoresIngreso;
  vehiculos: OpcionVehiculo[];
  volver: string;
}) {
  const [errores, setErrores] = useState<ErroresIngreso>({});
  const [guardando, iniciarGuardado] = useTransition();

  function enviar(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault();
    const formulario = evento.currentTarget;
    const datos = new FormData(formulario);

    const mostrar = (nuevos: ErroresIngreso) => {
      setErrores(nuevos);
      const primero = formulario.elements.namedItem(Object.keys(nuevos)[0]);
      if (primero instanceof HTMLElement) primero.focus();
    };

    // Se valida primero en el navegador; el servidor vuelve a validar.
    const resultado = validarIngreso(Object.fromEntries(datos), hoy);
    if (!resultado.ok) return mostrar(resultado.errores);

    iniciarGuardado(async () => {
      const delServidor = await llamarAlServidor(
        () => guardarIngreso(ingresoId ?? null, datos),
        { general: SIN_CONEXION },
        unstable_rethrow,
      );
      if (delServidor) mostrar(delServidor);
    });
  }

  const control = (nombre: keyof DatosIngreso, ayuda = false) => ({
    id: nombre,
    name: nombre,
    className: CONTROL,
    defaultValue: valores[nombre],
    "aria-invalid": Boolean(errores[nombre]),
    "aria-describedby": errores[nombre] ? `${nombre}-error` : ayuda ? `${nombre}-ayuda` : undefined,
  });

  return (
    <form onSubmit={enviar} noValidate className="rounded-xl border border-stone-200 bg-white shadow-sm p-4 sm:p-6">
      {errores.general && (
        <p role="alert" className="mb-4 rounded-lg border border-red-200 bg-red-50 px-4 py-2.5 text-sm font-medium text-red-800">
          {errores.general}
        </p>
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        <Campo nombre="fecha" etiqueta="Fecha" error={errores.fecha}>
          <input {...control("fecha")} type="date" max={hoy} />
        </Campo>

        <Campo
          nombre="monto"
          etiqueta="Monto en pesos"
          error={errores.monto}
          ayuda="Sin decimales, por ejemplo 150.000."
        >
          <input {...control("monto", true)} inputMode="numeric" autoComplete="off" placeholder="150.000" />
        </Campo>

        <Campo
          nombre="vehiculoId"
          etiqueta="Vehículo"
          error={errores.vehiculoId}
          ayuda="Para la recaudación de un vehículo. Déjalo vacío si el ingreso es de la empresa."
          opcional
        >
          <select {...control("vehiculoId", true)}>
            <option value="">Sin vehículo</option>
            {vehiculos.map((vehiculo) => (
              <option key={vehiculo.id} value={vehiculo.id}>
                {formatearPatente(vehiculo.patente)}
                {vehiculo.numeroInterno ? ` · N° ${vehiculo.numeroInterno}` : ""}
                {vehiculo.estado === "activo" ? "" : ` · ${ETIQUETA_ESTADO[vehiculo.estado]}`}
              </option>
            ))}
          </select>
        </Campo>

        <Campo
          nombre="descripcion"
          etiqueta="Descripción"
          error={errores.descripcion}
          ayuda="Por ejemplo, el servicio realizado o el recorrido."
          opcional
        >
          <input {...control("descripcion", true)} maxLength={200} autoComplete="off" />
        </Campo>
      </div>

      <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
        <Link href={volver} className={BOTON_SECUNDARIO}>
          Cancelar
        </Link>
        <button type="submit" disabled={guardando} className={BOTON_PRINCIPAL}>
          {guardando ? "Guardando…" : ingresoId ? "Guardar cambios" : "Registrar ingreso"}
        </button>
      </div>
    </form>
  );
}
