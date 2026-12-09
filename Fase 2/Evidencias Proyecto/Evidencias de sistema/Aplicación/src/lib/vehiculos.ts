import { z } from "zod";

// Reglas del vehículo: tipos, estados, formato de la patente y validación del formulario.

export const TIPOS = ["bus", "minibus", "van", "furgon", "automovil", "otro"] as const;
export const ESTADOS = ["activo", "en_mantencion", "inactivo"] as const;

export type Tipo = (typeof TIPOS)[number];
export type Estado = (typeof ESTADOS)[number];

export const ETIQUETA_TIPO: Record<Tipo, string> = {
  bus: "Bus",
  minibus: "Minibús",
  van: "Van",
  furgon: "Furgón",
  automovil: "Automóvil",
  otro: "Otro",
};

export const ETIQUETA_ESTADO: Record<Estado, string> = {
  activo: "Activo",
  en_mantencion: "En mantención",
  inactivo: "Inactivo",
};

const ANIO_MINIMO = 1980;
const PATENTE = /^([A-Z]{4}\d{2}|[A-Z]{2}\d{4})$/;
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

// Qué significa cada estado, para que se entienda sin preguntar (prueba con usuarios, SIM-16).
export const DESCRIPCION_ESTADO: Record<Estado, string> = {
  activo: "En operación: se puede asignar a turnos.",
  en_mantencion: "En el taller o en panne: no se puede asignar a turnos hasta que vuelva a estar activo.",
  inactivo: "Ya no opera (vendido o dado de baja): no se asigna ni recibe avisos, pero se guarda su historial.",
};

export const MENSAJE_CONDUCTOR_NO_VALIDO = "Selecciona un conductor activo de la lista.";

// Deja la patente en un solo formato (BBCD12) para validarla y guardarla.
export function normalizarPatente(valor: string) {
  return valor.toUpperCase().replace(/[\s.-]/g, "");
}

// Para mostrar la patente con guion: BBCD-12.
export function formatearPatente(patente: string) {
  return patente.replace(/^([A-Z]{4}|[A-Z]{2})(\d+)$/, "$1-$2");
}

const texto = (min: number, max: number, mensaje: string) =>
  z.string({ error: mensaje }).trim().min(min, mensaje).max(max, mensaje);

const textoOpcional = (max: number, mensaje: string) =>
  z
    .string({ error: mensaje })
    .trim()
    .max(max, mensaje)
    .nullish()
    .transform((valor) => valor || null);

const entero = (min: number, max: number, mensaje: string) =>
  z.coerce.number({ error: mensaje }).int(mensaje).min(min, mensaje).max(max, mensaje);

export function esquemaVehiculo(anioActual = new Date().getFullYear()) {
  const anioMaximo = anioActual + 1;
  const patenteVacia = "Ingresa la patente del vehículo.";

  return z.object({
    patente: z
      .string({ error: patenteVacia })
      .transform(normalizarPatente)
      .pipe(
        z
          .string()
          .min(1, patenteVacia)
          .regex(PATENTE, "La patente debe tener 4 letras y 2 números (BBCD12) o 2 letras y 4 números (AB1234)."),
      ),
    tipo: z.enum(TIPOS, { error: "Selecciona el tipo de vehículo." }),
    marca: texto(2, 50, "Ingresa la marca (entre 2 y 50 caracteres)."),
    modelo: texto(1, 50, "Ingresa el modelo (máximo 50 caracteres)."),
    anio: entero(
      ANIO_MINIMO,
      anioMaximo,
      `El año debe estar entre ${ANIO_MINIMO} y ${anioMaximo}.`,
    ),
    capacidadPasajeros: entero(1, 100, "La capacidad debe ser un número entre 1 y 100."),
    numeroInterno: textoOpcional(20, "El número interno puede tener hasta 20 caracteres."),
    color: textoOpcional(30, "El color puede tener hasta 30 caracteres."),
    estado: z.enum(ESTADOS, { error: "Selecciona un estado válido." }).default("activo"),
    observaciones: textoOpcional(500, "Las observaciones pueden tener hasta 500 caracteres."),
    // Vacío significa sin conductor asignado.
    conductorId: z
      .string({ error: MENSAJE_CONDUCTOR_NO_VALIDO })
      .trim()
      .nullish()
      .transform((valor) => valor || null)
      .pipe(z.string().regex(UUID, MENSAJE_CONDUCTOR_NO_VALIDO).nullable()),
  });
}

export type DatosVehiculo = z.infer<ReturnType<typeof esquemaVehiculo>>;
export type Vehiculo = DatosVehiculo & { id: string };
export type ErroresVehiculo = Partial<Record<keyof DatosVehiculo | "general", string>>;

// Valida el formulario y devuelve un mensaje de error por campo.
export function validarVehiculo(
  datos: unknown,
  anioActual?: number,
): { ok: true; datos: DatosVehiculo } | { ok: false; errores: ErroresVehiculo } {
  const resultado = esquemaVehiculo(anioActual).safeParse(datos);
  if (resultado.success) return { ok: true, datos: resultado.data };

  const errores: ErroresVehiculo = {};
  for (const problema of resultado.error.issues) {
    const campo = problema.path[0] as keyof DatosVehiculo;
    errores[campo] ??= problema.message;
  }
  return { ok: false, errores };
}
