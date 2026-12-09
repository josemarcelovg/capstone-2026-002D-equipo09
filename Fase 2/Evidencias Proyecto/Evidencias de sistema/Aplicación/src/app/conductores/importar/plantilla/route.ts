import { respuestaCsv } from "@/lib/csv";
import { COLUMNAS_CONDUCTORES } from "@/lib/importar-conductores";

// Plantilla vacía para la carga masiva de conductores: solo los títulos de las columnas.
export function GET() {
  return respuestaCsv("plantilla-conductores.csv", [[...COLUMNAS_CONDUCTORES]]);
}
