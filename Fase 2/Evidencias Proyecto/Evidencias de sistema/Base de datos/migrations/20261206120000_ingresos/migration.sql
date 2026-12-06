-- Módulo opcional de ingresos (JOA-56, PB-21 a PB-23). Generada con `prisma migrate diff`; el CHECK y el RLS van a mano.

-- AlterTable
ALTER TABLE "empresa" ADD COLUMN     "modulo_ingresos" BOOLEAN NOT NULL DEFAULT false;

-- CreateTable
CREATE TABLE "ingreso" (
    "id" UUID NOT NULL,
    "empresa_id" UUID NOT NULL,
    "fecha" DATE NOT NULL,
    "monto" INTEGER NOT NULL,
    "vehiculo_id" UUID,
    "descripcion" VARCHAR(200),
    "anulado" BOOLEAN NOT NULL DEFAULT false,
    "created_at" TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ NOT NULL,

    CONSTRAINT "ingreso_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "ingreso_empresa_id_fecha_idx" ON "ingreso"("empresa_id", "fecha");

-- CreateIndex
CREATE INDEX "ingreso_vehiculo_id_idx" ON "ingreso"("vehiculo_id");

-- AddForeignKey
ALTER TABLE "ingreso" ADD CONSTRAINT "ingreso_empresa_id_fkey" FOREIGN KEY ("empresa_id") REFERENCES "empresa"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ingreso" ADD CONSTRAINT "ingreso_vehiculo_id_empresa_id_fkey" FOREIGN KEY ("vehiculo_id", "empresa_id") REFERENCES "vehiculo"("id", "empresa_id") ON DELETE RESTRICT ON UPDATE RESTRICT;


-- Regla de JOA-56, sección 3 (agregada a mano: Prisma no maneja restricciones CHECK).
-- El monto es en pesos, sin decimales, y mayor que cero.
ALTER TABLE "ingreso" ADD CONSTRAINT "ingreso_monto_check" CHECK ("monto" > 0);

-- Seguridad en Supabase (agregado a mano), igual que en las migraciones anteriores:
-- con RLS activo y sin políticas, la Data API de Supabase no puede leer ni
-- modificar esta tabla con la clave anónima. Prisma, como dueño, no queda sujeto a RLS.
ALTER TABLE "ingreso" ENABLE ROW LEVEL SECURITY;
