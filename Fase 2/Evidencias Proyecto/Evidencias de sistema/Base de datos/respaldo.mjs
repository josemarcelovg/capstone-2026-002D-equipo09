// Respaldo de la base de datos (RNF-DIS-03, CP-REN-06).
// Copia los datos de la app desde la base de ORIGEN (solo lectura) a un archivo JSON, los restaura
// en una base de DESTINO vacía con las mismas migraciones y compara las dos tabla por tabla.
// Las direcciones llegan por las variables ORIGEN_URL y DESTINO_URL; no se guardan en ningún archivo.
// Normalmente no se ejecuta directo: lo llama respaldo.ps1, que prepara la base de destino.
import { createRequire } from "node:module";
import { createHash } from "node:crypto";
import { writeFileSync } from "node:fs";

// Usa el cliente de PostgreSQL que ya instaló la aplicación.
const require = createRequire(new URL("../Aplicación/package.json", import.meta.url));
const pg = require("pg");
// Las fechas sin hora se guardan como texto, para que no se corran de día por la zona horaria.
pg.types.setTypeParser(1082, (valor) => valor);

// En orden, para respetar las claves foráneas al restaurar. Los catálogos (tipos, estados,
// jornadas y roles) no van: los crean las migraciones.
const TABLAS = ["empresa", "usuario", "conductor", "vehiculo", "documento", "aviso_enviado", "turno", "ingreso"];

const [archivo] = process.argv.slice(2);
if (!archivo || !process.env.ORIGEN_URL || !process.env.DESTINO_URL) {
  console.error("Uso: ORIGEN_URL=... DESTINO_URL=... node respaldo.mjs <archivo.json>");
  process.exit(1);
}
const origen = new pg.Client({ connectionString: process.env.ORIGEN_URL });
const destino = new pg.Client({ connectionString: process.env.DESTINO_URL });

const huella = (filas) =>
  createHash("sha256")
    .update(JSON.stringify(filas.map((f) => JSON.stringify(f)).sort()))
    .digest("hex")
    .slice(0, 12);

await origen.connect();
// Solo lectura: la base de origen no se modifica.
await origen.query("set session characteristics as transaction read only");
const respaldo = { creado: new Date().toISOString(), tablas: {} };
for (const tabla of TABLAS) {
  const { rows } = await origen.query(`select * from public."${tabla}" order by id`);
  respaldo.tablas[tabla] = rows;
}
await origen.end();
writeFileSync(archivo, JSON.stringify(respaldo, null, 1));
console.log(`1/3 Respaldo guardado en ${archivo}`);

await destino.connect();
await destino.query("begin");
for (const tabla of TABLAS) {
  for (const fila of respaldo.tablas[tabla]) {
    const columnas = Object.keys(fila);
    const valores = columnas.map((c) => (fila[c] instanceof Date ? fila[c].toISOString() : fila[c]));
    const lugares = columnas.map((_, i) => `$${i + 1}`).join(", ");
    await destino.query(
      `insert into public."${tabla}" (${columnas.map((c) => `"${c}"`).join(", ")}) values (${lugares})`,
      valores,
    );
  }
}
await destino.query("commit");
console.log("2/3 Respaldo restaurado en la base de prueba");

console.log("3/3 Comparación (registros y huella de los datos):\n");
console.log("Tabla".padEnd(16), "Origen".padEnd(12), "Restaurada".padEnd(12), "Huella igual");
let todoIgual = true;
for (const tabla of TABLAS) {
  const { rows } = await destino.query(`select * from public."${tabla}" order by id`);
  const restauradas = rows.map((f) =>
    Object.fromEntries(Object.entries(f).map(([k, v]) => [k, v instanceof Date ? v.toISOString() : v])),
  );
  const originales = JSON.parse(JSON.stringify(respaldo.tablas[tabla]));
  const igual = originales.length === restauradas.length && huella(originales) === huella(restauradas);
  todoIgual &&= igual;
  console.log(tabla.padEnd(16), String(originales.length).padEnd(12), String(restauradas.length).padEnd(12), igual ? "sí" : "NO");
}
await destino.end();
console.log(todoIgual ? "\nRESULTADO: la base restaurada es igual a la de origen." : "\nRESULTADO: hay diferencias.");
if (!todoIgual) process.exitCode = 1;
