"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { MouseEvent, ReactNode } from "react";

// Enlace del menú. Marca la sección actual y cierra el menú en el celular.
export function EnlaceMenu({ href, children }: { href: string; children: ReactNode }) {
  const ruta = usePathname();
  const activo = ruta === href || ruta.startsWith(`${href}/`);

  function cerrarMenu(evento: MouseEvent<HTMLAnchorElement>) {
    evento.currentTarget.closest("details")?.removeAttribute("open");
  }

  return (
    <Link
      href={href}
      onClick={cerrarMenu}
      aria-current={activo ? "page" : undefined}
      className={`flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
        activo
          ? "relative bg-orange-50 font-semibold text-orange-900 before:absolute before:inset-y-1.5 before:-left-4 before:w-1 before:rounded-r before:bg-orange-600 [&_svg]:text-orange-700"
          : "text-stone-700 hover:bg-stone-100 hover:text-stone-900"
      }`}
    >
      {children}
    </Link>
  );
}
