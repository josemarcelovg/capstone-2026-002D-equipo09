import Link from "next/link";
import { unstable_rethrow } from "next/navigation";
import { usuarioDeLaSesion, type UsuarioDeLaSesion } from "@/lib/sesion";
import { EnlaceMenu } from "./enlace-menu";
import { BOTON_SECUNDARIO } from "./estilos";
import {
  IconoBus,
  IconoConductor,
  IconoDocumento,
  IconoEmpresa,
  IconoIngreso,
  IconoInicio,
  IconoMenu,
  IconoSalir,
  IconoTurno,
} from "./iconos";
import { cerrarSesion } from "./login/acciones";
import { Logo } from "./logo";

// Quién está conectado, para el menú y para el panel del contenido. Sin sesión da null.
export async function usuarioDelMenu(): Promise<UsuarioDeLaSesion | null> {
  try {
    return await usuarioDeLaSesion();
  } catch (error) {
    // Si falla la base de datos, la página muestra su propio error.
    unstable_rethrow(error);
    return null;
  }
}

// Menú principal: lateral en computador y desplegable en celular. Sin sesión no se muestra.
export async function MenuSesion() {
  const usuario = await usuarioDelMenu();
  if (!usuario) return null;

  return (
    <>
      {/* Celular */}
      <header className="relative flex items-center justify-between border-b border-stone-200 bg-white px-4 py-3 md:hidden print:hidden">
        <Marca />
        <details className="group">
          <summary className={`${BOTON_SECUNDARIO} cursor-pointer list-none px-3 py-1.5`}>
            <IconoMenu className="size-4" />
            Menú
          </summary>
          <div className="absolute inset-x-0 top-full z-20 border-b border-stone-200 bg-white px-4 pb-4 pt-2 shadow-lg">
            <Navegacion moduloIngresos={usuario.moduloIngresos} />
            <PieDelMenu usuario={usuario} />
          </div>
        </details>
      </header>

      {/* Computador */}
      <aside className="sticky top-0 hidden h-screen w-64 shrink-0 flex-col border-r border-stone-200 bg-white px-4 py-6 md:flex print:hidden">
        <Marca />
        <div className="mt-8 flex-1">
          <Navegacion moduloIngresos={usuario.moduloIngresos} />
        </div>
        <PieDelMenu usuario={usuario} />
      </aside>
    </>
  );
}

function Marca() {
  return (
    <Link href="/" className="rounded-lg px-1">
      <Logo />
    </Link>
  );
}

// Ingresos solo aparece si la empresa activó el módulo (PB-21).
function Navegacion({ moduloIngresos }: { moduloIngresos: boolean }) {
  return (
    <nav aria-label="Principal">
      <ul className="grid gap-1">
        <li>
          <EnlaceMenu href="/">
            <IconoInicio />
            Inicio
          </EnlaceMenu>
        </li>
      </ul>
      <p className="px-3 pb-1 pt-5 text-xs font-medium text-stone-500">
        Flota
      </p>
      <ul className="grid gap-1">
        <li>
          <EnlaceMenu href="/vehiculos">
            <IconoBus />
            Vehículos
          </EnlaceMenu>
        </li>
        <li>
          <EnlaceMenu href="/conductores">
            <IconoConductor />
            Conductores
          </EnlaceMenu>
        </li>
        <li>
          <EnlaceMenu href="/turnos">
            <IconoTurno />
            Turnos
          </EnlaceMenu>
        </li>
        <li>
          <EnlaceMenu href="/documentos">
            <IconoDocumento />
            Documentos
          </EnlaceMenu>
        </li>
        {moduloIngresos && (
          <li>
            <EnlaceMenu href="/ingresos">
              <IconoIngreso />
              Ingresos
            </EnlaceMenu>
          </li>
        )}
      </ul>
      <p className="px-3 pb-1 pt-5 text-xs font-medium text-stone-500">
        Cuenta
      </p>
      <ul className="grid gap-1">
        <li>
          <EnlaceMenu href="/empresa">
            <IconoEmpresa />
            Mi empresa
          </EnlaceMenu>
        </li>
      </ul>
    </nav>
  );
}

// Quién inició sesión y su empresa. En modo desarrollo no hay usuario: se muestra solo la empresa.
function PieDelMenu({ usuario }: { usuario: UsuarioDeLaSesion }) {
  const conSesion = usuario.modo === "supabase";
  const nombre = conSesion ? usuario.nombre : usuario.empresaNombre;
  return (
    <div className="mt-6 border-t border-stone-200 pt-4">
      <div className="flex items-center gap-3">
        <span
          aria-hidden="true"
          className="flex size-9 shrink-0 items-center justify-center rounded-full bg-orange-700 text-sm font-semibold text-white"
        >
          {nombre.trim().charAt(0).toUpperCase()}
        </span>
        <div className="min-w-0">
          <p className="truncate text-sm font-semibold text-stone-900" title={nombre}>
            {nombre}
          </p>
          {conSesion && (
            <p className="truncate text-xs text-stone-600" title={usuario.empresaNombre}>
              {usuario.empresaNombre}
            </p>
          )}
        </div>
      </div>
      {conSesion ? (
        <form action={cerrarSesion} className="mt-3">
          <button type="submit" className={`${BOTON_SECUNDARIO} w-full py-2`}>
            <IconoSalir className="size-4" />
            Cerrar sesión
          </button>
        </form>
      ) : (
        <span className="mt-2 inline-block rounded-lg bg-amber-100 px-2 py-0.5 text-xs font-medium text-amber-900">
          Modo desarrollo
        </span>
      )}
    </div>
  );
}
