# JOS-06 · Manual técnico de MicroLogist

| | |
|---|---|
| **Tarea** | [JOS-06] Redactar manual técnico |
| **Responsable** | José Vargas (Developer). Aportan Simón Jofré y Joaquín Orellana. |
| **Revisión** | Simón Jofré y Joaquín Orellana |
| **Versión** | 0.4.1 |
| **Fecha** | 16-10-2026 (actualizado el 06-12-2026) |

Este manual explica **cómo está construido MicroLogist y cómo se instala, configura, despliega y mantiene**. Está pensado para quien desarrolla o administra el sistema: el equipo, la profesora o quien continúe el proyecto. No es el manual de usuario: no explica cómo usar las pantallas. Eso está en el [manual de usuario](JOS-35_Manual_de_Usuario.md).

Se actualiza en cada entrega (sección 12). Lo que todavía no está decidido o implementado se marca **[POR CONFIRMAR]** o **Pendiente**.

---

## 1. Resumen del sistema

MicroLogist es una aplicación web para pequeñas y medianas empresas de transporte de pasajeros: centraliza vehículos, conductores, turnos y documentos, avisa por correo antes de que venzan los documentos y tiene un módulo opcional de ingresos.

| Módulo | Estado al 06-12-2026 (historias del [Product Backlog](JOA-08_Product_Backlog.md), sección 2) |
|---|---|
| Inicio y cierre de sesión, y separación de datos entre empresas (PB-01 a PB-03) | Terminado, con Supabase Auth ([SIM-02](SIM-02_Inicio_de_Sesion.md)) |
| Vehículos: registrar, listar, buscar, editar, desactivar y reactivar (PB-04 a PB-07) | Terminado |
| Conductores: registrar, listar, buscar, editar, desactivar y reactivar (PB-08 a PB-10) | Terminado |
| Conductor asignado al vehículo (PB-24) | Terminado ([SIM-12](SIM-12_Pruebas_Documentos_Empresa_y_Conductor.md)) |
| Documentos con vencimiento, en su listado y en la ficha del vehículo y del conductor (PB-11 a PB-13) | Terminado (SIM-12) |
| Datos de contacto de la empresa, "Mi empresa" (PB-14) | Terminado (SIM-12) |
| Avisos por correo con Resend y Vercel Cron (PB-15 y PB-16) | Terminado: probado con un envío real en producción el 15-11-2026 ([SIM-11](SIM-11_Alertas_por_Correo.md), sección 5) |
| Turnos: asignar, ver por día, filtrar, editar y anular (PB-17 a PB-19) | Terminado: reglas ([JOA-14](JOA-14_Reglas_Modulo_Turnos.md)), tabla (JOS-19), validación (JOA-51), acceso a datos (JOS-20) y pantallas (JOA-52). Probado el 03-12-2026 ([SIM-15](SIM-15_Pruebas_Turnos_y_Resumen.md)) |
| Resumen de la flota en la pantalla de inicio (PB-20) | Terminado: reglas ([JOA-50](JOA-50_Reglas_Resumen_Flota.md)) y pantalla (JOS-21). Probado el 03-12-2026 (SIM-15) |
| Ingresos (PB-21 a PB-23) | Terminado como módulo opcional, desactivado por defecto: cada empresa lo activa en Mi empresa (JOA-56). Probado el 06-12-2026 ([JOS-29](JOS-29_Pruebas_Modulo_Ingresos.md)) |

La aplicación está publicada en `https://micrologist-equipo09.vercel.app` (sección 8.1). Los requisitos están en [JOA-01](JOA-01_Reglas_Modulo_Vehiculos.md), [JOA-05](JOA-05_Requisitos_No_Funcionales.md) y el [Product Backlog](JOA-08_Product_Backlog.md).

---

## 2. Arquitectura

**Tipo de arquitectura:** MicroLogist es un **monolito modular en capas**, **cliente-servidor** y **multiempresa con base compartida**, desplegado en **servicios administrados** (*serverless*).

| Característica | Qué significa en MicroLogist | Por qué |
|---|---|---|
| Monolito modular | Una sola aplicación Next.js que se despliega entera, organizada por módulo: vehículos, conductores, documentos, turnos, empresa, avisos y el resumen de la flota (sección 4). | Somos un equipo de tres con plazo fijo: es más simple de construir, probar y publicar que varios servicios separados, y alcanza para un MVP. |
| En capas | Páginas → acciones del servidor → validación (Zod) → acceso a datos (Prisma) → PostgreSQL (sección 2.2). | Cada capa tiene una sola responsabilidad, y las reglas de validación se prueban sin la pantalla ni la base. |
| Cliente-servidor | El navegador pide cada pantalla y el servidor la arma con los datos de la empresa de la sesión. | No hay que instalar nada: se usa desde el navegador, en computador, tablet o celular. |
| Multiempresa con base compartida | Todas las empresas usan las mismas tablas, separadas por `empresa_id`, claves foráneas compuestas y RLS ([JOS-04](JOS-04_Modelo_de_Datos.md)). La empresa siempre sale de la sesión, nunca del formulario. | Un solo sistema sirve a muchas empresas chicas, y una nunca ve los datos de otra, aunque la aplicación tenga un error. |
| Servicios administrados (*serverless*) | Vercel ejecuta la aplicación y el proceso diario de avisos (Vercel Cron); Supabase entrega PostgreSQL y el inicio de sesión; Resend envía los correos; GitHub Actions prueba y publica. | Son gratis para un MVP y no hay servidores propios que instalar ni mantener. |

### 2.1 Componentes

