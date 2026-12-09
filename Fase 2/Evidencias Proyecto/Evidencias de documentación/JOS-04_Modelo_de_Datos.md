# JOS-04 · Modelo de datos: diagrama entidad-relación y diccionario

| | |
|---|---|
| **Tarea** | [JOS-04] Documentar modelo de datos: DER y diccionario |
| **Responsable** | José Vargas (Developer) |
| **Revisión** | Joaquín Orellana (coherencia con JOA-06 y JOA-08) |
| **Estado** | Aprobado por el equipo; implementado. `ingreso` está construido en un PR aparte (JOA-56) que se integra cuando SIM-16 tenga sus sesiones |
| **Fecha** | 16-10-2026 (actualizado el 21-11-2026) |

Este documento describe la base de datos de MicroLogist: qué tablas tiene, cómo se relacionan, qué guarda cada columna y cómo se separan los datos entre empresas. Se basa en las reglas de [JOA-01](JOA-01_Reglas_Modulo_Vehiculos.md), en el diagrama de clases de [JOA-06](JOA-06_Diagramas_UML.md) (sección 3) y en el [Product Backlog](JOA-08_Product_Backlog.md).

---

## 1. Cómo leer este documento

El modelo tiene dos partes:

| Parte | Tablas | Estado |
|---|---|---|
| **Implementada** | `empresa`, `usuario`, `vehiculo`, `conductor`, `documento`, `aviso_enviado`, `turno` | Es exactamente lo que hay en `Aplicación/prisma/schema.prisma`. Las tres primeras vienen de la migración inicial (JOS-02); `conductor`, de la migración `conductores` (JOS-09); `documento`, de la migración `documentos`; `aviso_enviado`, de la migración `avisos` (SIM-11); `turno`, de la migración `turnos` (JOS-19). |
| **Construida en un PR aparte** | `ingreso` | Módulo opcional de ingresos, con las reglas de [JOA-56](JOA-56_Reglas_Modulo_Ingresos.md) y la migración `ingresos`. Se integra a `main` cuando la prueba con usuarios (SIM-16) tenga sus sesiones. |

Convenciones:

- **Nombres:** en la base de datos, tablas y columnas en snake_case y en singular (`capacidad_pasajeros`). En el código, en camelCase (`capacidadPasajeros`), igual que en el diagrama de clases de JOA-06.
- **Identificadores:** todas las tablas usan `id` de tipo `uuid`. Lo genera la aplicación al crear el registro, salvo en `usuario`, donde es el id de Supabase Auth.
- **Fechas:** `created_at` y `updated_at` en todas las tablas que se pueden editar, con zona horaria (`timestamptz`). Las fechas sin hora (vencimientos, turnos, ingresos) son `date` y se interpretan en hora de Chile (`America/Santiago`) **[POR CONFIRMAR]** (JOA-08, PB-12).
- **Nada se elimina:** las relaciones usan `ON DELETE RESTRICT`. Los registros se desactivan o se anulan en vez de borrarse (JOA-01, sección 3.2).

---

## 2. Diagrama entidad-relación

