import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { CierrePorInactividad } from "./cierre-por-inactividad";
import "./globals.css";
import { MenuSesion, usuarioDelMenu } from "./menu-sesion";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: { default: "MicroLogist", template: "%s · MicroLogist" },
  description:
    "Gestión de vehículos, conductores, turnos y documentos para empresas de transporte de pasajeros.",
};

// Con sesión, la información va sobre un panel crema y los costados quedan en blanco.
// En el celular el crema ocupa todo el ancho. Sin sesión (el login) la página queda igual.
// Al imprimir (planilla de turnos) se quitan los fondos, bordes y márgenes.
const AREA_CON_MENU = "flex flex-col bg-orange-50 md:bg-white print:bg-white";
const PANEL =
  "mx-auto w-full flex-1 md:max-w-[66rem] md:rounded-3xl md:border md:border-orange-200 md:bg-orange-50 md:p-5 lg:p-7 print:max-w-none print:border-0 print:bg-white print:p-0";

export default async function RootLayout({ children }: LayoutProps<"/">) {
  const usuario = await usuarioDelMenu();
  const conMenu = usuario !== null;
  return (
    <html
      lang="es"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        {/* Franja naranja de arriba */}
        <div aria-hidden="true" className="h-1.5 shrink-0 bg-orange-600 print:hidden" />
        <div className="flex flex-1 flex-col md:flex-row">
          <MenuSesion />
          <main
            className={`w-full min-w-0 flex-1 px-4 py-6 md:px-8 md:py-8 print:p-0 ${conMenu ? AREA_CON_MENU : ""}`}
          >
            <div className={conMenu ? PANEL : "mx-auto w-full max-w-5xl"}>{children}</div>
          </main>
          {/* Con Supabase, la sesión se cierra después de 40 minutos sin usar la aplicación. */}
          {usuario?.modo === "supabase" && <CierrePorInactividad />}
        </div>
      </body>
    </html>
  );
}