| Componente | Tecnología | Dónde se ejecuta |
|---|---|---|
| Aplicación web (interfaz y servidor) | Next.js con App Router | Vercel (producción) o el computador (desarrollo) |
| Base de datos | PostgreSQL | Supabase (desarrollo y producción) o Docker (local) |
| Inicio de sesión | Supabase Auth, con la sesión en cookies (`@supabase/ssr`) | Supabase ([SIM-02](SIM-02_Inicio_de_Sesion.md)) |
| Envío de avisos | Proceso diario (`GET /api/avisos`) y envío con Resend | Vercel Cron lo llama una vez al día ([SIM-11](SIM-11_Alertas_por_Correo.md)) |
| Pruebas y despliegue | GitHub Actions y la CLI de Vercel | GitHub, en cada PR y en cada push a `main` ([SIM-10](SIM-10_Despliegue_Vercel.md)) |

El diagrama general está en el [README](<../../../README.md#arquitectura>) y el diagrama de componentes en [JOA-06](JOA-06_Diagramas_UML.md), sección 4.

### 2.2 Cómo viaja una solicitud dentro del código

Ejemplo: guardar un vehículo.

```mermaid
flowchart LR
    form["Formulario<br/>vehiculo-form.tsx"] -->|valida con Zod| esquema["Esquema<br/>src/lib/vehiculos.ts"]
    form -->|server action| accion["guardarVehiculo<br/>acciones.ts"]
    accion -->|valida de nuevo| esquema
    accion --> datos["Acceso a datos<br/>src/lib/vehiculos-datos.ts"]
    datos -->|empresa de la sesión| sesion["src/lib/sesion.ts"]
    datos --> prisma["Prisma<br/>src/lib/prisma.ts"]
    prisma -->|SQL| bd[("PostgreSQL")]
```

Reglas de diseño que siguen todas las pantallas:

1. **Validación en dos lugares con el mismo esquema Zod:** en el navegador, para ayudar al usuario, y en el servidor, que es la que protege los datos.
2. **Todo el acceso a la base de datos pasa por `src/lib/*-datos.ts`.** Las páginas y acciones no hacen consultas con Prisma; la única excepción es la búsqueda del perfil al iniciar sesión (`login/acciones.ts`). `turnos-datos.ts` y `resumen-datos.ts` reciben la base como parámetro, igual que el proceso de avisos (`avisos-datos.ts`), para poder probarlos con la base de datos: las páginas y acciones se la pasan con `contextoDeLaSesion()` (`src/lib/sesion.ts`), que también entrega la empresa de la sesión y la fecha de hoy en Chile.
3. **El acceso a datos siempre filtra por la empresa de la sesión**, también al buscar por `id`. La empresa la entrega `empresaDeLaSesion()` y nunca viene del formulario.
4. **Lo que no es de la empresa responde 404**, no 403, para no revelar que existe.
5. **Los errores no muestran detalles técnicos** al usuario: se registran en el servidor (`console.error`) y la pantalla muestra un mensaje claro.

---

## 3. Tecnologías y versiones

| Tecnología | Versión | Uso |
|---|---|---|
| Node.js | 24 | Entorno de ejecución (el equipo usa 24) |
| Next.js | 16.4.6 | Framework web (App Router, server actions, Turbopack) |
| React | 19.2.8 | Interfaz |
| TypeScript | 5 | Lenguaje |
| Tailwind CSS | 4 | Estilos adaptables a computador y celular |
| Zod | 4 | Validación de datos |
| Prisma ORM | 7.10.1 | Esquema, migraciones y consultas. Usa el adaptador `@prisma/adapter-pg` con el driver `pg` |
| PostgreSQL | 17 en Docker y en la GitHub Action; la versión de Supabase la define el proyecto | Base de datos |
| Supabase | Plan gratuito | Hospeda PostgreSQL y, desde SIM-02, el inicio de sesión |
| Vercel | Plan Hobby | Despliegue, con la CLI de Vercel desde GitHub Actions (SIM-10) |
| GitHub Actions | `.github/workflows/vercel.yml` | Lint, tipos, pruebas y `npm audit` en cada PR, y publicación en Vercel |
| Resend | API HTTP, plan gratuito | Envío de los avisos por correo (SIM-11) |
| Docker | Docker Desktop | Solo desarrollo: entorno local opcional (JOS-05). No se usa para publicar (sección 8) |

Las versiones exactas están en `package.json` y `package-lock.json`. Prisma se fijó en 7.10.1 porque, al 16-10-2026, la etiqueta "latest" de su CLI apunta a una versión 8 en prueba.

---

## 4. Estructura del código

En la raíz del repositorio están las carpetas `Fase 1`, `Fase 2` y `Fase 3`, el `README.md` con la descripción del proyecto y las instrucciones para ejecutarlo, y `.github/workflows/vercel.yml`, la GitHub Action de pruebas y despliegue (va en la raíz porque GitHub la busca ahí). El sistema está en `Fase 2/Evidencias Proyecto/Evidencias de sistema`:

```
Evidencias de sistema/
├── Base de datos/
│   ├── migrations/               Migraciones versionadas (scripts SQL)
│   └── README.md                 Qué contiene y cómo se usa
└── Aplicación/                   Desde aquí se ejecutan los comandos npm y Docker
    └── (estructura de abajo)
```

Dentro de `Aplicación`:

```
Aplicación/
├── src/
│   ├── app/                      Páginas y rutas (App Router)
│   │   ├── layout.tsx            Estructura común y menú
│   │   ├── cierre-por-inactividad.tsx  Cierra la pantalla tras 40 minutos sin uso
│   │   ├── menu-sesion.tsx       Encabezado: empresa y «Cerrar sesión»
│   │   ├── (inicio)/             Inicio: resumen de la flota (/), con su carga y su error
│   │   ├── not-found.tsx         Página "No encontrado"
│   │   ├── login/                Inicio y cierre de sesión (/login)
│   │   ├── vehiculos/
│   │   │   ├── (listado)/        Listado (/vehiculos) y su pantalla de carga
│   │   │   ├── nuevo/            Registro (/vehiculos/nuevo)
│   │   │   ├── [id]/             Detalle y edición (/vehiculos/:id)
│   │   │   ├── acciones.ts       Server actions: guardar y cambiar estado
│   │   │   ├── error.tsx         Página de error sin detalles técnicos
│   │   │   └── *.tsx             Formulario, botón de activación e insignia de estado
│   │   ├── conductores/          Igual que vehículos (/conductores)
│   │   ├── documentos/           Igual que vehículos (/documentos)
│   │   ├── turnos/               Vista del día y filtros (/turnos), asignar, editar y anular
│   │   ├── empresa/              Mi empresa: datos de contacto y módulo de ingresos (/empresa)
│   │   ├── ingresos/             Módulo opcional (/ingresos): total por período, registrar, editar y anular
│   │   ├── api/actividad/        La página avisa que sigue en uso (POST /api/actividad)
│   │   ├── api/avisos/           Proceso diario de avisos (GET /api/avisos, con CRON_SECRET)
│   │   └── api/salud/            Revisión de la base para el monitor (GET /api/salud, sin sesión)
│   ├── lib/
│   │   ├── vehiculos.ts          Esquema Zod, tipos y formato de patente
│   │   ├── vehiculos-datos.ts    Acceso a datos de vehículos (filtra por empresa)
│   │   ├── conductores*.ts       Lo mismo para conductores (esquema, datos y filtros)
│   │   ├── empresa*.ts           Lo mismo para Mi empresa
│   │   ├── sesion.ts             Usuario y empresa de la sesión
│   │   ├── acceso.ts             Reglas del inicio de sesión y modo de acceso
│   │   ├── inactividad.ts        Regla de los 40 minutos sin uso
│   │   ├── supabase.ts           Cliente de Supabase (solo para la autenticación)
│   │   ├── seguridad.ts          Encabezados de seguridad HTTP
│   │   ├── documentos*.ts        Lo mismo para documentos (esquema, estado, datos y filtros)
│   │   ├── turnos.ts             Esquema Zod, jornadas y mensajes de los turnos
│   │   ├── turnos-datos.ts       Acceso a datos de turnos (recibe la base; ver sección 2.2)
│   │   ├── turnos-sesion.ts      Le pasa a turnos-datos.ts la base y la empresa de la sesión
│   │   ├── resumen*.ts           Textos, enlaces y totales del resumen de la flota
│   │   ├── ingresos*.ts          Esquema, período, datos y módulo de ingresos (como turnos)
│   │   ├── avisos*.ts            Reglas y proceso diario de los avisos por correo
│   │   ├── salud.ts              Revisión de la base para el monitor de disponibilidad
│   │   ├── correo.ts             Envío con la API de Resend
│   │   ├── rut.ts, fechas.ts     RUT chileno y fechas en hora de Chile
│   │   └── prisma.ts             Cliente de Prisma para la aplicación
│   ├── proxy.ts                  Sin sesión, o tras 40 minutos sin uso, redirige a /login
│   └── generated/prisma/         Cliente generado por Prisma (no se sube al repositorio)
├── prisma/
│   ├── schema.prisma             Modelo de datos
│   ├── seed.ts                   Datos ficticios de prueba
│   └── comprobar.ts              Comprobación de la base de datos
├── tests/                        Pruebas automáticas
├── Capturas/                     Capturas de pantalla de la aplicación
├── Dockerfile, compose.yaml,     Entorno Docker (JOS-05)
│   iniciar.sh
├── prisma.config.ts              Configuración del CLI de Prisma (migraciones en «Base de datos»)
├── vercel.json                   Región de las funciones y programación diaria de los avisos (Vercel Cron)
└── .env.example                  Variables de entorno, sin valores secretos
```

Convenciones:

- **Nombres en español**, en el código y en la base de datos (`vehiculo`, `guardarVehiculo`). Código en camelCase; tablas y columnas en snake_case.
- **Un módulo nuevo** sigue el patrón de turnos, como se hizo con ingresos: `src/lib/ingresos.ts` (esquema), `src/lib/ingresos-datos.ts` (acceso a datos, que recibe la base para probarlo con `tests/integracion/`) y `src/app/ingresos/` (pantallas y acciones).
- **Ramas y commits:** una rama por tarea (`jos-03-vehiculos-prisma`), commits que empiezan con el código de la tarea (`JOS-03: …`) y pull request revisado por otro integrante ([Definition of Done](SIM-05_Definition_of_Done.md)).

---

## 5. Instalación y configuración

Los pasos para instalar y ejecutar están en el [README](<../../../README.md#instrucciones-para-ejecutar-localmente>). Hay dos formas de trabajar:

| Forma | Base de datos | Cuándo usarla |
|---|---|---|
| `npm run dev` en el computador | Supabase (o la de Docker) | Para programar a diario |
| Docker (`docker compose up --build`, desde `Aplicación`) | PostgreSQL local, sin claves | Para levantar y revisar la aplicación sin credenciales ([JOS-05](JOS-05_Entorno_Docker.md)) |

### 5.1 Variables de entorno

Se definen en `.env` (desarrollo), en `Aplicación/compose.yaml` (Docker) o en el panel de Vercel. En Vercel, el entorno **Production** usa las de `micrologist-prod` y el entorno **Preview** (las vistas previas de los PR) las de `micrologist-dev`, para que el código de un PR nunca escriba en la base de producción. El `.env` nunca se sube al repositorio.

| Variable | Para qué | Quién la usa | Desarrollo | Producción |
|---|---|---|---|---|
| `DATABASE_URL` | Conexión de la aplicación (Supabase: transaction pooler, puerto 6543, `?pgbouncer=true`) | `src/lib/prisma.ts` | Sí | Sí |
| `DIRECT_URL` | Conexión para migraciones, seed y comprobación (Supabase: session pooler, puerto 5432) | `prisma.config.ts`, `prisma/seed.ts`, `prisma/comprobar.ts` | Sí | Solo donde se ejecuten las migraciones |
| `EMPRESA_DESARROLLO_ID` | Empresa con la que se trabaja sin Supabase Auth (modo desarrollo, por ejemplo en Docker) | `src/lib/acceso.ts` | Solo si faltan las dos variables de Supabase | No: en producción no se usa |
| `NEXT_PUBLIC_SUPABASE_URL` | Dirección del proyecto de Supabase (*Project URL*) | Inicio de sesión (`src/lib/acceso.ts`) | Sí, para iniciar sesión | Sí |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Clave pública (*anon*) de Supabase; la clave `service_role` nunca se usa | Inicio de sesión (`src/lib/acceso.ts`) | Sí, para iniciar sesión | Sí |
| `SECRETO_SESION` | Clave para firmar la cookie del cierre por inactividad (40 minutos sin uso). Una cadena larga y aleatoria. Vacía, la clave se saca de `DATABASE_URL`. Si se cambia, todas las sesiones se cierran | `src/lib/inactividad.ts` | Opcional | Opcional |
| `RESEND_API_KEY` | Clave para enviar correos con Resend | `src/lib/correo.ts` | Solo para probar los avisos | Sí, para enviar avisos |
| `CORREO_REMITENTE` | Remitente de los avisos; sin dominio propio, `MicroLogist <onboarding@resend.dev>` | `src/lib/correo.ts` | Solo para probar los avisos | Sí, para enviar avisos |
| `CRON_SECRET` | Clave que Vercel Cron envía al llamar `/api/avisos`; sin ella, la ruta responde 401 | `src/app/api/avisos/route.ts` | Solo para probar los avisos | Sí, para enviar avisos |
| `URL_PUBLICA` | Dirección pública de la aplicación, para el enlace "Ver documentos" de los correos. Vacía, se usa la dirección con la que llegó la llamada del cron | `urlDeDocumentos()` en `src/lib/avisos.ts` | No | Sí: `https://micrologist-equipo09.vercel.app` |
| `ORIGENES_DESARROLLO` | Otras direcciones desde las que se abre `npm run dev`, por ejemplo la IP del computador para probar desde un celular en la misma red. Separadas por coma | `next.config.ts` | Opcional | No: solo afecta a `next dev` |

Las dos variables de Supabase van juntas. Con las dos, se pide iniciar sesión, también en desarrollo. Sin ninguna, en desarrollo se trabaja con `EMPRESA_DESARROLLO_ID`. Con una sola, o sin ellas en producción, la aplicación no muestra datos ([SIM-02](SIM-02_Inicio_de_Sesion.md), sección 3).

Cómo obtener las direcciones de la base de datos: [JOS-02](JOS-02_Configuracion_Base_de_Datos.md), sección 3. La dirección y la clave pública de Supabase Auth: [SIM-02](SIM-02_Inicio_de_Sesion.md), sección 5. Las de los avisos y `URL_PUBLICA`: [SIM-11](SIM-11_Alertas_por_Correo.md), sección 3.

---

## 6. Base de datos y migraciones

| Tema | Dónde está |
|---|---|
| Configuración de Supabase, comandos, datos de prueba y seguridad | [JOS-02](JOS-02_Configuracion_Base_de_Datos.md) |
| Diagrama entidad-relación, diccionario de datos y separación entre empresas | [JOS-04](JOS-04_Modelo_de_Datos.md) |

Comandos principales:

| Comando | Para qué |
|---|---|
| `npm run db:deploy` | Aplica las migraciones pendientes |
| `npm run db:seed` | Carga los datos ficticios. Se puede repetir: solo crea lo que falta y no pisa lo que se editó en la aplicación |
| `npm run db:comprobar` | Comprueba crear y consultar vehículos, sin dejar datos |
| `npm run db:migrate -- --name descripcion` | Crea una migración nueva después de cambiar el esquema |
| `npm run db:studio` | Abre Prisma Studio para ver las tablas |

Reglas al cambiar el modelo:

1. Editar `prisma/schema.prisma` y crear la migración con `npm run db:migrate` (desde `Aplicación`). La carpeta nueva de `Base de datos/migrations/` se sube en el mismo PR.
2. **Toda tabla nueva activa RLS en su migración** (`ALTER TABLE ... ENABLE ROW LEVEL SECURITY;`), como la migración inicial ([JOS-02](JOS-02_Configuracion_Base_de_Datos.md), sección 6).
3. Toda tabla con datos de una empresa tiene `empresa_id` obligatorio ([JOS-04](JOS-04_Modelo_de_Datos.md), sección 4).
4. Nunca se edita una migración que ya está en `main`: se corrige con una nueva.
5. Después de cambiar el esquema, `npx prisma generate` actualiza el cliente. `npm install` también lo ejecuta.

---

## 7. Pruebas y calidad

| Comando | Qué revisa |
|---|---|
| `npm test` | Pruebas automáticas con el runner de Node (`node --test`). Hoy son 185 en `tests/`: vehículos, conductores, Mi empresa, documentos y sus filtros, turnos, resumen de la flota, ingresos, avisos, envío de correo, inicio de sesión, cierre por inactividad, navegación, salud de la base, RUT, fechas y encabezados de seguridad. |
| `npm run test:integracion` | Pruebas con la base de datos y con la aplicación levantada (80 en `tests/integracion/`: base de datos, turnos, resumen de la flota, ingresos, avisos y aplicación). Usan el `.env`; las que necesitan la aplicación levantada o Supabase se saltan solas si faltan sus datos ([SIM-04](SIM-04_Plan_de_Pruebas.md), sección 6.6). |
| `npm run test:rendimiento` | Tiempos de las consultas del listado y del proceso de avisos con 100 vehículos y 300 documentos ([SIM-04](SIM-04_Plan_de_Pruebas.md), sección 6.5). |
| `npm run lint` | Reglas de ESLint de Next.js |
| `npm run build` | Compila la aplicación; también revisa los tipos de TypeScript |
| `npm run db:comprobar` | Funcionamiento de la base de datos y de la separación entre empresas |

La Definition of Done exige que `build` y `lint` pasen antes de unir un PR ([SIM-05](SIM-05_Definition_of_Done.md), sección 3.1). La GitHub Action lo revisa sola en cada PR y en cada push a `main`: lint, tipos, `npm test`, `npm audit --omit=dev --audit-level=high` y el build (PR #62). Desde el PR #71 también ejecuta las pruebas de integración, y después las de rendimiento, contra una base PostgreSQL 17 vacía, creada solo para esa ejecución: aplica las migraciones, carga el seed y nunca toca las bases de Supabase. Si algo falla, no publica. El plan de pruebas completo está en [SIM-04](SIM-04_Plan_de_Pruebas.md).

---

## 8. Despliegue y operación

**Docker es para desarrollo; el despliegue es con GitHub Actions y Vercel.** Docker solo levanta la aplicación y un PostgreSQL local con los datos de prueba, sin claves, para revisarla en un computador ([JOS-05](JOS-05_Entorno_Docker.md)). La versión publicada no usa Docker ni servidores propios:

| | Desarrollo | Producción |
|---|---|---|
| Aplicación | `npm run dev` o Docker, en el computador | Vercel, publicada por la GitHub Action (sección 8.1) |
| Base de datos e inicio de sesión | Supabase `micrologist-dev`, o el PostgreSQL de Docker sin inicio de sesión | Supabase `micrologist-prod` (sección 8.2) |
| Cómo llega un cambio | Se prueba en el computador | PR → la Action corre las pruebas y publica una vista previa → se une a `main` → la Action publica en producción |

### 8.1 Vercel (aplicación)

Publicada en `https://micrologist-equipo09.vercel.app` desde el 05-11-2026, en el proyecto `micrologist-equipo09` de Vercel ([SIM-10](SIM-10_Despliegue_Vercel.md)). Cómo funciona:

1. El proyecto de Vercel **no se conecta con GitHub**: Vercel nombra las funciones con la ruta desde la raíz del repositorio, que tiene espacios (`Fase 2/…`), y el build falla. La aplicación la construye y publica la GitHub Action `.github/workflows/vercel.yml`, con la CLI de Vercel y desde la carpeta `Aplicación`: una vista previa en cada PR y producción en cada push a `main` ([SIM-10](SIM-10_Despliegue_Vercel.md), secciones 4.3 y 4.5). El esquema de Prisma está dentro de `Aplicación` para que el build no necesite nada de fuera. `npm install` ejecuta `prisma generate` automáticamente.
2. Para publicar, la Action necesita los secretos `VERCEL_TOKEN`, `VERCEL_ORG_ID` y `VERCEL_PROJECT_ID` en GitHub (**Settings > Secrets and variables > Actions**). Sin ellos igual construye y revisa, pero no publica. Para volver a publicar sin un PR: **Actions > Pruebas y despliegue en Vercel > Run workflow**.
3. Las variables de la sección 5.1 están en el panel de Vercel, en Production y en Preview (`URL_PUBLICA`, solo en Production). Si se cambia una, hay que volver a publicar para que se aplique.
4. La Action no aplica migraciones. Si un PR trae una migración nueva, se aplica en producción **antes** de unirlo: `npm run db:deploy` con la `DIRECT_URL` de producción ([SIM-10](SIM-10_Despliegue_Vercel.md), sección 4.2).
5. Las funciones de Vercel van en una región cercana a la de la base de datos, para reducir la latencia (el proyecto de producción de Supabase está en East US, Ohio, así que corresponde Cleveland, `cle1`; [SIM-10](SIM-10_Despliegue_Vercel.md), sección 4.3). La región está fijada en `vercel.json`.
6. El proyecto de Vercel tiene que usar Node.js 24.x (**Project Settings > General > Node.js Version**), igual que `engines` en `package.json`.

En producción, la aplicación necesita las dos variables de Supabase del proyecto de producción: sin ellas no muestra datos, a propósito ([SIM-02](SIM-02_Inicio_de_Sesion.md), sección 3). En `micrologist-prod` se repitió la configuración de Supabase Auth de SIM-02 (sección 5): registro público desactivado, contraseña de 8 caracteres o más, y las dos cuentas de prueba con su perfil en `usuario`. Una cuenta nueva solo puede entrar si tiene su perfil en esa misma base.

### 8.2 Supabase (base de datos e inicio de sesión)

| Tema | Estado |
|---|---|
| Proyecto de desarrollo | `micrologist-dev`, plan gratuito, región West US (Oregon). Migrado y con datos de prueba. |
| Proyecto de producción | `micrologist-prod`, aparte del de desarrollo (acordado el 27-10-2026), plan gratuito, región East US (Ohio). Con las mismas migraciones que desarrollo ([SIM-10](SIM-10_Despliegue_Vercel.md), sección 4.2). |
| Acceso del equipo | Los tres comparten el proyecto de desarrollo (acordado el 27-10-2026; [JOS-02](JOS-02_Configuracion_Base_de_Datos.md), sección 3). |
| Respaldos | A mano, antes de aplicar cada migración en producción, una vez por semana y antes de la defensa (RNF-DIS-03). José ejecuta `Base de datos/respaldo.ps1`: lee producción sin modificarla, guarda los datos en `Documentos\Respaldos MicroLogist` (fuera del repositorio, porque son datos de producción) y comprueba el archivo restaurándolo en una base de prueba local que se borra al terminar (CP-REN-06). |
| Supabase Auth | Configurado en el proyecto de desarrollo el 19-10-2026 ([SIM-02](SIM-02_Inicio_de_Sesion.md)) y de la misma forma en el de producción ([SIM-10](SIM-10_Despliegue_Vercel.md)): inicio con correo y contraseña, registro público desactivado, contraseña de 8 caracteres o más, y una cuenta de prueba para la Empresa A y otra para la B, cada una con su perfil en `usuario`. El `id` de la tabla `usuario` es el de Supabase Auth. |

Si una contraseña de la base de datos se filtra o hay que cambiarla: Supabase → **Project Settings → Database → Reset database password**, y luego actualizar `DATABASE_URL` y `DIRECT_URL` en cada `.env` y en Vercel. La contraseña va sin corchetes dentro de la URL.

### 8.3 Avisos por correo

Implementados en [SIM-11](SIM-11_Alertas_por_Correo.md) (PB-15 y PB-16):

- **Cuándo:** Vercel Cron llama `GET /api/avisos` todos los días a las 11:00 UTC (`vercel.json`), con la clave `CRON_SECRET`. Sin ella, la ruta responde 401 y no hace nada.
- **Qué hace:** con la fecha de hoy en hora de Chile, busca los documentos que vencen dentro de 30 días y arma **un correo por empresa**, que envía con Resend a su correo de contacto (Mi empresa). El enlace "Ver documentos" del correo usa `URL_PUBLICA`.
- **Registro:** cada aviso queda en la tabla `aviso_enviado`, como `enviado` o `fallido` ([JOS-04](JOS-04_Modelo_de_Datos.md), sección 3.7). Si el envío falla, se intenta una vez más de inmediato; si vuelve a fallar, queda `fallido` y se reintenta al día siguiente ([JOA-13](JOA-13_Reglas_Alertas_Vencimiento.md), criterio 10).
- **Configuración:** la cuenta de Resend y sus variables están en Vercel (sección 5.1). El envío real se probó el 15-11-2026 (SIM-11, sección 5).
- **Destinatarios y spam:** sin dominio propio, Resend solo envía a los correos verificados en su cuenta, así que el correo de contacto de las empresas de prueba es el de esa cuenta. El remitente de prueba (`onboarding@resend.dev`) puede caer en spam la primera vez; basta marcarlo como "No es spam". Con un dominio propio verificado en Resend se resuelven las dos cosas.
- **Ejecutarlo a mano:** Vercel → **Settings → Cron Jobs** → ejecutar. Un aviso ya enviado no se repite.

### 8.4 Operación diaria

- **Registros de errores:** en desarrollo, en la terminal de `npm run dev`; en producción, en los logs de Vercel. Las acciones registran el error con `console.error` y al usuario le muestran un mensaje sin detalles.
- **Monitoreo de disponibilidad (RNF-DIS-01):** desde el 05-12-2026, un monitor de UptimeRobot revisa `/login` cada 5 minutos y avisa por correo si no responde (CP-REN-05). `/login` no usa la base de datos, así que ese monitor no ve sus fallas: el 06-12-2026 respondía bien mientras las demás páginas fallaban por una migración sin aplicar (ERR-05). Por eso existe `GET /api/salud` (JOS-32): lee cada tabla con todas las columnas que espera la aplicación y responde 200 con `{"estado":"ok"}`, o 503 con `{"estado":"sin base"}` si la base no responde o le falta una columna. No pide sesión ni devuelve datos. José Vargas agregó en UptimeRobot un segundo monitor HTTP(s) a `https://micrologist-equipo09.vercel.app/api/salud`, que la revisa cada 5 minutos: si la base falla, la ruta responde 503 y el monitor la marca caída. En la captura del 06-12-2026 los dos monitores estaban arriba, con 100 % ([captura](<../Evidencias de sistema/Aplicación/Capturas/SIM-04_CP-REN-05_uptimerobot_2026-12-06.png>)). El de `/login` se deja como está, porque con él se mide CP-REN-05.
- **Dependencias:** la GitHub Action ejecuta `npm audit --omit=dev --audit-level=high` en cada PR y falla si aparece una vulnerabilidad alta o crítica en las dependencias de producción (RNF-SEG-10).

---

## 9. Seguridad

| Medida | Dónde |
|---|---|
| Credenciales solo en variables de entorno; `.env` fuera del repositorio y fuera de las imágenes de Docker | `.gitignore`, `Dockerfile.dockerignore` |
| Solo con sesión: el proxy redirige a `/login`, y cada página y acción vuelve a validar la sesión contra Supabase Auth | `src/proxy.ts`, `src/lib/sesion.ts` |
| Después de 40 minutos sin usar la aplicación, la sesión se cierra en Supabase, se borran sus cookies y el inicio de sesión lo avisa. La hora del último uso va en una cookie que solo lee el servidor, firmada con una clave del servidor (`SECRETO_SESION` o, si no está, `DATABASE_URL`) y atada a la sesión de Supabase; si falta, fue cambiada o viene de otra sesión, la sesión se da por vencida. Mientras la persona usa la página, esta avisa al servidor una vez por minuto, y si nadie la toca se va sola al inicio de sesión (RNF-SEG-06) | `src/lib/inactividad.ts`, `src/proxy.ts`, `src/app/cierre-por-inactividad.tsx`, `src/app/api/actividad/route.ts` |
| La empresa se toma de la sesión y todas las consultas filtran por ella | `src/lib/sesion.ts` y los `src/lib/*-datos.ts` |
| Validación en el servidor con Zod | `src/lib/vehiculos.ts`, `src/lib/conductores.ts`, `src/lib/documentos.ts`, `src/lib/turnos.ts`, `src/lib/empresa.ts` y los `acciones.ts` |
| El proceso de avisos solo se ejecuta con la clave `CRON_SECRET`; sin ella responde 401 | `src/app/api/avisos/route.ts`, `src/lib/avisos.ts` |
| La ruta del monitor (`/api/salud`) no pide sesión, pero no devuelve datos ni detalles del error: solo `ok` o `sin base`, sin caché | `src/app/api/salud/route.ts`, `src/lib/salud.ts` |
| Las vistas previas de los PR usan la base de desarrollo, nunca la de producción | Variables de Preview en Vercel (sección 5.1) |
| Patente y RUT del conductor únicos por empresa, garantizados por la base de datos | Restricciones `(empresa_id, patente)` y `(empresa_id, rut)` |
| Un vehículo o un conductor no tiene dos turnos en la misma fecha y jornada, y un turno no usa un vehículo o conductor de otra empresa, aunque la aplicación tenga un error | Índices únicos parciales y claves foráneas compuestas de `turno` ([JOS-04](JOS-04_Modelo_de_Datos.md), sección 3.6) |
| La API pública de Supabase no puede leer las tablas (RLS activo sin políticas) | Migración de cada tabla |
| Contraseñas fuera de nuestras tablas y el mismo mensaje si el correo no existe o la contraseña es incorrecta | Supabase Auth; `mensajeDeErrorDeAcceso()` en `src/lib/acceso.ts` |
| Encabezados de seguridad (CSP, HSTS y otros) y sin `X-Powered-By` | `src/lib/seguridad.ts`, `next.config.ts` |
| Errores sin detalles técnicos | `error.tsx` de Inicio, vehículos, conductores, turnos, documentos y Mi empresa |

**Dependencias al día (JOS-07, 02-11-2026):** se actualizaron Next.js y `eslint-config-next` de 16.3.6 a 16.4.4 y `zod` a 4.6.7, y se ejecutó `npm audit fix` (sin `--force`). No basta con cualquier 16.4: hasta la 16.4.0, Next.js tiene 2 vulnerabilidades críticas de ejecución remota de código. `npm audit --omit=dev` informa 0 vulnerabilidades, lo que cumple CP-SEG-13 y cierra ERR-01 de [SIM-04](SIM-04_Plan_de_Pruebas.md). `npm audit` completo informa 16 vulnerabilidades moderadas, todas en herramientas de desarrollo: vienen de `minimatch` ([GHSA-g3hv-75wg-m249](https://github.com/advisories/GHSA-g3hv-75wg-m249), publicado el 30-10-2026), que llega a través de ESLint y no forma parte de la aplicación en producción. No se usa `npm audit fix --force` porque propone bajar ESLint a la versión 4.

**Vulnerabilidades del 20-11-2026 (ERR-03, JOA-55):** Next.js y `eslint-config-next` pasan de 16.4.4 a 16.4.6. Prisma 7.10.1, la última versión publicada, trae `effect` 3.20.0, vulnerable hasta la 3.22.0; como todavía no hay una versión de Prisma que lo corrija, `package.json` fuerza `effect` 3.22.5 con `"overrides": { "effect": "3.22.5" }`, sin bajar Prisma a la versión 6. Se comprobó con `prisma validate`, `prisma generate`, lint, tipos, las 130 pruebas unitarias y el build. **Hay que quitar el `overrides`** cuando Prisma publique una versión que traiga `effect` 3.22.1 o superior.

**Vulnerabilidad del 02-12-2026 (ERR-04):** `cross-spawn` pasa de 7.0.6 a 7.1.2 en `package-lock.json` por un aviso crítico ([GHSA-ghv9-86vm-4v8m](https://github.com/advisories/GHSA-ghv9-86vm-4v8m)). Llega con `foreground-child` y la versión nueva tiene las mismas dependencias. Se comprobó con `npm audit --omit=dev`, lint, tipos y las 148 pruebas unitarias.

---

## 10. Mejoras técnicas pendientes

| Mejora | Motivo |
|---|---|
| Pasar `actions/checkout` y `actions/setup-node` de `v4` a una versión que use Node 24 | GitHub avisa en cada ejecución de la Action que las `v4` usan Node 20, que está obsoleto. Hoy funcionan porque GitHub las fuerza a Node 24 |
| Resolver las 16 vulnerabilidades moderadas de `minimatch` cuando ESLint publique una versión corregida | Solo afectan a herramientas de desarrollo (sección 9). No se usa `npm audit fix --force` |
| Quitar el `overrides` de `effect` en `package.json` cuando Prisma publique una versión que traiga `effect` 3.22.1 o superior | Es un arreglo temporal de ERR-03 (sección 9). Al 22-11-2026, la última versión 7 de Prisma sigue siendo la 7.10.1 |

---

## 11. Problemas frecuentes

| Síntoma | Causa y solución |
|---|---|
| La página se ve vacía con la dirección "Network" | Next.js bloquea esa dirección en desarrollo. Usar `http://localhost:3000`. |
| `P1001: Can't reach database server` | Revisar la conexión a internet y las direcciones del `.env`. A veces es un corte momentáneo: recargar la página. |
| `Port 3000 is in use` o "Another next dev server is already running" | Ya hay un `npm run dev` corriendo en otra terminal. Usar ese, o detenerlo con Ctrl+C (o con el `taskkill` que muestra el mensaje) y volver a iniciarlo. |
| `password authentication failed` | La contraseña del `.env` no coincide. Revisar que no quedaron los corchetes de `[YOUR-PASSWORD]`. |
| `Cannot find module '@/generated/prisma/client'`, o TypeScript no reconoce una tabla nueva | Falta generar el cliente: `npx prisma generate` (o `npm install`). Pasa después de bajar una migración nueva. |
| Después de actualizar Next.js, `npm run build` dice `Cannot find module '@tailwindcss/postcss'` | Quedó la caché de la versión anterior. Borrar la carpeta `.next` y compilar de nuevo. |
| ESLint o Tailwind "no existen" después de `npm audit fix --omit=dev` | Ese comando quita de `node_modules` las dependencias de desarrollo. Ejecutar `npm install` para recuperarlas. |
| Prisma no encuentra las variables | Prisma no lee el `.env` solo: lo carga `prisma.config.ts` con `dotenv`. Ejecutar los comandos desde la carpeta `Aplicación`. |
| La aplicación muestra "No pudimos cargar los vehículos" | Revisar en la terminal el error real. En desarrollo, comprobar `EMPRESA_DESARROLLO_ID` y la conexión a la base de datos. |
| En Vercel, el build falla con "A Serverless Function has an invalid name" | Vercel está construyendo directo desde GitHub, con la ruta `Fase 2/…`, que tiene espacios. Desconectar el repositorio en Vercel (**Project Settings > Git**) y publicar con la GitHub Action ([SIM-10](SIM-10_Despliegue_Vercel.md), sección 4.3). |
| En producción, después de iniciar sesión: `P1000` o "Authentication failed against the database server" | La `DATABASE_URL` de Vercel tiene una contraseña que no es la de ese proyecto, o quedaron los corchetes. Corregirla y volver a publicar con **Run workflow**. |
| "Tu cuenta no tiene una empresa asignada" | La cuenta no tiene perfil en la tabla `usuario` de esa base. Ejecutar `Base de datos/perfiles-prueba.sql` en ese proyecto, y revisar que `NEXT_PUBLIC_SUPABASE_URL` y `DATABASE_URL` sean del mismo proyecto de Supabase. |
| Problemas con Docker | [JOS-05](JOS-05_Entorno_Docker.md), sección 5. |

---

## 12. Historial de versiones

| Versión | Fecha | Cambios |
|---|---|---|
| 0.1 | 16-10-2026 | Primera versión: arquitectura, estructura, instalación, variables, base de datos, pruebas, despliegue previsto y seguridad. Módulo de vehículos con base de datos; inicio de sesión pendiente. |
| 0.1.1 | 02-11-2026 | JOS-07: Next.js 16.4.4 y dependencias de producción sin vulnerabilidades (cierra ERR-01). Dos problemas frecuentes nuevos y uno ampliado. |
| 0.1.2 | 10-11-2026 | `engines.node` pasa a `>=24.0.0` y `@types/node` a `^24`, como el README, CI y Docker (sale de las mejoras pendientes de la sección 10). Con Node 20, `npm test` ni siquiera arranca: `--experimental-strip-types` existe desde Node 22.6 y Prisma 7 pide `^22.12` o `>=24`. La sección 1 se pone al día con el estado de cada módulo según JOA-08. |
| 0.2 | 10-11-2026 | Inicio de sesión con Supabase Auth (SIM-02) en las secciones 2.1, 4, 5.1, 8 y 9. Estructura del código y pruebas al día: conductores, conductor asignado, documentos, Mi empresa y avisos por correo (SIM-11). Despliegue publicado con la GitHub Action (SIM-10), con las pruebas de integración en una base PostgreSQL de prueba y `npm audit` en cada PR; variables de Production y Preview, `URL_PUBLICA` y `ORIGENES_DESARROLLO`; región `cle1` en `vercel.json`; seed que no pisa datos editados; reintento inmediato de los avisos. Mejoras pendientes nuevas y cuatro problemas frecuentes nuevos. |
| 0.2.1 | 15-11-2026 | Sección 1: conductor asignado, documentos, Mi empresa y avisos por correo terminados (SIM-12 y SIM-11). Sección 8.3: Resend configurado y probado con un envío real, destinatarios y spam sin dominio propio, y cómo ejecutar el proceso a mano. |
| 0.2.2 | 16-11-2026 | Sección 2: tipo de arquitectura (monolito modular en capas, cliente-servidor, multiempresa con base compartida y servicios administrados) y por qué se eligió cada característica. |
| 0.2.3 | 20-11-2026 | ERR-03 (JOA-55): Next.js 16.4.6 y `effect` 3.22.5 forzado con `overrides`, porque Prisma 7.10.1 trae una versión vulnerable (secciones 3 y 9). |
| 0.3 | 22-11-2026 | JOS-22: turnos (JOS-19, JOA-51, JOS-20 y JOA-52) y resumen de la flota en Inicio (JOS-21) en las secciones 1, 2, 4, 7 y 9. Acceso a datos que recibe la base y `contextoDeLaSesion()` (sección 2.2). Docker es solo para desarrollo y el despliegue es con GitHub Actions y Vercel (secciones 3 y 8). Pruebas de rendimiento en la sección 7 y el `overrides` de `effect` en las mejoras pendientes. |
| 0.3.1 | 02-12-2026 | ERR-04: `cross-spawn` 7.1.2 por un aviso crítico (sección 9). |
| 0.3.2 | 06-12-2026 | JOS-28: la sesión se cierra después de 40 minutos sin usar la aplicación, con la cookie de actividad firmada y la variable `SECRETO_SESION` (secciones 4, 5.1 y 9). |
| 0.4 | 06-12-2026 | Módulo de ingresos (JOA-56) y estado de turnos y del resumen de la flota al día (secciones 1 y 4). JOS-32: ruta `/api/salud` para un monitor que también revise la base de datos (secciones 4, 8.4 y 9). Pruebas al día: 185 unitarias y 80 de integración (sección 7). |
| 0.4.1 | 06-12-2026 | JOS-39: segundo monitor de UptimeRobot sobre `/api/salud` creado, con su captura (sección 8.4). |

En cada entrega se actualizan las secciones 1, 5.1, 8 y 9, y se agrega una fila a esta tabla.

---

## 13. Checklist de JOS-06

- [x] Arquitectura, tecnologías y estructura del código (secciones 2 a 4).
- [x] Instalación, configuración, variables de entorno, base de datos y migraciones (secciones 5 y 6).
- [x] Despliegue y operación con Vercel, Supabase y el servicio de correo, marcando lo pendiente (sección 8).
- [x] Separado del manual de usuario y con historial para actualizarlo en cada entrega (sección 12).
- [x] Turnos, resumen de la flota y Docker como entorno de desarrollo, para la defensa de título (JOS-22).
- [x] Ingresos, cierre por inactividad y ruta de salud para el monitor (JOA-56, JOS-28 y JOS-32).
- [ ] Aportes de Simón (inicio de sesión y plan de pruebas) y de Joaquín cuando correspondan.
- [x] Revisión del equipo en el PR.
