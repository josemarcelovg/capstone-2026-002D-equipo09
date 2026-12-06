import Link from "next/link";
import { contextoDeIngresos } from "@/lib/ingresos-sesion";
import { CLASE_ENLACE_VOLVER, TarjetaNoEncontrado } from "../tarjeta-no-encontrado";

// "No encontrado" dentro de ingresos. Con el módulo activo (por ejemplo, un ingreso que no existe)
// vuelve a los ingresos. Con el módulo desactivado vuelve al inicio, porque los ingresos tampoco
// se pueden abrir y el enlace llevaría a otra página "No encontrado".
export default async function IngresosNoEncontrado() {
  const moduloActivo = Boolean(await contextoDeIngresos());
  return (
    <TarjetaNoEncontrado>
      <Link href={moduloActivo ? "/ingresos" : "/"} className={CLASE_ENLACE_VOLVER}>
        {moduloActivo ? "Volver a los ingresos" : "Volver al inicio"}
      </Link>
    </TarjetaNoEncontrado>
  );
}
