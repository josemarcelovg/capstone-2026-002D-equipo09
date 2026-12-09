-- Historial de mantenciones por vehículo (JOA-58). Generada con `prisma migrate dev --create-only`; los CHECK y el RLS van a mano.

-- CreateEnum
CREATE TYPE "tipo_mantencion" AS ENUM ('preventiva', 'correctiva');

-- CreateTable
CREATE TABLE "mantencion" (
    "id" UUID NOT NULL,
    "empresa_id" UUID NOT NULL,
    "vehiculo_id" UUID NOT NULL,
    "fecha" DATE NOT NULL,
    "tipo" "tipo_mantencion" NOT NULL,
    "descripcion" VARCHAR(300) NOT NULL,
    "kilometraje" INTEGER,
    "costo" INTEGER,
    "taller" VARCHAR(100),
    "proxima_fecha" DATE,
    "proximo_kilometraje" INTEGER,
    "anulada" BOOLEAN NOT NULL DEFAULT false,
    "created_at" TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ NOT NULL,

    CONSTRAINT "mantencion_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "mantencion_empresa_id_proxima_fecha_idx" ON "mantencion"("empresa_id", "proxima_fecha");

-- CreateIndex
CREATE INDEX "mantencion_vehiculo_id_fecha_idx" ON "mantencion"("vehiculo_id", "fecha");

-- AddForeignKey
ALTER TABLE "mantencion" ADD CONSTRAINT "mantencion_empresa_id_fkey" FOREIGN KEY ("empresa_id") REFERENCES "empresa"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "mantencion" ADD CONSTRAINT "mantencion_vehiculo_id_empresa_id_fkey" FOREIGN KEY ("vehiculo_id", "empresa_id") REFERENCES "vehiculo"("id", "empresa_id") ON DELETE RESTRICT ON UPDATE RESTRICT;


-- Reglas de JOA-58, sección 2 (agregadas a mano: Prisma no maneja restricciones CHECK).
-- Kilómetros y costo, si se anotan, son enteros mayores o iguales que cero.
ALTER TABLE "mantencion" ADD CONSTRAINT "mantencion_kilometraje_check" CHECK ("kilometraje" IS NULL OR "kilometraje" >= 0);
ALTER TABLE "mantencion" ADD CONSTRAINT "mantencion_costo_check" CHECK ("costo" IS NULL OR "costo" >= 0);
ALTER TABLE "mantencion" ADD CONSTRAINT "mantencion_proximo_kilometraje_check" CHECK ("proximo_kilometraje" IS NULL OR "proximo_kilometraje" >= 0);
ALTER TABLE "mantencion" ADD CONSTRAINT "mantencion_proxima_fecha_check" CHECK ("proxima_fecha" IS NULL OR "proxima_fecha" > "fecha");

-- Seguridad en Supabase (agregado a mano), igual que en las migraciones anteriores:
-- con RLS activo y sin políticas, la Data API de Supabase no puede leer ni
-- modificar esta tabla con la clave anónima. Prisma, como dueño, no queda sujeto a RLS.
ALTER TABLE "mantencion" ENABLE ROW LEVEL SECURITY;
