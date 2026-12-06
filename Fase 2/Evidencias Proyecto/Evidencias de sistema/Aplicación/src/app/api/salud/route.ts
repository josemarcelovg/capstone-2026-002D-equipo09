import { prisma } from "@/lib/prisma";
import { respuestaDeSalud, revisarSalud } from "@/lib/salud";

// La llama el monitor de disponibilidad, sin sesión. Busca un id que no existe en cada tabla:
// así lee todas sus columnas, usa la llave primaria y no devuelve ningún dato.
const ID_QUE_NO_EXISTE = "00000000-0000-0000-0000-000000000000";
const donde = { where: { id: ID_QUE_NO_EXISTE } };

export async function GET() {
  const salud = await revisarSalud([
    () => prisma.empresa.findUnique(donde),
    () => prisma.usuario.findUnique(donde),
    () => prisma.vehiculo.findUnique(donde),
    () => prisma.conductor.findUnique(donde),
    () => prisma.documento.findUnique(donde),
    () => prisma.avisoEnviado.findUnique(donde),
    () => prisma.turno.findUnique(donde),
    () => prisma.ingreso.findUnique(donde),
  ]);
  return respuestaDeSalud(salud);
}
