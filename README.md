# capstone-2026-002D-equipo09

El sistema está en `Fase 2/Evidencias Proyecto/Evidencias de sistema`, en dos carpetas: **Aplicación** (código de la aplicación, Docker y variables de entorno), desde donde se ejecuta, y **Base de datos** (modelo y scripts de la base de datos).

## Nombre del proyecto

**MicroLogist**

## Descripción del proyecto

MicroLogist es una plataforma web orientada a pequeñas y medianas empresas de transporte de pasajeros. Permite centralizar la información de vehículos, conductores, turnos y documentación obligatoria, muestra un resumen de la flota al entrar y avisa por correo antes de que venza cada documento. Los turnos y el resumen se agregaron para la defensa de título; los ingresos quedaron como trabajo futuro (JOA-08, sección 2).

### ¿A quién va dirigido?

Está dirigido principalmente a responsables y propietarios de pequeñas y medianas empresas de transporte urbano, escolar, de trabajadores, estudiantes, viajes particulares y servicios turísticos.

### ¿Qué problema resuelve?

MicroLogist busca solucionar la dificultad de gestionar información operativa y documental que puede encontrarse dispersa en planillas, documentos físicos, calendarios o conversaciones de WhatsApp. Esto dificulta conocer el estado real de la flota y puede provocar olvidos en documentos importantes.

La plataforma centraliza esta información en un solo lugar, facilitando el seguimiento de vehículos, conductores y vencimientos, y ayudando a mejorar la organización y gestión del servicio.

## Innovación: qué diferencia a MicroLogist

Avisar vencimientos no es una función nueva: ya existe en los software de gestión de flotas. **La innovación de MicroLogist está en el enfoque**: resolver esa necesidad de forma simple para las empresas chicas y medianas de transporte de pasajeros, que hoy quedan entre las planillas que no avisan y los sistemas pensados para operaciones más grandes. El análisis completo, con sus fuentes, está en [JOA-07](<Fase 2/Evidencias Proyecto/Evidencias de documentación/JOA-07_Innovacion.md>).

| Frente a | Qué aporta MicroLogist |
|---|---|
| **Planillas, papel y WhatsApp** | Avisa solo, por correo, antes de cada vencimiento; valida los datos y reúne la información en un solo lugar, sin depender de que alguien se acuerde de revisar. |
| **Telemática y GPS** (Geotab, Black GPS) | Controla documentos y turnos sin instalar equipos en los vehículos. |
| **Software de flotas** (Fleetio, cloudFleet) | Solo lo necesario, en español y con lo chileno: la patente en sus dos formatos, la revisión técnica, el SOAP, el permiso de circulación y la licencia de conducir. |
| **Sistemas de gestión empresarial** (Odoo) | Se empieza a usar registrando vehículos y documentos, sin implementar un sistema completo. |

La innovación no está en la tecnología, que es conocida, sino en a quién está dirigido y en lo simple que es de usar.

## Tecnologías utilizadas

| Tecnología | Uso |
|---|---|
| **Next.js** | Framework principal para desarrollar la aplicación web. |
| **React** | Interfaz de usuario. |
| **TypeScript** | Lenguaje de la aplicación. |
| **Tailwind CSS** | Estilos de la interfaz, adaptada a computador, tablet y celular. |
| **PostgreSQL** | Base de datos donde se guarda la información del sistema. |
| **Prisma ORM** | Conecta la aplicación con la base de datos y hace las consultas. |
| **Supabase** | Aloja la base de datos PostgreSQL. |
| **Supabase Auth** | Inicio de sesión de los usuarios. |
| **Zod** | Valida los datos ingresados, en el formulario y en el servidor. |
| **Resend** | Envía los correos de aviso de vencimiento. |
| **Vercel** | Publica la aplicación y ejecuta el proceso diario de avisos (Vercel Cron). |
| **GitHub** | Código, revisión de cada cambio en pull requests, tablero del equipo y GitHub Actions. |

## Arquitectura

MicroLogist es un **monolito en capas**: una sola aplicación Next.js que se despliega entera en Vercel y se organiza en las capas de la tabla de más abajo (interfaz, servidor, validación, acceso a datos y avisos). Es cliente-servidor y multiempresa: todas las empresas comparten la base de datos, con los datos de cada una separados. Usa Supabase para la base de datos (PostgreSQL) y para el inicio de sesión (Supabase Auth). No necesita GPS ni equipos instalados en los vehículos. El detalle de cada capa está en [JOS-06](<Fase 2/Evidencias Proyecto/Evidencias de documentación/JOS-06_Manual_Tecnico.md>), sección 2.