Los diagramas están en [Mermaid](https://mermaid.js.org/), como los de JOA-06: GitHub los dibuja al abrir el archivo. Los largos de texto, los valores permitidos y los demás detalles están en el diccionario (sección 3).

Claves: **PK** = clave primaria, **FK** = clave foránea, **UK** = única.

### 2.1 Modelo implementado (primera entrega)

```mermaid
erDiagram
    empresa ||--o{ usuario : "tiene"
    empresa ||--o{ vehiculo : "registra"

    empresa {
        uuid id PK
        varchar nombre
        varchar rut UK "opcional"
        varchar email_contacto "recibe los avisos"
        varchar telefono "opcional"
        timestamptz created_at
        timestamptz updated_at
    }
    usuario {
        uuid id PK "id de Supabase Auth"
        uuid empresa_id FK
        varchar nombre
        varchar email UK
        rol rol
        timestamptz created_at
    }
    vehiculo {
        uuid id PK
        uuid empresa_id FK "única con patente"
        varchar patente "normalizada, única por empresa"
        tipo_vehiculo tipo
        varchar marca
        varchar modelo
        smallint anio
        smallint capacidad_pasajeros
        varchar numero_interno "opcional"
        varchar color "opcional"
        estado_vehiculo estado
        varchar observaciones "opcional"
        timestamptz created_at
        timestamptz updated_at
    }
```

### 2.2 Modelo completo del MVP (propuesta)

Incluye las tablas implementadas (resumidas) y las propuestas. `ingreso` pertenece al módulo opcional (JOA-08, sección 6).

```mermaid
erDiagram
    empresa ||--o{ usuario : "tiene"
    empresa ||--o{ vehiculo : "registra"
    empresa ||--o{ conductor : "registra"
    empresa ||--o{ documento : "controla"
    empresa ||--o{ turno : "programa"
    empresa ||--o{ aviso_enviado : "recibe"
    empresa ||--o{ ingreso : "registra"
    vehiculo |o--o{ documento : "tiene"
    conductor |o--o{ documento : "tiene"
    conductor |o--o{ vehiculo : "es el conductor asignado de"
    vehiculo ||--o{ turno : "se usa en"
    conductor ||--o{ turno : "maneja en"
    documento ||--o{ aviso_enviado : "genera"
    vehiculo |o--o{ ingreso : "asociado a"

    empresa {
        uuid id PK
        varchar nombre
        varchar email_contacto
        boolean modulo_ingresos
    }
    usuario {
        uuid id PK
        uuid empresa_id FK
        rol rol
    }
    vehiculo {
        uuid id PK
        uuid empresa_id FK
        varchar patente
        estado_vehiculo estado
        uuid conductor_id FK "conductor asignado, opcional"
    }
    conductor {
        uuid id PK
        uuid empresa_id FK
        varchar nombre
        varchar rut "única por empresa"
        varchar telefono
        varchar email "opcional"
        boolean activo
        timestamptz created_at
        timestamptz updated_at
    }
    documento {
        uuid id PK
        uuid empresa_id FK
        tipo_documento tipo
        varchar descripcion "opcional"
        uuid vehiculo_id FK "o conductor_id, nunca ambos"
        uuid conductor_id FK "o vehiculo_id, nunca ambos"
        date fecha_vencimiento
        varchar observaciones "opcional"
        timestamptz created_at
        timestamptz updated_at
    }
    turno {
        uuid id PK
        uuid empresa_id FK
        date fecha
        jornada jornada
        uuid vehiculo_id FK
        uuid conductor_id FK
        boolean anulado
        varchar motivo_anulacion "opcional, solo si está anulado"
        timestamptz created_at
        timestamptz updated_at
    }
    aviso_enviado {
        uuid id PK
        uuid empresa_id FK
        uuid documento_id FK
        date fecha_vencimiento "la del documento al avisar"
        smallint dias_anticipacion
        varchar destinatario
        estado_aviso estado
        timestamptz enviado_en
    }
    ingreso {
        uuid id PK
        uuid empresa_id FK
        date fecha
        integer monto "pesos, mayor que cero"
        uuid vehiculo_id FK "opcional"
        varchar descripcion "opcional"
        boolean anulado
        timestamptz created_at
        timestamptz updated_at
    }
```

---

## 3. Diccionario de datos

Columnas: **Obl.** = obligatorio (`NOT NULL`). Las reglas de formato que valida la aplicación con Zod se indican como "(Zod)"; el resto lo asegura la base de datos.

### 3.1 `empresa` · implementada

Cada empresa de transporte. Todos los demás datos cuelgan de ella (JOA-01, sección 2.1).

| Columna | Tipo | Obl. | Restricciones y reglas |
|---|---|---|---|
| `id` | `uuid` | Sí | PK. |
| `nombre` | `varchar(100)` | Sí | Nombre de fantasía o razón social. 2 a 100 caracteres (Zod, cuando exista el formulario de PB-14). |
| `rut` | `varchar(12)` | No | Único si se ingresa. RUT chileno con dígito verificador. Es opcional (PB-14). |
| `email_contacto` | `varchar(254)` | Sí | Correo que recibe los avisos de vencimiento (JOA-13). |
| `telefono` | `varchar(20)` | No | Solo contacto; no se usa para avisos. |
| `modulo_ingresos` | `boolean` | Sí | Activa el módulo de ingresos (PB-21). Por defecto `false` ([JOA-56](JOA-56_Reglas_Modulo_Ingresos.md)). Migración `20261206120000_ingresos`. |
| `created_at` | `timestamptz` | Sí | Por defecto, la fecha y hora actual. |
| `updated_at` | `timestamptz` | Sí | Lo actualiza la aplicación en cada cambio. |

### 3.2 `usuario` · implementada

Perfil de quien inicia sesión. La contraseña no está aquí: la maneja Supabase Auth.

| Columna | Tipo | Obl. | Restricciones y reglas |
|---|---|---|---|
| `id` | `uuid` | Sí | PK. Es el mismo id del usuario en Supabase Auth (`auth.users.id`). |
| `empresa_id` | `uuid` | Sí | FK a `empresa`. Un usuario pertenece a una sola empresa. Con índice. |
| `nombre` | `varchar(100)` | Sí | 2 a 100 caracteres. |
| `email` | `varchar(254)` | Sí | Único en todo el sistema. Lo gestiona Supabase Auth. |
| `rol` | `rol` | Sí | Por defecto `admin`, el único rol del MVP. |
| `created_at` | `timestamptz` | Sí | Por defecto, la fecha y hora actual. |

### 3.3 `vehiculo` · implementada

| Columna | Tipo | Obl. | Restricciones y reglas |
|---|---|---|---|
| `id` | `uuid` | Sí | PK. |
| `empresa_id` | `uuid` | Sí | FK a `empresa`. Lo asigna el servidor desde la sesión, nunca el formulario. |
| `patente` | `varchar(6)` | Sí | Se guarda normalizada: mayúsculas, sin espacios, guiones ni puntos. Formato `BBCD12` o `AB1234` (Zod). **Única dentro de la empresa** junto con `empresa_id`, incluidos los inactivos. |
| `tipo` | `tipo_vehiculo` | Sí | Ver sección 3.9. |
| `marca` | `varchar(50)` | Sí | 2 a 50 caracteres (Zod). |
| `modelo` | `varchar(50)` | Sí | 1 a 50 caracteres (Zod). |
| `anio` | `smallint` | Sí | Entre 1980 y el año actual + 1 (Zod). |
| `capacidad_pasajeros` | `smallint` | Sí | 1 a 100 asientos, sin contar al conductor (Zod). |
| `numero_interno` | `varchar(20)` | No | Número de máquina que usa la empresa. |
| `color` | `varchar(30)` | No | |
| `estado` | `estado_vehiculo` | Sí | Por defecto `activo`. Pasar a o desde `inactivo` solo con el botón de desactivar o reactivar. |
| `observaciones` | `varchar(500)` | No | |
| `conductor_id` | `uuid` | No | Conductor asignado, sin fecha ni jornada (PB-24). FK compuesta `(conductor_id, empresa_id)` a `conductor`. Solo un conductor activo de la empresa (acceso a datos). Un conductor puede estar asignado a varios vehículos; al desactivarlo, sus vehículos quedan con `null` (JOA-08, PB-24). Con índice. Migración `20261104042704_conductor_asignado`. |
| `created_at`, `updated_at` | `timestamptz` | Sí | Como en `empresa`. |

Restricciones únicas: `(empresa_id, patente)` y `(id, empresa_id)`. Esta última se agregó con la tabla `documento` y permite las claves foráneas compuestas de la sección 4.

### 3.4 `conductor` · implementada en JOS-09 (PB-08 a PB-10)

El conductor es un registro, no una cuenta: no inicia sesión (JOA-01, sección 2.1). Las reglas de los campos están en [JOA-09](JOA-09_Reglas_Modulo_Conductores.md).

| Columna | Tipo | Obl. | Restricciones y reglas |
|---|---|---|---|
| `id` | `uuid` | Sí | PK. |
| `empresa_id` | `uuid` | Sí | FK a `empresa`. |
| `nombre` | `varchar(100)` | Sí | 2 a 100 caracteres, con los espacios normalizados. |
| `rut` | `varchar(10)` | Sí | Normalizado como `12345678-9` (sin puntos, `K` mayúscula), con dígito verificador válido (Zod). **Único dentro de la empresa**, incluidos los inactivos; otra empresa sí puede tenerlo (JOA-09, sección 2). |
| `telefono` | `varchar(12)` | Sí | Normalizado como `+56` seguido de 9 dígitos (JOA-09, sección 3.2). |
| `email` | `varchar(254)` | No | Se guarda en minúsculas (JOS-10). No se usa para avisos: estos van al correo de la empresa ([JOA-13](JOA-13_Reglas_Alertas_Vencimiento.md)). |
| `activo` | `boolean` | Sí | Por defecto `true`. Un conductor inactivo no aparece en el listado por defecto ni se asigna a turnos nuevos (PB-10). |
| `created_at`, `updated_at` | `timestamptz` | Sí | |

Restricciones únicas: `(empresa_id, rut)` y `(id, empresa_id)`.

### 3.5 `documento` · implementada (PB-11 a PB-13)

Un documento pertenece a un vehículo **o** a un conductor, nunca a ambos (nota del diagrama de clases de JOA-06). Las reglas de los campos están en [JOA-10](JOA-10_Reglas_Modulo_Documentos.md) y la migración es `20261103231748_documentos`.

| Columna | Tipo | Obl. | Restricciones y reglas |
|---|---|---|---|
| `id` | `uuid` | Sí | PK. |
| `empresa_id` | `uuid` | Sí | FK a `empresa`. |
| `tipo` | `tipo_documento` | Sí | Ver sección 3.9. |
| `descripcion` | `varchar(100)` | No | Obligatoria cuando `tipo` es `otro` (JOA-10, sección 2). |
| `vehiculo_id` | `uuid` | No | FK compuesta `(vehiculo_id, empresa_id)` a `vehiculo`. |
| `conductor_id` | `uuid` | No | FK compuesta `(conductor_id, empresa_id)` a `conductor`. |
| `fecha_vencimiento` | `date` | Sí | |
| `observaciones` | `varchar(500)` | No | |
| `created_at`, `updated_at` | `timestamptz` | Sí | |

Reglas (restricciones `CHECK` agregadas a mano en la migración, porque Prisma no las maneja):

1. Exactamente uno de `vehiculo_id` o `conductor_id` tiene valor (`documento_un_dueno_check`).
2. `revision_tecnica`, `soap` y `permiso_circulacion` solo para vehículos; `licencia_conducir` solo para conductores; `otro` para ambos (`documento_tipo_dueno_check`).
3. `descripcion` tiene valor cuando `tipo` es `otro` (`documento_descripcion_otro_check`).

Un documento por dueño y tipo (JOA-10, sección 2): índices únicos parciales `(vehiculo_id, tipo)` y `(conductor_id, tipo)` con `WHERE tipo <> 'otro'`. Se declaran en `schema.prisma` con la opción `partialIndexes` de Prisma, así que una migración futura no los borra.

Otros puntos:

- **El estado no se guarda:** vigente, por vencer o vencido se calcula con `fecha_vencimiento` y la fecha de hoy en Chile. "Por vencer" es 30 días o menos (JOA-10; `src/lib/documentos.ts`).
- **Renovar es editar la fecha** (PB-13). Sin historial ni archivo adjunto en el MVP (JOA-10, sección 2).
- **No se elimina**, y los vehículos y conductores con documentos tampoco se pueden borrar (claves foráneas `ON DELETE RESTRICT`).
- Índice `(empresa_id, fecha_vencimiento)` para el listado general y para el proceso de avisos; índices `(vehiculo_id)` y `(conductor_id)` para la ficha de cada uno.

Restricción única adicional: `(id, empresa_id)`.

### 3.6 `turno` · implementada en JOS-19 (PB-17 a PB-19)

Un vehículo y un conductor asignados a una fecha y jornada. Las reglas están en [JOA-14](JOA-14_Reglas_Modulo_Turnos.md) y la migración es `20261121203605_turnos`.

| Columna | Tipo | Obl. | Restricciones y reglas |
|---|---|---|---|
| `id` | `uuid` | Sí | PK. |
| `empresa_id` | `uuid` | Sí | FK a `empresa`. Lo asigna el servidor desde la sesión, nunca el formulario. |
| `fecha` | `date` | Sí | Al crear, entre hoy y hoy + 60 días en hora de Chile (Zod, `src/lib/turnos.ts`). |
| `jornada` | `jornada` | Sí | Ver sección 3.9. |
| `vehiculo_id` | `uuid` | Sí | FK compuesta `(vehiculo_id, empresa_id)` a `vehiculo`. Al elegirlo, debe estar activo: ni en mantención ni inactivo (acceso a datos, JOA-14). |
| `conductor_id` | `uuid` | Sí | FK compuesta `(conductor_id, empresa_id)` a `conductor`. Al elegirlo, debe estar activo. |
| `anulado` | `boolean` | Sí | Por defecto `false`. Anular marca el turno en vez de borrarlo (JOA-14). |
| `motivo_anulacion` | `varchar(200)` | No | Solo en un turno anulado, con una regla CHECK en la migración (`turno_motivo_anulacion_check`). |
| `created_at`, `updated_at` | `timestamptz` | Sí | |

- Un vehículo o un conductor no puede estar en dos turnos de la misma fecha y jornada (JOA-14). Lo aseguran dos índices únicos parciales, `(vehiculo_id, fecha, jornada)` y `(conductor_id, fecha, jornada)`, con `WHERE NOT anulado`: los anulados no cuentan, así que anular libera el vehículo y el conductor. Se declaran en `schema.prisma` con la opción `partialIndexes`, como los de `documento`.
- Que el vehículo y el conductor estén activos lo revisa la aplicación, no la base: si después uno pasa a mantención o se desactiva, sus turnos se mantienen y se muestran con un aviso (JOA-14, sección 2).
- Índice `(empresa_id, fecha)` para ver los turnos de un día (PB-18). RLS activado, como las demás tablas.
- El seed carga turnos de ejemplo en las dos empresas, de ayer a 3 días más: uno anulado con otro en su lugar, uno con un vehículo en mantención y otro con un conductor inactivo.

### 3.7 `aviso_enviado` · implementada en SIM-11 (PB-15 y PB-16)

Registro de los correos de aviso. Corresponde a la clase `AvisoEnviado` de JOA-06 y al "registro de correos" de la tarea. Las reglas de los avisos están en [JOA-13](JOA-13_Reglas_Alertas_Vencimiento.md); el proceso que llena esta tabla, en `src/lib/avisos-datos.ts`.

| Columna | Tipo | Obl. | Restricciones y reglas |
|---|---|---|---|
| `id` | `uuid` | Sí | PK. |
| `empresa_id` | `uuid` | Sí | FK a `empresa`. |
| `documento_id` | `uuid` | Sí | FK compuesta `(documento_id, empresa_id)` a `documento`. |
| `fecha_vencimiento` | `date` | Sí | La que tenía el documento al enviar el aviso. Si el documento se renueva, los avisos de la fecha nueva se cuentan aparte (PB-13). |
| `dias_anticipacion` | `smallint` | Sí | 30, 7, 1 o 0 (el día del vencimiento), con una regla CHECK en la migración (JOA-13, sección 2). |
| `destinatario` | `varchar(254)` | Sí | El correo de contacto de la empresa al que se envió, para poder revisarlo después. |
| `estado` | `estado_aviso` | Sí | `enviado` o `fallido`. Los fallidos se reintentan al día siguiente (PB-16). |
| `enviado_en` | `timestamptz` | Sí | Fecha y hora del último intento. |

Restricción única: `(documento_id, fecha_vencimiento, dias_anticipacion)`. El proceso registra cada aviso como `fallido` **antes** de enviar el correo y lo marca `enviado` al terminar, así que el mismo aviso no se envía dos veces (PB-16), aunque el proceso diario se ejecute de nuevo o dos veces a la vez. Índice `(empresa_id)`. RLS activado, como las demás tablas.

### 3.8 `ingreso` · módulo opcional (PB-21 a PB-23, [JOA-56](JOA-56_Reglas_Modulo_Ingresos.md))

**Sin uso desde el 09-12-2026:** el equipo quitó el módulo de la aplicación. La tabla y la columna `empresa.modulo_ingresos` se conservan, sin migración que las borre, para no perder datos.

| Columna | Tipo | Obl. | Restricciones y reglas |
|---|---|---|---|
| `id` | `uuid` | Sí | PK. |
| `empresa_id` | `uuid` | Sí | FK a `empresa`. |
| `fecha` | `date` | Sí | |
| `monto` | `integer` | Sí | Pesos chilenos, sin decimales. `CHECK (monto > 0)` (PB-22). |
| `vehiculo_id` | `uuid` | No | FK compuesta `(vehiculo_id, empresa_id)` a `vehiculo`: el vehículo es opcional y de la misma empresa (JOA-56). |
| `descripcion` | `varchar(200)` | No | Por ejemplo, el servicio realizado. |
| `anulado` | `boolean` | Sí | Por defecto `false`. Anular en vez de borrar (PB-22). |
| `created_at`, `updated_at` | `timestamptz` | Sí | |

Índice `(empresa_id, fecha)` para ver los ingresos de un período (PB-23) e índice `(vehiculo_id)`. RLS activado, como las demás tablas. Migración `20261206120000_ingresos`, en un PR aparte que se integra cuando SIM-16 tenga sus sesiones.

### 3.8.1 `mantencion` · historial de mantenciones ([JOA-58](JOA-58_Historial_de_Mantenciones.md))

| Columna | Tipo | Obl. | Restricciones y reglas |
|---|---|---|---|
| `id` | `uuid` | Sí | PK. |
| `empresa_id` | `uuid` | Sí | FK a `empresa`. |
| `vehiculo_id` | `uuid` | Sí | FK compuesta `(vehiculo_id, empresa_id)` a `vehiculo`: siempre de la misma empresa. |
| `fecha` | `date` | Sí | No posterior a hoy (se valida en la aplicación). |
| `tipo` | `tipo_mantencion` | Sí | `preventiva` o `correctiva`. |
| `descripcion` | `varchar(300)` | Sí | Qué se hizo. |
| `kilometraje` | `integer` | No | Odómetro ese día. `CHECK (>= 0)`. |
| `costo` | `integer` | No | Pesos, sin decimales. `CHECK (>= 0)`. |
| `taller` | `varchar(100)` | No | |
| `proxima_fecha` | `date` | No | `CHECK (proxima_fecha > fecha)`. |
| `proximo_kilometraje` | `integer` | No | `CHECK (>= 0)`; mayor que `kilometraje` (aplicación). |
| `anulada` | `boolean` | Sí | Por defecto `false`. Anular en vez de borrar. |
| `created_at`, `updated_at` | `timestamptz` | Sí | |

Índices `(empresa_id, proxima_fecha)` y `(vehiculo_id, fecha)`. RLS activado. Migración `20261209032000_mantenciones`: se aplica en producción antes de unir su PR (lección de ERR-05).

### 3.9 Valores permitidos (tipos `enum`)

| Tipo | Valores | Estado |
|---|---|---|
| `rol` | `admin` | Implementado |
| `tipo_vehiculo` | `bus`, `minibus`, `van`, `furgon`, `automovil`, `otro` | Implementado |
| `estado_vehiculo` | `activo` (por defecto), `en_mantencion`, `inactivo` | Implementado |
| `tipo_documento` | `revision_tecnica`, `soap`, `permiso_circulacion`, `licencia_conducir`, `otro` | Implementado (JOA-10) |
| `jornada` | `manana`, `tarde`, `noche` | Implementado (JOA-14, JOS-19) |
| `estado_aviso` | `enviado`, `fallido` | Implementado (SIM-11) |
| `tipo_mantencion` | `preventiva`, `correctiva` | Implementado (JOA-58) |

El estado del documento (`vigente`, `por_vencer`, `vencido`) no es un tipo de la base de datos: se calcula (sección 3.5).

---

## 4. Separación de datos entre empresas

MicroLogist guarda los datos de todas las empresas en las mismas tablas. La separación se asegura en cuatro niveles:

1. **Toda tabla con datos de una empresa tiene su propio `empresa_id` obligatorio**, aunque se pudiera deducir por otra relación (por ejemplo, un documento a través de su vehículo). Así la regla es la misma en todas partes: cada consulta filtra por `empresa_id`, sin uniones extra.
2. **La aplicación toma la empresa de la sesión y filtra siempre por ella**, también al buscar por `id` (JOA-01, sección 2.4). Hoy esto está en `src/lib/sesion.ts` y `src/lib/vehiculos-datos.ts` (JOS-03). Un registro de otra empresa responde "no encontrado" (404). El `empresa_id` nunca viene del formulario.
3. **Las referencias entre tablas no pueden cruzar empresas.** Las claves foráneas entre tablas de una empresa son compuestas: por ejemplo, `turno (vehiculo_id, empresa_id)` apunta a `vehiculo (id, empresa_id)`. Un turno de la empresa A no puede usar un vehículo de la empresa B, aunque la aplicación tuviera un error. Por eso cada tabla referenciada tiene `UNIQUE (id, empresa_id)`.
4. **La API pública de Supabase no puede leer las tablas.** Todas tienen *Row Level Security* activado sin políticas (JOS-02, sección 6). La aplicación se conecta con Prisma como dueña de las tablas y no queda sujeta a RLS. Si en el futuro el navegador consultara Supabase directamente, habría que agregar políticas por empresa **[POR CONFIRMAR]**.

Además, las reglas de unicidad son **por empresa**: dos empresas pueden tener la misma patente o el mismo RUT de conductor (JOA-01, criterio 13).

---

## 5. Coherencia con el diagrama de clases de JOA-06

| Clase (JOA-06) | Tabla | Diferencias |
|---|---|---|
| `Empresa` | `empresa` | `modulo_ingresos` (PB-21, JOA-56). |
| `Usuario` | `usuario` | JOA-06 indica `1..*` usuarios por empresa. La base de datos permite `0..*`, porque la empresa se crea antes que su usuario (por ejemplo, en el seed). En uso real siempre habrá al menos uno. |
| `Vehiculo` | `vehiculo` | Ninguna. |
| `Conductor` | `conductor` | Ninguna. Se marca qué campos son opcionales. |
| `Documento` | `documento` | Se agregan `empresa_id`, `descripcion` y `observaciones`. `estado(hoy)` queda como cálculo, igual que en JOA-06. |
| `Turno` | `turno` | Se agregan `empresa_id`, `anulado` (PB-19) y `motivo_anulacion` (JOA-14). `jornada` pasa a ser un tipo `enum`. |
| `AvisoEnviado` | `aviso_enviado` | Se agregan `empresa_id`, `fecha_vencimiento`, `destinatario` y `estado`, para no repetir avisos después de una renovación y para reintentar los fallidos (PB-16). |
| — | `ingreso` | No está en JOA-06 porque el módulo es opcional (JOA-06, sección 3). |

En todas las tablas, `empresa_id` es un detalle de cómo se guardan los datos (sección 4): en el diagrama de clases se representa con las relaciones con `Empresa`. Si Joaquín está de acuerdo con estas diferencias, se actualiza la sección 5 de JOA-06.

---

## 6. Decisiones pendientes

| Tema | Propuesta | Dónde se decide |
|---|---|---|
| RUT de la empresa obligatorio | Opcional | JOA-01, 2.2 |
| Días para "por vencer" y zona horaria | 30 días, `America/Santiago` | PB-12 |
| Historial de vencimientos y archivo adjunto | No en el MVP | PB-13, JOA-01 1.4 |

Las decisiones de conductores (campos obligatorios, RUT único por empresa y desactivar en vez de eliminar) se cerraron en JOA-09 y quedaron en la tabla `conductor` (sección 3.4). Las de los avisos (plazos, destinatario y reintentos) se cerraron en JOA-13 y quedaron en la tabla `aviso_enviado` (sección 3.7). Las de los turnos (mañana, tarde y noche, solo vehículos activos y anular en vez de borrar) se cerraron en JOA-14 y quedaron en la tabla `turno` (sección 3.6).

---

## 7. Checklist de JOS-04

- [x] Diagrama entidad-relación con empresa, usuario, vehículo, conductor, turno, documento, registro de correos e ingreso opcional (sección 2).
- [x] Diccionario de datos con campos, tipos, obligatoriedad, restricciones y reglas de unicidad (sección 3).
- [x] Explicación de cómo se separan los datos entre empresas (sección 4).
- [x] Coherencia con el esquema Prisma de JOS-02 (secciones 3.1 a 3.3) y con el diagrama de clases de JOA-06 (sección 5).
- [x] Tabla `conductor` implementada en JOS-09, igual que la sección 3.4.
- [x] Tabla `documento` implementada, igual que la sección 3.5.
- [x] Tabla `turno` implementada en JOS-19, igual que la sección 3.6.
- [x] Revisión de Joaquín en el PR.
