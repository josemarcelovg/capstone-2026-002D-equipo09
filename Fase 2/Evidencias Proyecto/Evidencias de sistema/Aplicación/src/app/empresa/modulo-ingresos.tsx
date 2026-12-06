"use client";

import { unstable_rethrow } from "next/navigation";
import { useState, useTransition } from "react";
import { llamarAlServidor, SIN_CONEXION } from "@/lib/guardado";
import { BOTON_PRINCIPAL, BOTON_SECUNDARIO, TARJETA } from "../estilos";
import { Insignia } from "../insignia";
import { cambiarModuloDeIngresos } from "./acciones";

// Activa o desactiva el módulo opcional de ingresos (PB-21). Viene desactivado.
export function ModuloIngresos({ activo }: { activo: boolean }) {
  const [cambiando, iniciarCambio] = useTransition();
  const [error, setError] = useState<string>();

  function cambiar() {
    // Al desactivar se confirma, para que quede claro que los ingresos no se pierden.
    if (
      activo &&
      !window.confirm(
        "\"Ingresos\" dejará de aparecer en el menú. Los ingresos registrados no se borran y vuelven a verse si lo activas de nuevo. ¿Desactivar el módulo?",
      )
    ) {
      return;
    }
    iniciarCambio(async () =>
      setError(await llamarAlServidor(() => cambiarModuloDeIngresos(!activo), SIN_CONEXION, unstable_rethrow)),
    );
  }

  return (
    <section
      aria-labelledby="titulo-modulo-ingresos"
      className={`${TARJETA} mt-6 flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between sm:p-6`}
    >
      <div>
        <h2 id="titulo-modulo-ingresos" className="flex flex-wrap items-center gap-2 font-semibold text-stone-900">
          Módulo de ingresos
          <Insignia tono={activo ? "verde" : "gris"}>{activo ? "Activado" : "Desactivado"}</Insignia>
        </h2>
        <p className="mt-1 text-sm text-stone-600">
          Opcional. Registra la recaudación diaria o el ingreso de cada servicio y revisa el total de un período.
        </p>
        {error && (
          <p role="alert" className="mt-2 text-sm text-red-700">
            {error}
          </p>
        )}
      </div>
      <button
        type="button"
        onClick={cambiar}
        disabled={cambiando}
        className={`${activo ? BOTON_SECUNDARIO : BOTON_PRINCIPAL} w-full shrink-0 sm:w-auto`}
      >
        {cambiando ? "Guardando…" : activo ? "Desactivar" : "Activar"}
      </button>
    </section>
  );
}
