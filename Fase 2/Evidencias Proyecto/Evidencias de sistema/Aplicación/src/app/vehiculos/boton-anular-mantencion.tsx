"use client";

import { unstable_rethrow } from "next/navigation";
import { useId, useRef, useState, useTransition, type FormEvent } from "react";
import { llamarAlServidor, SIN_CONEXION } from "@/lib/guardado";
import { BOTON_SECUNDARIO } from "../estilos";
import { anularMantencionDesdePantalla } from "./mantenciones-acciones";

const BOTON_ANULAR =
  "rounded-lg border border-red-700 px-3 py-1.5 text-sm font-medium text-red-800 hover:bg-red-50 disabled:opacity-60";

// Pide confirmación antes de anular la mantención.
export function BotonAnularMantencion({ id, pregunta }: { id: string; pregunta: string }) {
  const dialogo = useRef<HTMLDialogElement>(null);
  const titulo = useId();
  const [anulando, iniciarAnulacion] = useTransition();
  const [error, setError] = useState<string>();

  function confirmar(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault();
    iniciarAnulacion(async () =>
      setError(await llamarAlServidor(() => anularMantencionDesdePantalla(id), SIN_CONEXION, unstable_rethrow)),
    );
  }

  return (
    <>
      <button type="button" onClick={() => dialogo.current?.showModal()} className={BOTON_ANULAR}>
        Anular
      </button>
      <dialog
        ref={dialogo}
        aria-labelledby={titulo}
        className="m-auto w-[calc(100%-2rem)] max-w-md rounded-xl bg-white p-4 shadow-lg backdrop:bg-stone-900/50 sm:p-6"
      >
        <form onSubmit={confirmar}>
          <p id={titulo} className="font-semibold text-stone-900">{pregunta}</p>
          {error && (
            <p role="alert" className="mt-2 text-sm text-red-700">{error}</p>
          )}
          <div className="mt-4 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
            <button type="button" onClick={() => dialogo.current?.close()} className={BOTON_SECUNDARIO}>
              Volver
            </button>
            <button type="submit" disabled={anulando} className={BOTON_ANULAR}>
              {anulando ? "Anulando…" : "Anular mantención"}
            </button>
          </div>
        </form>
      </dialog>
    </>
  );
}
