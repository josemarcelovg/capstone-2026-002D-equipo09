"use client";

import type { ComponentProps } from "react";

// Campo para escribir una patente: lo que se escribe queda en mayúsculas al tiro.
// La regla no cambia: antes de validar, guardar o buscar, el servidor igual la deja en
// mayúsculas y sin guion, puntos ni espacios (normalizarPatente).
export function CampoPatente(props: Omit<ComponentProps<"input">, "onInput" | "onCompositionEnd">) {
  return (
    <input
      autoCapitalize="characters"
      autoComplete="off"
      spellCheck={false}
      {...props}
      onInput={(evento) => {
        // Mientras el teclado del celular arma una palabra se espera a que termine.
        if (!(evento.nativeEvent as InputEvent).isComposing) aMayusculas(evento.currentTarget);
      }}
      onCompositionEnd={(evento) => aMayusculas(evento.currentTarget)}
    />
  );
}

// Pasa el texto a mayúsculas sin mover el cursor, por si se corrige una letra al medio.
function aMayusculas(campo: HTMLInputElement) {
  const mayusculas = campo.value.toUpperCase();
  if (mayusculas === campo.value) return;
  const { selectionStart, selectionEnd } = campo;
  campo.value = mayusculas;
  campo.setSelectionRange(selectionStart, selectionEnd);
}
