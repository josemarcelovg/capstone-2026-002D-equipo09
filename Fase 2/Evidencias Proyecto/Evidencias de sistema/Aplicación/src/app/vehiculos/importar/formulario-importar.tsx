"use client";

import { unstable_rethrow } from "next/navigation";
import { useState, useTransition, type ChangeEvent } from "react";
import { llamarAlServidor, SIN_CONEXION } from "@/lib/guardado";
import { formatearPatente, ETIQUETA_TIPO } from "@/lib/vehiculos";
import { BOTON_PRINCIPAL, BOTON_SECUNDARIO, CONTROL, ETIQUETA_PATENTE, TARJETA } from "../../estilos";
import { importarVehiculos, revisarPlanilla, type ResultadoImportacion } from "./acciones";

// Excel en Windows guarda el CSV en Windows-1252 si no se elige "CSV UTF-8": se prueba UTF-8 primero.
async function leerArchivo(archivo: File) {
  const bytes = await archivo.arrayBuffer();
  try {
    return new TextDecoder("utf-8", { fatal: true }).decode(bytes);
  } catch {
    return new TextDecoder("windows-1252").decode(bytes);
  }
}

export function FormularioImportar() {
  const [texto, setTexto] = useState("");
  const [resultado, setResultado] = useState<ResultadoImportacion | null>(null);
  const [revisando, iniciarRevision] = useTransition();
  const [guardando, iniciarGuardado] = useTransition();

  const filas = resultado?.filas ?? [];
  const conErrores = filas.filter((fila) => fila.errores.length > 0).length;
  const listos = filas.length > 0 && conErrores === 0;

  function revisar(contenido: string) {
    setTexto(contenido);
    iniciarRevision(async () => {
      setResultado(
        await llamarAlServidor(() => revisarPlanilla(contenido), { error: SIN_CONEXION }, unstable_rethrow),
      );
    });
  }

  async function elegirArchivo(evento: ChangeEvent<HTMLInputElement>) {
    const archivo = evento.currentTarget.files?.[0];
    evento.currentTarget.value = "";
    if (archivo) revisar(await leerArchivo(archivo));
  }

  function registrar(soloCorrectas = false) {
    iniciarGuardado(async () => {
      setResultado(
        await llamarAlServidor(() => importarVehiculos(texto, soloCorrectas), { error: SIN_CONEXION }, unstable_rethrow),
      );
    });
  }

  const correctas = filas.length - conErrores;

  return (
    <div className="grid gap-4">
      <section className={`${TARJETA} p-4 sm:p-6`}>
        <h2 className="font-semibold text-stone-900">1. Prepara tu planilla</h2>
        <p className="mt-1 text-sm text-stone-700">
          Usa una fila por vehículo y estos títulos en la primera fila: Patente, Tipo, Marca, Modelo, Año y
          Capacidad de pasajeros. Número interno, Color y Observaciones son opcionales. El tipo puede ser Bus,
          Minibús, Van, Furgón, Automóvil u Otro. La patente puede ir con o sin guion.
        </p>
        <a href="/vehiculos/importar/plantilla" download className={`mt-3 ${BOTON_SECUNDARIO}`}>
          Descargar plantilla para Excel
        </a>
      </section>

      <section className={`${TARJETA} p-4 sm:p-6`}>
        <h2 className="font-semibold text-stone-900">2. Copia las filas o elige el archivo</h2>
        <label htmlFor="planilla" className="mt-2 block text-sm text-stone-700">
          En Excel, selecciona las filas con sus títulos, cópialas (Ctrl+C) y pégalas aquí (Ctrl+V).
        </label>
        <textarea
          id="planilla"
          rows={6}
          value={texto}
          onChange={(evento) => {
            setTexto(evento.currentTarget.value);
            setResultado(null);
          }}
          onPaste={(evento) => {
            const pegado = evento.clipboardData.getData("text");
            if (pegado) {
              evento.preventDefault();
              revisar(pegado);
            }
          }}
          placeholder={"Patente\tTipo\tMarca\tModelo\tAño\tCapacidad de pasajeros\nBBCD12\tBus\tMercedes-Benz\tO500\t2020\t40"}
          className={`${CONTROL} font-mono text-sm`}
        />
        <div className="mt-3 flex flex-col gap-3 sm:flex-row sm:items-center">
          <button type="button" onClick={() => revisar(texto)} disabled={revisando || guardando} className={BOTON_SECUNDARIO}>
            {revisando ? "Revisando…" : "Revisar planilla"}
          </button>
          <label className={`${BOTON_SECUNDARIO} cursor-pointer`}>
            O elegir un archivo CSV
            <input type="file" accept=".csv,.txt,text/csv,text/plain" onChange={elegirArchivo} className="sr-only" />
          </label>
        </div>
      </section>

      {resultado?.error && (
        <p role="alert" className="rounded-lg border border-red-200 bg-red-50 px-4 py-2.5 text-sm font-medium text-red-800">
          {resultado.error}
        </p>
      )}

      {filas.length > 0 && (
        <section className={`${TARJETA} p-4 sm:p-6`} aria-live="polite">
          <h2 className="font-semibold text-stone-900">3. Revisa y registra</h2>
          <p className={`mt-1 text-sm ${listos ? "text-emerald-800" : "text-red-800"}`}>
            {listos
              ? `${filas.length} ${filas.length === 1 ? "vehículo listo" : "vehículos listos"} para registrar.`
              : `${conErrores} de ${filas.length} filas tienen errores. Corrígelas en tu planilla y vuelve a pegarla, o registra solo las que están bien y carga las otras después.`}
          </p>

          <div className="mt-3 max-h-96 overflow-auto rounded-lg border border-stone-200">
            <table className="w-full text-left text-sm">
              <thead className="sticky top-0 bg-stone-50 text-xs uppercase tracking-wider text-stone-600">
                <tr>
                  <th scope="col" className="px-3 py-2 font-medium">Fila</th>
                  <th scope="col" className="px-3 py-2 font-medium">Patente</th>
                  <th scope="col" className="px-3 py-2 font-medium">Vehículo</th>
                  <th scope="col" className="px-3 py-2 font-medium">Revisión</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100 text-stone-800">
                {filas.map((fila) => (
                  <tr key={fila.numero} className={fila.errores.length ? "bg-red-50/60" : undefined}>
                    <td className="px-3 py-2 text-stone-600">{fila.numero}</td>
                    <td className="px-3 py-2 font-mono">
                      {fila.patente ? <span className={ETIQUETA_PATENTE}>{formatearPatente(fila.patente)}</span> : "—"}
                    </td>
                    <td className="px-3 py-2">
                      {fila.datos
                        ? `${ETIQUETA_TIPO[fila.datos.tipo]} ${fila.datos.marca} ${fila.datos.modelo} · ${fila.datos.anio} · ${fila.datos.capacidadPasajeros} pas.`
                        : "—"}
                    </td>
                    <td className="px-3 py-2">
                      {fila.errores.length === 0 ? (
                        <span className="font-medium text-emerald-800">Bien</span>
                      ) : (
                        <ul className="list-disc pl-4 text-red-800">
                          {fila.errores.map((error) => (
                            <li key={error}>{error}</li>
                          ))}
                        </ul>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-4 flex flex-col gap-3 sm:flex-row">
            <button type="button" onClick={() => registrar()} disabled={!listos || guardando} className={BOTON_PRINCIPAL}>
              {guardando
                ? "Registrando…"
                : listos
                  ? `Registrar ${filas.length} ${filas.length === 1 ? "vehículo" : "vehículos"}`
                  : `Corrige ${conErrores} ${conErrores === 1 ? "fila" : "filas"} para registrar todo`}
            </button>
            {!listos && correctas > 0 && (
              <button type="button" onClick={() => registrar(true)} disabled={guardando} className={BOTON_SECUNDARIO}>
                {`Registrar solo ${correctas === 1 ? "la fila correcta" : `las ${correctas} filas correctas`}`}
              </button>
            )}
          </div>
        </section>
      )}
    </div>
  );
}
