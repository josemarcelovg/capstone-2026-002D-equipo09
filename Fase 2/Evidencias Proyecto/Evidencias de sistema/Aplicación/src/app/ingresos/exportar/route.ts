import { notFound } from "next/navigation";
import type { NextRequest } from "next/server";
import { respuestaCsv } from "@/lib/csv";
import { formatearFecha } from "@/lib/fechas";
import { leerPeriodo } from "@/lib/ingresos";
import { ingresosDelPeriodo } from "@/lib/ingresos-datos";
import { contextoDeIngresos } from "@/lib/ingresos-sesion";
import { formatearPatente } from "@/lib/vehiculos";

// Descarga los ingresos del período en CSV para Excel, con los mismos filtros de la pantalla.
export async function GET(request: NextRequest) {
  const contexto = await contextoDeIngresos();
  // Con el módulo desactivado no se puede descargar, igual que las pantallas (PB-21).
  if (!contexto) notFound();

  const parametros = request.nextUrl.searchParams;
  const { periodo } = leerPeriodo(
    { desde: parametros.get("desde") || undefined, hasta: parametros.get("hasta") || undefined },
    contexto.hoy,
  );
  const vehiculoId = parametros.get("vehiculo") || undefined;
  const { ingresos, total } = await ingresosDelPeriodo(contexto, { ...periodo, vehiculoId });

  return respuestaCsv(`ingresos-${periodo.desde}-al-${periodo.hasta}.csv`, [
    ["Fecha", "Monto", "Vehículo", "N° interno", "Descripción", "Estado"],
    ...ingresos.map((ingreso) => [
      formatearFecha(ingreso.fecha),
      ingreso.monto,
      ingreso.vehiculo ? formatearPatente(ingreso.vehiculo.patente) : null,
      ingreso.vehiculo?.numeroInterno,
      ingreso.descripcion,
      ingreso.anulado ? "Anulado (no suma)" : "Vigente",
    ]),
    [],
    [`Total del ${formatearFecha(periodo.desde)} al ${formatearFecha(periodo.hasta)}`, total],
  ]);
}
