import { respuestaCsv } from "@/lib/csv";
import { COLUMNAS } from "@/lib/importar-vehiculos";

// Plantilla vacía para la carga masiva: solo los títulos de las columnas.
export function GET() {
  return respuestaCsv("plantilla-vehiculos.csv", [[...COLUMNAS]]);
}
