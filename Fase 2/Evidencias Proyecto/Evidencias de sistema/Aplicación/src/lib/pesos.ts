// Montos en pesos chilenos (los usa el historial de mantenciones).

// Hasta 999.999.999 pesos: cabe en la columna integer.
export const MONTO_MAXIMO = 999_999_999;

// Pesos chilenos con separador de miles: $1.234.567.
const formateadorPesos = new Intl.NumberFormat("es-CL", { maximumFractionDigits: 0 });

export function formatearPesos(monto: number) {
  return `$${formateadorPesos.format(monto)}`;
}

// Lee el monto como lo escribe el usuario: 15000, 15.000 o $15.000. Devuelve null si no es un
// entero (por ejemplo, 15000,5 o 15.0000).
export function leerMonto(valor: string) {
  const texto = valor.trim().replace(/^\$\s*/, "");
  if (/^\d+$/.test(texto)) return Number(texto);
  if (/^\d{1,3}(\.\d{3})+$/.test(texto)) return Number(texto.replaceAll(".", ""));
  return null;
}