Está publicada en **https://micrologist-equipo09.vercel.app**. La publica una GitHub Action en cada cambio a `main`, y cada pull request recibe una vista previa ([SIM-10](<Fase 2/Evidencias Proyecto/Evidencias de documentación/SIM-10_Despliegue_Vercel.md>), sección 4.5).

```mermaid
flowchart LR
    usuario["Responsable de la empresa<br/>computador, tablet o celular"]

    subgraph vercel["Vercel"]
        subgraph app["Aplicación Next.js"]
            paginas["Páginas y<br/>acciones del servidor"]
            validacion["Validación<br/>Zod"]
            datos["Acceso a datos<br/>Prisma"]
            avisos["Proceso diario<br/>de avisos"]
        end
    end

    subgraph supabase["Supabase"]
        auth["Supabase Auth"]
        bd[("PostgreSQL")]
    end

    correo["Proveedor de correo"]

    usuario -->|HTTPS| paginas
    paginas -->|comprueba la sesión| auth
    paginas --> validacion
    paginas --> datos
    datos --> bd
    avisos --> datos
    avisos -->|aviso de vencimiento| correo
    correo --> usuario
```

| Capa | Qué hace | Dónde está en el código |
|---|---|---|
| **Interfaz** | Pantallas adaptables a computador y celular, hechas con React y Tailwind CSS. | `Aplicación/src/app/` |
| **Servidor** | Páginas y acciones del servidor de Next.js: comprueban la sesión, validan los datos y llaman al acceso a datos. La empresa del usuario siempre se toma de la sesión, nunca del formulario. | `Aplicación/src/app/` |
| **Validación** | Las reglas de cada módulo en esquemas Zod, compartidas por el formulario y el servidor. | `Aplicación/src/lib/` |
| **Acceso a datos** | Consultas a PostgreSQL con Prisma, siempre filtradas por la empresa del usuario. El modelo de Prisma está en `Aplicación/prisma/schema.prisma` y las migraciones, en `Base de datos/`. | `Aplicación/src/lib/` |
| **Avisos** | Un proceso diario que busca documentos por vencer y envía un correo. El correo es el único canal de aviso. | `Aplicación/src/lib/avisos.ts` y `Aplicación/src/app/api/avisos/` |

Los vehículos ya se guardan en PostgreSQL mediante Prisma (JOS-02 y JOS-03). El inicio de sesión usa Supabase Auth (SIM-02): el proxy (`src/proxy.ts`) manda al login a quien no tiene sesión, y cada página y acción vuelve a comprobarla en el servidor (`src/lib/sesion.ts`), que entrega la empresa del usuario. En desarrollo, sin las claves de Supabase, se entra sin iniciar sesión con la empresa de `EMPRESA_DESARROLLO_ID` del `.env` de `Aplicación/`.

El detalle está en el diagrama de componentes y en los diagramas de secuencia de [JOA-06](<Fase 2/Evidencias Proyecto/Evidencias de documentación/JOA-06_Diagramas_UML.md>).

## Instrucciones para ejecutar localmente

### Requisitos

- Node.js 24 o superior (versión usada por el equipo: 24)
- npm (se instala junto con Node.js)
- Git

### Instalación

1. Clonar el repositorio (se recomienda una carpeta corta y fuera de OneDrive, por ejemplo `C:\Proyectos`; en Windows, las rutas muy largas dan el error "Filename too long") y entrar a la carpeta de la aplicación. **Todos los comandos siguientes se ejecutan desde `Aplicación`.**

   ```bash
   git clone https://github.com/josemarcelovg/capstone-2026-002D-equipo09.git
   cd "capstone-2026-002D-equipo09/Fase 2/Evidencias Proyecto/Evidencias de sistema/Aplicación"
   ```

2. Instalar las dependencias (también genera el cliente de Prisma a partir de `Aplicación/prisma/schema.prisma`):

   ```bash
   npm install
   ```

3. Crear el archivo de variables de entorno a partir del ejemplo, en la misma carpeta `Aplicación`:

   ```bash
   cp .env.example .env
   ```

   Cómo obtener los valores está en [JOS-02](<Fase 2/Evidencias Proyecto/Evidencias de documentación/JOS-02_Configuracion_Base_de_Datos.md>). El archivo `.env` nunca se sube al repositorio.

