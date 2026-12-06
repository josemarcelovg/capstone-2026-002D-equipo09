import type { Metadata } from "next";
import { EnlaceVolver } from "./enlace-volver";
import { CLASE_ENLACE_VOLVER, TarjetaNoEncontrado } from "./tarjeta-no-encontrado";

// Título de la pestaña en las páginas que no existen.
export const metadata: Metadata = { title: "No encontrado" };

export default function NoEncontrado() {
  return (
    <TarjetaNoEncontrado>
      <EnlaceVolver className={CLASE_ENLACE_VOLVER} />
    </TarjetaNoEncontrado>
  );
}
