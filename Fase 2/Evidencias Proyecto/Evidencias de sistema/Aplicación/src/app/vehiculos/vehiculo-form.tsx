"use client";

import Link from "next/link";
import { unstable_rethrow } from "next/navigation";
import { useEffect, useState, useTransition, type FormEvent, type ReactNode } from "react";
import { llamarAlServidor, SIN_CONEXION } from "@/lib/guardado";
import {
  DESCRIPCION_ESTADO,
  ETIQUETA_ESTADO,
  ETIQUETA_TIPO,
  TIPOS,
  validarVehiculo,
  type DatosVehiculo,
  type ErroresVehiculo,
  type Estado,
  type Vehiculo,
} from "@/lib/vehiculos";
import { guardarVehiculo } from "./acciones";
import { CampoPatente } from "./campo-patente";
import { BOTON_PRINCIPAL, BOTON_SECUNDARIO, CONTROL } from "../estilos";


function Campo({
  nombre,
  etiqueta,
  error,
  opcional = false,
  ancho = false,
  ayuda,
  children,
}: {
  nombre: string;
  etiqueta: string;
  error?: string;
  opcional?: boolean;
  ancho?: boolean;
  ayuda?: string;
  children: ReactNode;
}) {
  return (
    <div className={ancho ? "sm:col-span-2" : undefined}>
      <label htmlFor={nombre} className="text-sm font-medium text-stone-800">
        {etiqueta}
        {opcional && <span className="font-normal text-stone-500"> (opcional)</span>}
      </label>
      {children}
      {ayuda && !error && (
        <p id={`${nombre}-ayuda`} className="mt-1 text-xs text-stone-600">
          {ayuda}
        </p>
      )}
      {error && (
        <p id={`${nombre}-error`} className="mt-1 text-sm text-red-700">
          {error}
        </p>
      )}
    </div>
  );
}