4. Preparar la base de datos (Supabase + Prisma), con el `.env` completo:

   ```bash
   npm run db:deploy     # aplica las migraciones de Base de datos/migrations
   npm run db:seed       # carga las empresas y vehículos ficticios (Aplicación/prisma/seed.ts)
   npm run db:comprobar  # comprueba que todo funcione
   ```

5. Para usar el inicio de sesión, completar `NEXT_PUBLIC_SUPABASE_URL` y `NEXT_PUBLIC_SUPABASE_ANON_KEY`, y crear las cuentas de prueba y sus perfiles como indica [SIM-02](<Fase 2/Evidencias Proyecto/Evidencias de documentación/SIM-02_Inicio_de_Sesion.md>), sección 5. Sin esas dos variables, en desarrollo se entra directo con la empresa de `EMPRESA_DESARROLLO_ID`.

### Ejecución

| Comando | Para qué sirve |
|---|---|
| `npm run dev` | Inicia el servidor de desarrollo |
| `npm run build` | Compila la aplicación para producción |
| `npm run start` | Ejecuta la versión compilada |
| `npm run lint` | Revisa el código con ESLint |
| `npm test` | Ejecuta las pruebas automáticas unitarias |
| `npm run test:integracion` | Ejecuta las pruebas de integración con la base de datos y Supabase. Usa el `.env` y necesita `npm run dev` corriendo en otra terminal ([SIM-04](<Fase 2/Evidencias Proyecto/Evidencias de documentación/SIM-04_Plan_de_Pruebas.md>), sección 6.6) |
| `npm run test:rendimiento` | Ejecuta las pruebas de rendimiento con la base de datos: el listado, la búsqueda y los filtros con 100 vehículos, y el proceso diario de avisos. Usa el `.env` ([SIM-04](<Fase 2/Evidencias Proyecto/Evidencias de documentación/SIM-04_Plan_de_Pruebas.md>), sección 6.5) |

Con `npm run dev`, abrir http://localhost:3000 en el navegador.

> ⚠️ Usar la dirección `localhost` y no la que aparece como "Network": Next.js bloquea esa dirección en modo desarrollo y la página se ve vacía.

### Ejecutar con Docker (sin claves de Supabase)

