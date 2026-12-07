# Base de datos de MicroLogist

PostgreSQL, administrada con Prisma. En desarrollo se usa Supabase o la base local de Docker.

| Archivo | Qué es |
|---|---|
| `migrations/` | Scripts SQL que crean y modifican las tablas, en orden. Cada carpeta tiene su `migration.sql`. |
| `perfiles-prueba.sql` | Une las cuentas de prueba de Supabase Auth con su empresa ficticia. Se ejecuta en el SQL Editor de Supabase ([SIM-02](<../../Evidencias de documentación/SIM-02_Inicio_de_Sesion.md>), sección 5). |
| `prueba-100-vehiculos.sql` | Carga 100 vehículos ficticios en la Empresa A (patentes RZ0001 a RZ0100: 80 activos, 10 en mantención y 10 inactivos) para medir la pantalla de vehículos en la prueba CP-REN-03 ([SIM-04](<../../Evidencias de documentación/SIM-04_Plan_de_Pruebas.md>), sección 6.5). Se ejecuta en el SQL Editor de Supabase. |
| `prueba-100-vehiculos-borrar.sql` | Borra esos 100 vehículos al terminar la medición, junto con los documentos o turnos que se les hayan agregado durante la prueba. Solo toca las patentes RZ de la Empresa A que cargó el script anterior. |
| `respaldo.ps1` y `respaldo.mjs` | Respaldo de la base de producción (RNF-DIS-03): se ejecuta a mano antes de aplicar cada migración en producción, una vez por semana y antes de la defensa. Pide la `DIRECT_URL` de producción sin mostrarla, lee los datos sin modificarlos, los guarda en `Documentos\Respaldos MicroLogist` (nunca en el repositorio) y comprueba el archivo restaurándolo en una base de prueba local que se borra al terminar. Se ejecuta desde la raíz del repositorio con `powershell -ExecutionPolicy Bypass -File "Fase 2\Evidencias Proyecto\Evidencias de sistema\Base de datos\respaldo.ps1"`. |

**El modelo de Prisma** (`schema.prisma`: tablas, columnas, relaciones y restricciones, por ejemplo, patente única por empresa) **está en `Aplicación/prisma/`**, junto al seed. Se movió ahí el 04-11-2026 para que Vercel pueda generar el cliente de Prisma sin archivos de fuera de la carpeta `Aplicación` ([SIM-10](<../../Evidencias de documentación/SIM-10_Despliegue_Vercel.md>)). Las migraciones siguen en esta carpeta.

- **Diagrama entidad-relación y diccionario de datos:** [JOS-04 Modelo de datos](<../../Evidencias de documentación/JOS-04_Modelo_de_Datos.md>).
- **Configuración y datos de prueba:** [JOS-02 Configuración de la base de datos](<../../Evidencias de documentación/JOS-02_Configuracion_Base_de_Datos.md>).

## Cómo se usa

Los comandos se ejecutan desde la carpeta `Aplicación`, que tiene la configuración de Prisma (`prisma.config.ts`): el esquema en `Aplicación/prisma/schema.prisma` y las migraciones en `migrations/` de esta carpeta.

| Comando | Qué hace |
|---|---|
| `npm run db:deploy` | Aplica las migraciones de `migrations/`. |
| `npm run db:seed` | Carga las dos empresas ficticias con sus vehículos, conductores y turnos (`Aplicación/prisma/seed.ts`). |
| `npm run db:comprobar` | Comprueba la conexión y la separación entre empresas (`Aplicación/prisma/comprobar.ts`). |
| `npm run db:migrate` | Crea una migración nueva en `migrations/` después de cambiar `Aplicación/prisma/schema.prisma` (solo en desarrollo). |

El esquema y los datos de prueba quedan en `Aplicación/prisma/`: `prisma generate` necesita el esquema al instalar la aplicación, y el seed usa el cliente de Prisma y las dependencias de la aplicación.

Con Docker no hace falta ejecutar nada: al levantar el sistema se aplican las migraciones y se cargan los datos de prueba solos (ver el [README](<../../../../README.md>)).