// Formulario para registrar o editar un vehículo.
export function VehiculoForm({
  vehiculo,
  conductores,
}: {
  vehiculo?: Vehiculo;
  conductores: { id: string; nombre: string }[];
}) {
  const [errores, setErrores] = useState<ErroresVehiculo>({});
  const [guardando, iniciarGuardado] = useTransition();
  const [estado, setEstado] = useState<Estado>(vehiculo?.estado ?? "activo");

  // Al registrar, el cursor parte en la patente para escribir al tiro. Va en un efecto porque
  // autoFocus no se aplica cuando la página llega cargada desde el servidor.
  useEffect(() => {
    if (!vehiculo) document.getElementById("patente")?.focus();
  }, [vehiculo]);

  function enviar(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault();
    const formulario = evento.currentTarget;
    const datos = new FormData(formulario);

    const mostrar = (nuevos: ErroresVehiculo) => {
      setErrores(nuevos);
      const primero = formulario.elements.namedItem(Object.keys(nuevos)[0]);
      if (primero instanceof HTMLElement) primero.focus();
    };

    // Se valida primero en el navegador; el servidor vuelve a validar.
    const resultado = validarVehiculo(Object.fromEntries(datos));
    if (!resultado.ok) return mostrar(resultado.errores);

    iniciarGuardado(async () => {
      const delServidor = await llamarAlServidor(
        () => guardarVehiculo(vehiculo?.id ?? null, datos),
        { general: SIN_CONEXION },
        unstable_rethrow,
      );
      if (delServidor) mostrar(delServidor);
    });
  }

  // Al corregir un campo se quita su mensaje de error, sin esperar a guardar otra vez.
  function limpiarError(evento: FormEvent<HTMLFormElement>) {
    const nombre = (evento.target as HTMLInputElement).name as keyof ErroresVehiculo;
    if (!errores[nombre]) return;
    setErrores((actuales) => {
      const quedan = { ...actuales };
      delete quedan[nombre];
      return quedan;
    });
  }

  const control = (nombre: keyof DatosVehiculo) => ({
    id: nombre,
    name: nombre,
    className: CONTROL,
    defaultValue: vehiculo?.[nombre] ?? "",
    "aria-invalid": Boolean(errores[nombre]),
    "aria-describedby": errores[nombre] ? `${nombre}-error` : undefined,
  });

  return (
    <form onSubmit={enviar} onChange={limpiarError} noValidate className="rounded-xl border border-stone-200 bg-white shadow-sm p-4 sm:p-6">
      {errores.general && (
        <p role="alert" className="mb-4 rounded-lg border border-red-200 bg-red-50 px-4 py-2.5 text-sm font-medium text-red-800">
          {errores.general}
        </p>
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        <Campo
          nombre="patente"
          etiqueta="Patente"
          error={errores.patente}
          ayuda="Con o sin guion, se guarda igual."
        >
          <CampoPatente
            {...control("patente")}
            aria-describedby={errores.patente ? "patente-error" : "patente-ayuda"}
            placeholder="BBCD12"
            maxLength={10}
          />
        </Campo>

        <Campo nombre="tipo" etiqueta="Tipo" error={errores.tipo}>
          <select {...control("tipo")}>
            <option value="">Selecciona un tipo</option>
            {TIPOS.map((tipo) => (
              <option key={tipo} value={tipo}>
                {ETIQUETA_TIPO[tipo]}
              </option>
            ))}
          </select>
        </Campo>

        <Campo nombre="marca" etiqueta="Marca" error={errores.marca}>
          {/* "Ej.:" para que el ejemplo no parezca un dato ya escrito. */}
          <input {...control("marca")} placeholder="Ej.: Hyundai" maxLength={50} />
        </Campo>

        <Campo nombre="modelo" etiqueta="Modelo" error={errores.modelo}>
          <input {...control("modelo")} placeholder="Ej.: County" maxLength={50} />
        </Campo>

        <Campo nombre="anio" etiqueta="Año" error={errores.anio}>
          <input {...control("anio")} inputMode="numeric" maxLength={4} />
        </Campo>

        <Campo
          nombre="capacidadPasajeros"
          etiqueta="Capacidad de pasajeros"
          error={errores.capacidadPasajeros}
        >
          <input {...control("capacidadPasajeros")} inputMode="numeric" maxLength={3} />
        </Campo>

        <Campo
          nombre="numeroInterno"
          etiqueta="Número interno"
          error={errores.numeroInterno}
          opcional
        >
          <input {...control("numeroInterno")} maxLength={20} />
        </Campo>

        <Campo nombre="color" etiqueta="Color" error={errores.color} opcional>
          <input {...control("color")} maxLength={30} />
        </Campo>

        {vehiculo?.estado === "inactivo" ? (
          <input type="hidden" name="estado" value="inactivo" />
        ) : (
          <Campo nombre="estado" etiqueta="Estado" error={errores.estado}>
            <select
              {...control("estado")}
              defaultValue={vehiculo?.estado ?? "activo"}
              onChange={(evento) => setEstado(evento.currentTarget.value as Estado)}
            >
              <option value="activo">{ETIQUETA_ESTADO.activo}</option>
              <option value="en_mantencion">{ETIQUETA_ESTADO.en_mantencion}</option>
            </select>
            {/* Explica el estado elegido, no siempre "En mantención" (tercera ronda, SIM-16). */}
            <p className="mt-1 text-xs text-stone-600">
              <span className="font-semibold">{ETIQUETA_ESTADO[estado]}:</span> {DESCRIPCION_ESTADO[estado]}
            </p>
          </Campo>
        )}

        <Campo nombre="conductorId" etiqueta="Conductor asignado" error={errores.conductorId} opcional>
          <select {...control("conductorId")}>
            <option value="">Sin conductor asignado</option>
            {conductores.map((conductor) => (
              <option key={conductor.id} value={conductor.id}>
                {conductor.nombre}
              </option>
            ))}
          </select>
        </Campo>

        <Campo
          nombre="observaciones"
          etiqueta="Observaciones"
          error={errores.observaciones}
          opcional
          ancho
        >
          <textarea {...control("observaciones")} rows={3} maxLength={500} />
        </Campo>
      </div>

      {/* En el celular los botones quedan pegados abajo, para no tener que buscar dónde se guarda. */}
      <div className="sticky bottom-0 -mx-4 mt-6 flex flex-col-reverse gap-3 border-t border-stone-200 bg-white px-4 py-3 sm:static sm:mx-0 sm:flex-row sm:justify-end sm:border-0 sm:p-0">
        <Link
          href="/vehiculos"
          className={BOTON_SECUNDARIO}
        >
          Cancelar
        </Link>
        <button
          type="submit"
          disabled={guardando}
          className={BOTON_PRINCIPAL}
        >
          {guardando ? "Guardando…" : vehiculo ? "Guardar cambios" : "Registrar vehículo"}
        </button>
      </div>
    </form>
  );
}