Requiere [Docker Desktop](https://www.docker.com/products/docker-desktop/). Desde la carpeta `Aplicación`:

```bash
docker compose up --build
```

Levanta la aplicación y una base de datos PostgreSQL local con los datos de prueba. En Docker no se inicia sesión: se trabaja con la empresa de `EMPRESA_DESARROLLO_ID` (SIM-02). Abrir http://localhost:3000. Detalles y problemas frecuentes: [JOS-05](<Fase 2/Evidencias Proyecto/Evidencias de documentación/JOS-05_Entorno_Docker.md>).

### Estructura del repositorio

En la raíz están las carpetas de cada fase, este README y `.github/workflows/`, con la GitHub Action que prueba la aplicación y la publica en Vercel ([SIM-10](<Fase 2/Evidencias Proyecto/Evidencias de documentación/SIM-10_Despliegue_Vercel.md>)).

| Carpeta | Contenido |
|---|---|
| `Fase 1/` | Evidencias individuales y grupales de la Fase 1 |
| `Fase 2/Evidencias Individuales/` | Diarios de reflexión y autoevaluaciones de la Fase 2 de cada integrante |
| `Fase 2/Evidencias Grupales/` | Guía 2.4, Informe Final del Proyecto APT (guía 2.6) y planilla de evaluación del avance |
| `Fase 2/Evidencias Proyecto/` | `Presentación Proyecto.pptx`, la presentación de la Evaluación Final |
| `Fase 2/Evidencias Proyecto/Evidencias de documentación/` | Documentos del proyecto (tabla de abajo) |
| `Fase 2/Evidencias Proyecto/Evidencias de sistema/` | El sistema: `Aplicación` y `Base de datos` |
| `Fase 3/` | Evidencias individuales y grupales de la Fase 3 |

Dentro de `Evidencias de sistema`:

| Carpeta | Contenido |
|---|---|
| `Aplicación/src/app/` | Páginas y rutas de la aplicación |
| `Aplicación/src/lib/` | Reglas de validación y acceso a datos |
| `Aplicación/public/` | Imágenes y archivos estáticos |
| `Aplicación/tests/` | Pruebas automáticas: unitarias en la carpeta, de integración en `tests/integracion/` y de rendimiento en `tests/rendimiento/` |
| `Aplicación/prisma/` | Modelo de datos (`schema.prisma`), datos de prueba (`seed.ts`) y comprobación de la conexión (`comprobar.ts`) |
| `Aplicación/Capturas/` | Capturas de pantalla de la aplicación |
| `Aplicación/` (raíz) | `Dockerfile`, `compose.yaml`, `.env.example` y configuración del proyecto |
| `Base de datos/` | Scripts SQL de las migraciones (`migrations/`) y de los perfiles de prueba (`perfiles-prueba.sql`) |

## Integrantes del equipo y roles

| Integrante | Rol |
|---|---|
| Simón Jofré | Scrum Master |
| Joaquín Orellana | Product Owner |
| José Vargas | Developer |

Los tres participan en análisis, diseño, desarrollo, pruebas y documentación.

## Metodología de trabajo

Usamos Scrum, adaptado a un equipo de tres personas y a un plazo fijo, con sprints de 2 semanas: planificación al inicio, reunión semanal de seguimiento y, al cierre, revisión de lo terminado y retrospectiva. El proyecto avanza por etapas (validación del problema, requisitos, evaluación técnica, diseño, construcción por módulos, y al final pruebas, documentación y presentación), y antes de programar cada módulo el Product Owner escribe sus reglas y criterios de aceptación. La justificación completa, con los sprints realizados y las mejoras de las retrospectivas, está en la sección 5 de la [Guía 1.5](<Fase 1/Evidencias Grupales/1.5_GuiaEstudiante_Fase 1_Definicion Proyecto APT (Español).docx>).

### Por qué elegimos Scrum

- **Los requisitos no están cerrados desde el inicio.** Varias reglas de los módulos (plazos de los avisos, campos de conductores y documentos, jornadas de los turnos) se irán definiendo y validando durante el proyecto. Un método por etapas permite ajustarlas sin rehacer todo, cosa que una metodología en cascada no facilita.
- **Hay que entregar valor por partes.** El producto se construye en etapas que ya se pueden usar y mostrar: primero inicio de sesión y vehículos, luego conductores, documentos, avisos y turnos, y al final el módulo opcional de ingresos.
- **El plazo es fijo y puede cambiar.** En la revisión del 28-10-2026 la entrega final pasó de la semana 18 a la 15 y se pidió vincular el conductor al vehículo. Como el backlog está priorizado, solo hubo que reordenarlo: se agregó el conductor asignado (PB-24) y los turnos quedaron como trabajo futuro.
- **Los roles calzan con el equipo.** Un Product Owner que prioriza, un Scrum Master que organiza el trabajo y un Developer, con los tres participando en todas las etapas.

**Por qué no otra metodología:** cascada exige cerrar los requisitos antes de diseñar y programar, y aquí se definieron durante el proyecto; Kanban trabaja en flujo continuo, sin iteraciones con fecha, y necesitábamos entregas fijas y revisiones cada 2 semanas. De Kanban sí tomamos el tablero de tareas.

### Cómo la aplicamos

- **Artefactos:** [Product Vision](<Fase 2/Evidencias Proyecto/Evidencias de documentación/JOA-04_Product_Vision.md>), [Product Backlog](<Fase 2/Evidencias Proyecto/Evidencias de documentación/JOA-08_Product_Backlog.md>) priorizado por el Product Owner, [Definition of Done](<Fase 2/Evidencias Proyecto/Evidencias de documentación/SIM-05_Definition_of_Done.md>) acordada por el equipo, y [Sprint Backlog y retrospectivas](<Fase 2/Evidencias Proyecto/Evidencias de documentación/SIM-06_Sprint_Backlog_y_Retrospectivas.md>) de cada iteración (SIM-06).
- **Seguimiento:** un tablero en GitHub Projects con las tareas de cada integrante, sus responsables y criterios de aceptación, en estados pendiente, en curso y terminado. Se revisa en una reunión semanal.
- **Revisión del trabajo:** cada tarea se hace en su propia rama y se une a `main` mediante un pull request revisado por otro integrante.
- **Duración de los sprints:** los sprints duran 2 semanas, igual que las iteraciones del tablero (acordado el 27-10-2026, SIM-06). Cada tarea se estima con tallas XS a XL al planificar la iteración.

## Documentación del proyecto

| Documento | Contenido |
|---|---|
| [JOA-01 Reglas del módulo de vehículos](<Fase 2/Evidencias Proyecto/Evidencias de documentación/JOA-01_Reglas_Modulo_Vehiculos.md>) | Alcance, campos, permisos y criterios de aceptación de la primera entrega |
| [JOA-03 Validación de la primera entrega](<Fase 2/Evidencias Proyecto/Evidencias de documentación/JOA-03_Validacion_Primera_Entrega.md>) | Guion de la demostración, estado de cada criterio de aceptación y pendientes de la primera entrega |
| [JOA-04 Product Vision](<Fase 2/Evidencias Proyecto/Evidencias de documentación/JOA-04_Product_Vision.md>) | Visión, usuarios, objetivos y hoja de ruta |
| [JOA-05 Requisitos no funcionales](<Fase 2/Evidencias Proyecto/Evidencias de documentación/JOA-05_Requisitos_No_Funcionales.md>) | Seguridad, rendimiento, usabilidad, compatibilidad y disponibilidad |
| [JOA-06 Diagramas UML](<Fase 2/Evidencias Proyecto/Evidencias de documentación/JOA-06_Diagramas_UML.md>) | Casos de uso, secuencia, clases y componentes |
| [JOA-07 Innovación](<Fase 2/Evidencias Proyecto/Evidencias de documentación/JOA-07_Innovacion.md>) | Problema, alternativas existentes y aporte de MicroLogist |
| [JOA-08 Product Backlog](<Fase 2/Evidencias Proyecto/Evidencias de documentación/JOA-08_Product_Backlog.md>) | Historias de usuario priorizadas con sus criterios de aceptación |
| [JOA-09 Reglas del módulo de conductores](<Fase 2/Evidencias Proyecto/Evidencias de documentación/JOA-09_Reglas_Modulo_Conductores.md>) | Campos, formatos de RUT y teléfono, mensajes y criterios de aceptación de PB-08 a PB-10 |
| [JOA-10 Reglas del módulo de documentos](<Fase 2/Evidencias Proyecto/Evidencias de documentación/JOA-10_Reglas_Modulo_Documentos.md>) | Tipos y dueño, estado (vigente, por vencer, vencido) en hora de Chile, mensajes y criterios de aceptación de PB-11 a PB-13 |
| [JOA-13 Reglas de las alertas de vencimiento](<Fase 2/Evidencias Proyecto/Evidencias de documentación/JOA-13_Reglas_Alertas_Vencimiento.md>) | Plazos (30, 7, 1 y 0 días), destinatario, correo diario por empresa con Resend, registro de envíos, reintentos y criterios de aceptación de PB-15 y PB-16 |
| [JOA-14 Reglas del módulo de turnos](<Fase 2/Evidencias Proyecto/Evidencias de documentación/JOA-14_Reglas_Modulo_Turnos.md>) | Jornadas, sin duplicados por fecha y jornada, anular con motivo, vista por día, mensajes y criterios de aceptación de PB-17 a PB-19 |
| [JOA-19 Validación de la entrega final](<Fase 2/Evidencias Proyecto/Evidencias de documentación/JOA-19_Guion_Entrega_Final.md>) | Estado del alcance de la semana 15, preparación, guion de la demostración con los criterios de cada paso y matriz de validación |
| [JOA-50 Reglas del resumen de la flota](<Fase 2/Evidencias Proyecto/Evidencias de documentación/JOA-50_Reglas_Resumen_Flota.md>) | Pantalla de inicio con los vehículos por estado y los documentos vencidos y por vencer, a qué listado lleva cada número y criterios de aceptación de PB-20 |
| [JOA-56 Reglas del módulo de ingresos](<Fase 2/Evidencias Proyecto/Evidencias de documentación/JOA-56_Reglas_Modulo_Ingresos.md>) | Módulo opcional de ingresos. Retirado de la aplicación el 09-12-2026 por decisión del equipo; la tabla queda en la base sin uso |
| [JOA-57 Carga masiva y reporte para clientes](<Fase 2/Evidencias Proyecto/Evidencias de documentación/JOA-57_Carga_Masiva_y_Reporte_para_Clientes.md>) | Cargar vehículos desde Excel y el reporte de documentos de un vehículo para acreditarlo ante un cliente, a partir de la prueba con usuarios |
| [JOA-58 Historial de mantenciones](<Fase 2/Evidencias Proyecto/Evidencias de documentación/JOA-58_Historial_de_Mantenciones.md>) | Mantenciones por vehículo con próxima mantención por fecha o kilómetros, aviso en Inicio y lo gastado |
| [JOA-59 Arreglos de la tercera ronda](<Fase 2/Evidencias Proyecto/Evidencias de documentación/JOA-59_Arreglos_Tercera_Ronda.md>) | Correo de soporte, documentos que faltan, carga de conductores desde Excel y registro parcial de planillas |
| [JOS-02 Configuración de la base de datos](<Fase 2/Evidencias Proyecto/Evidencias de documentación/JOS-02_Configuracion_Base_de_Datos.md>) | Supabase, Prisma, migraciones y datos de prueba |
| [JOS-04 Modelo de datos](<Fase 2/Evidencias Proyecto/Evidencias de documentación/JOS-04_Modelo_de_Datos.md>) | Diagrama entidad-relación, diccionario de datos y separación entre empresas |
| [JOS-05 Entorno Docker](<Fase 2/Evidencias Proyecto/Evidencias de documentación/JOS-05_Entorno_Docker.md>) | Levantar la aplicación con una base de datos local, sin claves de Supabase |
| [JOS-06 Manual técnico](<Fase 2/Evidencias Proyecto/Evidencias de documentación/JOS-06_Manual_Tecnico.md>) | Arquitectura, código, configuración, base de datos, despliegue y operación |
| [JOS-29 Pruebas del módulo de ingresos](<Fase 2/Evidencias Proyecto/Evidencias de documentación/JOS-29_Pruebas_Modulo_Ingresos.md>) | Los 8 criterios de JOA-56 probados con dos empresas ficticias y una nueva, y los errores ERR-05 y ERR-06 |
| [SIM-02 Inicio de sesión](<Fase 2/Evidencias Proyecto/Evidencias de documentación/SIM-02_Inicio_de_Sesion.md>) | Inicio y cierre de sesión con Supabase Auth, decisiones y configuración |
| [SIM-03 Pruebas de la primera entrega](<Fase 2/Evidencias Proyecto/Evidencias de documentación/SIM-03_Pruebas_Primera_Entrega.md>) | Criterios 7.1 a 7.14 de JOA-01 probados con dos empresas ficticias, con verificación en la base de datos |
| [SIM-04 Plan de pruebas](<Fase 2/Evidencias Proyecto/Evidencias de documentación/SIM-04_Plan_de_Pruebas.md>) | Tipos de prueba (incluida la integración), casos con identificador, relación con JOA-05, calendario y estado de cada caso |
| [SIM-05 Definition of Done](<Fase 2/Evidencias Proyecto/Evidencias de documentación/SIM-05_Definition_of_Done.md>) | Condiciones para dar una tarea por terminada |
| [SIM-06 Sprint Backlog y retrospectivas](<Fase 2/Evidencias Proyecto/Evidencias de documentación/SIM-06_Sprint_Backlog_y_Retrospectivas.md>) | Tareas de cada iteración, datos para las retrospectivas y acciones de mejora |
| [SIM-08 Pruebas de conductores](<Fase 2/Evidencias Proyecto/Evidencias de documentación/SIM-08_Pruebas_Conductores.md>) | Los 14 criterios de JOA-09 probados con las dos empresas ficticias y su verificación en la base de datos |
| [SIM-10 Despliegue en Vercel](<Fase 2/Evidencias Proyecto/Evidencias de documentación/SIM-10_Despliegue_Vercel.md>) | Pasos para publicar la aplicación con GitHub Actions y un proyecto de Supabase de producción, secretos, variables y comprobaciones después de desplegar |
| [SIM-11 Alertas por correo](<Fase 2/Evidencias Proyecto/Evidencias de documentación/SIM-11_Alertas_por_Correo.md>) | Proceso diario de avisos con Resend y Vercel Cron, configuración, cómo probarlo a mano y límites del MVP |
| [SIM-12 Pruebas de documentos, empresa y conductor asignado](<Fase 2/Evidencias Proyecto/Evidencias de documentación/SIM-12_Pruebas_Documentos_Empresa_y_Conductor.md>) | Criterios de documentos, datos de la empresa y conductor asignado probados con las dos empresas ficticias |
| [SIM-13 Casos pendientes de la primera entrega](<Fase 2/Evidencias Proyecto/Evidencias de documentación/SIM-13_Casos_Pendientes_Primera_Entrega.md>) | Casos de SIM-04 que seguían pendientes, corrección de ERR-02 y filtros en tablet |
