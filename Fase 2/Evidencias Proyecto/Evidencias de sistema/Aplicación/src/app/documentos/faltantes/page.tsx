import type { Metadata } from "next";
import Link from "next/link";
import { ETIQUETA_TIPO_DOCUMENTO } from "@/lib/documentos";
import { documentosFaltantes, textoFaltantes } from "@/lib/faltantes-datos";
import { contextoDeLaSesion } from "@/lib/sesion";
import { formatearPatente } from "@/lib/vehiculos";
import { Encabezado } from "../../encabezado";
import { ETIQUETA_PATENTE, TARJETA } from "../../estilos";

export const metadata: Metadata = { title: "Documentos que faltan" };

// Vehículos y conductores sin sus documentos obligatorios registrados (tercera ronda, SIM-16).
export default async function PaginaFaltantes() {
  const faltantes = await documentosFaltantes(await contextoDeLaSesion());

  return (
    <>
      <Link href="/documentos" className="text-sm font-medium text-orange-800 hover:underline">
        ← Volver a los documentos
      </Link>
      <div className="mt-2">
        <Encabezado
          titulo="Documentos que faltan"
          descripcion="Vehículos que no están inactivos sin revisión técnica, SOAP o permiso de circulación, y conductores activos sin licencia."
        />
      </div>

      {faltantes.length === 0 ? (
        <p className={`${TARJETA} mt-6 px-4 py-8 text-center text-emerald-900`}>
          Todos tus vehículos y conductores tienen registrados sus documentos obligatorios.
        </p>
      ) : (
        <>
          <p className="mt-4 text-sm font-medium text-amber-900">{textoFaltantes(faltantes)}.</p>
          <ul className={`${TARJETA} mt-3 divide-y divide-stone-100`}>
            {faltantes.map((fila) => (
              <li key={fila.id} className="flex flex-col gap-2 px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:px-5">
                <Link
                  href={`/${fila.dueno === "vehiculo" ? "vehiculos" : "conductores"}/${fila.id}`}
                  className="font-medium text-stone-900 hover:underline"
                >
                  {fila.dueno === "vehiculo" ? (
                    <span className={`${ETIQUETA_PATENTE} font-mono`}>{formatearPatente(fila.nombre)}</span>
                  ) : (
                    fila.nombre
                  )}
                </Link>
                <div className="flex flex-wrap gap-2">
                  {fila.faltan.map((tipo) => (
                    <Link
                      key={tipo}
                      href={`/documentos/nuevo?${fila.dueno}=${fila.id}&tipo=${tipo}`}
                      className="rounded-full border border-amber-300 bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-900 hover:bg-amber-100"
                    >
                      + {ETIQUETA_TIPO_DOCUMENTO[tipo]}
                    </Link>
                  ))}
                </div>
              </li>
            ))}
          </ul>
        </>
      )}
    </>
  );
}
