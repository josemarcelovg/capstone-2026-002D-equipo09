"use client";

import { useEffect } from "react";
import { LIMITE_SIN_USO_MS, RUTA_ACTIVIDAD, URL_LOGIN_POR_INACTIVIDAD } from "@/lib/inactividad";

// Mientras la persona usa la página se avisa al servidor como máximo una vez por minuto, para
// que su cuenta de 40 minutos parta de nuevo. Si pasan 40 minutos sin usarla, la pantalla se
// cierra sola y va al inicio de sesión, aunque nadie toque nada.
const AVISO_CADA_MS = 60 * 1000;
const REVISAR_CADA_MS = 30 * 1000;
// Unos segundos después del límite, para que el servidor también la dé por vencida.
const CIERRE_MS = LIMITE_SIN_USO_MS + 30 * 1000;
const USOS = ["pointerdown", "pointermove", "keydown", "wheel", "touchstart", "scroll"] as const;

export function CierrePorInactividad() {
  useEffect(() => {
    let ultimoUso = Date.now();
    let ultimoAviso = Date.now();
    let cerrando = false;

    function cerrar() {
      if (cerrando) return;
      cerrando = true;
      window.location.assign(URL_LOGIN_POR_INACTIVIDAD);
    }

    function revisar() {
      if (Date.now() - ultimoUso >= CIERRE_MS) cerrar();
    }

    function usar() {
      const ahora = Date.now();
      // Por ejemplo, el computador estuvo suspendido más de 40 minutos.
      if (ahora - ultimoUso >= CIERRE_MS) return cerrar();
      ultimoUso = ahora;
      if (ahora - ultimoAviso < AVISO_CADA_MS) return;
      ultimoAviso = ahora;
      fetch(RUTA_ACTIVIDAD, { method: "POST", cache: "no-store" })
        .then((respuesta) => {
          if (respuesta.status === 401) cerrar();
        })
        // Sin conexión: se vuelve a avisar con el próximo uso.
        .catch(() => {});
    }

    const opciones = { capture: true, passive: true };
    for (const evento of USOS) window.addEventListener(evento, usar, opciones);
    document.addEventListener("visibilitychange", revisar);
    const intervalo = window.setInterval(revisar, REVISAR_CADA_MS);
    return () => {
      for (const evento of USOS) window.removeEventListener(evento, usar, opciones);
      document.removeEventListener("visibilitychange", revisar);
      window.clearInterval(intervalo);
    };
  }, []);

  return null;
}
