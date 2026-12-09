import Link from "next/link";
import { textoFaltantes, type Faltante } from "@/lib/faltantes-datos";
import { IconoAlerta } from "../iconos";

// Aviso de documentos obligatorios sin registrar, en Inicio y en Documentos (tercera ronda, SIM-16).
export function AvisoFaltantes({ faltantes, className = "" }: { faltantes: Faltante[]; className?: string }) {
  if (faltantes.length === 0) return null;
  return (
    <Link
      href="/documentos/faltantes"
      className={`flex items-start gap-2 rounded-xl border border-amber-300 bg-amber-50 px-4 py-3 text-sm text-amber-900 hover:bg-amber-100 ${className}`}
    >
      <IconoAlerta className="mt-0.5 size-5 shrink-0" />
      <span>
        <span className="font-semibold">{textoFaltantes(faltantes)}.</span> Ver cuáles faltan →
      </span>
    </Link>
  );
}
