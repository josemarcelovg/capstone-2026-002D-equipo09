import type { Metadata } from "next";
import Image from "next/image";
import { redirect } from "next/navigation";
import { connection } from "next/server";
import { accesoDelEntorno } from "@/lib/acceso";
import { CORREO_SOPORTE } from "@/lib/contacto";
import { MINUTOS_SIN_USO, MOTIVO_INACTIVIDAD } from "@/lib/inactividad";
import { usuarioDeLaSesion } from "@/lib/sesion";
import { IconoEscudo } from "../iconos";
import { Logo } from "../logo";
import fotoFlota from "./foto-flota.jpg";
import { FormularioLogin } from "./formulario-login";

export const metadata: Metadata = { title: "Iniciar sesión" };

export default async function PaginaLogin({ searchParams }: PageProps<"/login">) {
  await connection();
  // En desarrollo sin Supabase no hay login.
  if (accesoDelEntorno().modo === "desarrollo") redirect("/");
  if (await usuarioDeLaSesion()) redirect("/");

  return (
    <div className="grid overflow-hidden rounded-3xl border border-stone-200 bg-white shadow-xl md:min-h-[620px] md:grid-cols-2">
      {/* Foto de la flota con la marca */}
      <section className="relative flex min-h-48 flex-col justify-between overflow-hidden bg-stone-900 p-6 text-white md:p-10">
        <Image
          src={fotoFlota}
          alt=""
          fill
          priority
          placeholder="blur"
          sizes="(min-width: 768px) 50vw, 100vw"
          className="object-cover object-[62%_center]"
        />
        {/* Capas de color para que el texto se lea sobre la foto */}
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-b from-stone-950/90 from-15% via-stone-950/55 via-55% to-stone-950/95" />
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-tr from-orange-700/45 via-transparent to-transparent" />
        <div aria-hidden="true" className="absolute inset-y-0 left-0 w-1.5 bg-orange-600" />

        <div className="relative">
          <Logo claro grande />
          <p className="mt-8 text-xs font-semibold uppercase tracking-[0.2em] text-orange-300 md:mt-14 md:text-sm">
            Gestión de flotas de transporte
          </p>
          <p className="mt-3 text-3xl font-bold leading-tight tracking-tight md:text-[2.75rem]">
            Tu flota,
            <br />
            siempre en orden.
          </p>
          <p className="mt-5 hidden max-w-md text-base leading-relaxed text-stone-200 md:block">
            Centraliza tus vehículos, organiza a tus conductores y mantén sus documentos al día.
          </p>
        </div>
      </section>

      {/* Formulario */}
      <section className="flex flex-col justify-center px-6 py-10 sm:px-12">
        <div className="mx-auto w-full max-w-sm">
          <h1 className="text-3xl font-bold tracking-tight text-stone-900">Iniciar sesión</h1>
          <p className="mt-1 text-sm text-stone-600">
            Ingresa con el correo y la contraseña de tu empresa.
          </p>
          {(await searchParams).motivo === MOTIVO_INACTIVIDAD && (
            <p role="status" className="mt-6 rounded-lg border border-amber-200 bg-amber-50 px-4 py-2.5 text-sm font-medium text-amber-900">
              Tu sesión se cerró porque pasaron {MINUTOS_SIN_USO} minutos sin usar la aplicación.
              Inicia sesión de nuevo.
            </p>
          )}

          <FormularioLogin />

          <div className="mt-8 flex items-center gap-3 text-xs font-medium uppercase tracking-wider text-stone-500">
            <span aria-hidden="true" className="h-px flex-1 bg-stone-200" />
            <span className="inline-flex items-center gap-1.5">
              <IconoEscudo className="size-4" />
              Acceso seguro
            </span>
            <span aria-hidden="true" className="h-px flex-1 bg-stone-200" />
          </div>
          <p className="mt-4 text-center text-sm text-stone-600">¿Necesitas una cuenta?</p>
          <p className="text-center text-sm text-stone-700">
            Escríbenos a{" "}
            <a href={`mailto:${CORREO_SOPORTE}`} className="font-semibold text-orange-800 underline">{CORREO_SOPORTE}</a>{" "}
            y creamos la de tu empresa.
          </p>
          <p className="mt-8 text-center text-xs text-stone-500">© 2026 MicroLogist</p>
        </div>
      </section>
    </div>
  );
}
