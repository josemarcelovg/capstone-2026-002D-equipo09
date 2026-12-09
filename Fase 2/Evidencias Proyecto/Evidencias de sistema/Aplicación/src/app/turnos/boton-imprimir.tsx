"use client";

import { BOTON_PRINCIPAL } from "../estilos";
import { IconoImprimir } from "../iconos";

// Abre el diálogo de impresión del navegador (también sirve para guardar en PDF).
export function BotonImprimir() {
  return (
    <button type="button" onClick={() => window.print()} className={BOTON_PRINCIPAL}>
      <IconoImprimir className="size-4" />
      Imprimir
    </button>
  );
}
