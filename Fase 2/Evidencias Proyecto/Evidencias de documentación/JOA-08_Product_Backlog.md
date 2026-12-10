# JOA-08 · Product Backlog de MicroLogist

| | |
|---|---|
| **Tarea** | [JOA-08] Construir y priorizar el Product Backlog |
| **Responsable** | Joaquín Orellana (Product Owner) |
| **Revisión** | José Vargas y Simón Jofré |
| **Estado** | Aprobado por el equipo. Los 24 ítems están terminados; falta la prueba con usuarios (SIM-16), que no es un ítem del backlog |
| **Fecha** | 12-10-2026 (actualizado el 28-10-2026) |
| **Actualización** | 06-12-2026 (turnos, resumen de la flota e ingresos terminados) |

Este documento reúne todo lo que MicroLogist debe hacer, ordenado por prioridad. Parte de la [Product Vision](JOA-04_Product_Vision.md) y de las reglas de [JOA-01](JOA-01_Reglas_Modulo_Vehiculos.md). De aquí salen los ítems de cada Sprint Backlog (SIM-06) y los casos del plan de pruebas (SIM-04). Lo marcado como **[POR CONFIRMAR]** todavía no es una decisión del equipo.

---

## 1. Cómo leer este backlog

- **Ítem:** una funcionalidad escrita como historia de usuario, con un identificador `PB-xx` que no cambia aunque cambie su prioridad.
- **Prioridad:** el orden de la tabla de la sección 2. Lo que está más arriba se hace primero.
- **Etapa:** a qué parte del producto pertenece, según la sección 7.1 de la Product Vision.

| Etapa | Qué significa |
|---|---|
| **Primera entrega** | Iniciar sesión y registrar, listar y editar vehículos con datos separados por empresa. |
| **MVP completo** | Conductores, documentos, conductor asignado al vehículo, datos de la empresa y avisos por correo. Es lo que entra en la entrega final de la semana 15. |
| **Defensa de título** | Turnos, que no entró en la entrega final de la semana 15 (confirmado por el equipo el 16-11-2026), y el resumen de la flota, que se sumó con el plan de las iteraciones 5 y 6 (SIM-06). Los dos están terminados. |
| **Opcional** | Ingresos. Se haría solo si el avance lo permitía; quedó fuera de la entrega final y se terminó para la defensa de título, como un módulo que cada empresa activa ([JOA-56](JOA-56_Reglas_Modulo_Ingresos.md)). |

- **Estado:** `Pendiente`, `En curso` o `Terminado`. Un ítem está terminado cuando cumple sus criterios de aceptación y la [Definition of Done](SIM-05_Definition_of_Done.md).
- **Usuario:** en todas las historias es el dueño o responsable de la empresa (rol `admin`). En el MVP no hay otros roles y los conductores no inician sesión.

Este backlog contiene funcionalidades del producto. Las tareas de documentación y de entorno (UML, modelo de datos, Docker, manual técnico, plan de pruebas) se siguen en el tablero del Project.

---

## 2. Backlog priorizado

Estado al 06-12-2026.

| Prioridad | ID | Ítem | Módulo | Etapa | Estado |
|---|---|---|---|---|---|
| 1 | PB-01 | Iniciar sesión | Acceso | Primera entrega | Terminado |
| 2 | PB-02 | Cerrar sesión | Acceso | Primera entrega | Terminado |
| 3 | PB-03 | Separación de datos entre empresas | Acceso | Primera entrega | Terminado |
| 4 | PB-04 | Registrar vehículo | Vehículos | Primera entrega | Terminado |
| 5 | PB-05 | Listar y buscar vehículos | Vehículos | Primera entrega | Terminado |
| 6 | PB-06 | Ver detalle y editar vehículo | Vehículos | Primera entrega | Terminado |
| 7 | PB-07 | Desactivar y reactivar vehículo | Vehículos | Primera entrega | Terminado |
| 8 | PB-08 | Registrar conductor | Conductores | MVP completo | Terminado |
| 9 | PB-09 | Listar, buscar y editar conductores | Conductores | MVP completo | Terminado |
| 10 | PB-10 | Desactivar y reactivar conductor | Conductores | MVP completo | Terminado |
| 11 | PB-11 | Registrar documento con vencimiento | Documentos | MVP completo | Terminado |
| 12 | PB-12 | Ver documentos y su estado | Documentos | MVP completo | Terminado |
| 13 | PB-13 | Renovar o corregir documento | Documentos | MVP completo | Terminado |
| 14 | PB-24 | Conductor asignado al vehículo | Vehículos | MVP completo | Terminado |
| 15 | PB-14 | Datos de contacto de la empresa | Empresa | MVP completo | Terminado |
| 16 | PB-15 | Aviso por correo antes del vencimiento | Avisos | MVP completo | Terminado |
| 17 | PB-16 | Avisos sin duplicados y con registro de envíos | Avisos | MVP completo | Terminado |
| 18 | PB-17 | Asignar turno | Turnos | Defensa de título | Terminado |
| 19 | PB-18 | Ver turnos por fecha | Turnos | Defensa de título | Terminado |
| 20 | PB-19 | Editar o anular turno | Turnos | Defensa de título | Terminado |
| 21 | PB-20 | Resumen de la flota | Inicio | Defensa de título | Terminado |
| 22 | PB-21 | Activar el módulo de ingresos | Ingresos | Opcional | Retirado (09-12-2026) |
| 23 | PB-22 | Registrar ingreso | Ingresos | Opcional | Retirado (09-12-2026) |
| 24 | PB-23 | Ver ingresos por período | Ingresos | Opcional | Retirado (09-12-2026) |

### Avance

- **Primera entrega (PB-01 a PB-07): terminada.** El inicio y cierre de sesión con Supabase Auth (SIM-02, PR #21) se integró con el módulo de vehículos, y las pruebas de SIM-03 aprobaron los 14 criterios de JOA-01 con dos empresas ficticias (PR #22). El detalle por criterio está en [JOA-03](JOA-03_Validacion_Primera_Entrega.md), que cerró la entrega con la demo ensayada (PR #36).
- **Conductores (PB-08 a PB-10): terminado.** Están la tabla con su migración (JOS-09, PR #41), la validación y el acceso a datos (JOS-10, PR #42) y las pantallas (JOA-11 y JOA-12, PR #43). Las pruebas con las dos empresas aprobaron 14 de 14 (SIM-08, PR #47).
- **Documentos (PB-11 a PB-13): terminado.** Están la validación y el cálculo del estado según [JOA-10](JOA-10_Reglas_Modulo_Documentos.md) (PR #48), la tabla con su migración (PR #53), las pantallas con la sección en la ficha del vehículo y del conductor (PR #56) y sus pruebas de integración (PR #64). Las pruebas funcionales con las dos empresas aprobaron CP-FUN-23 a CP-FUN-25 ([SIM-12](SIM-12_Pruebas_Documentos_Empresa_y_Conductor.md), PR #81).
- **Datos de contacto de la empresa (PB-14): terminado.** La pantalla "Mi empresa" (JOA-15, PR #44) aprobó CP-FUN-26 (SIM-12). Su correo de contacto es el destinatario de los avisos (JOA-13).
- **Conductor asignado (PB-24): terminado.** El vehículo tiene un conductor asignado opcional (solo activos de la empresa) y su ficha muestra al conductor con sus documentos (PR #57). Aprobó CP-FUN-33, con sus criterios 1 a 5 (SIM-12).
- **Avisos por correo (PB-15 y PB-16): terminado.** Están el proceso diario que llama Vercel Cron, el envío con Resend y el registro en `aviso_enviado`, según las reglas de [JOA-13](JOA-13_Reglas_Alertas_Vencimiento.md) (SIM-11, PR #55), con un reintento inmediato si el envío falla (PR #74) y el correo con el diseño de la aplicación (PR #94). Sus reglas tienen pruebas unitarias y con la base de datos (CP-INT-24 a CP-INT-34, PR #68, #70 y #74), y el 15-11-2026 aprobaron CP-FUN-27 y CP-FUN-28 con un envío real en producción (SIM-11, sección 5).
- **Despliegue (SIM-10):** a pedido de la profesora (05-11-2026), una GitHub Action ejecuta las pruebas, también las de integración con PostgreSQL (PR #71), y publica en Vercel en cada push a `main` (PR #62).
- **Entrega final (semana 15): terminada.** Todo el alcance aprobado en el PR #50 está terminado y publicado. La presentación de la Evaluación Final de la Fase 2 ante la comisión es el 17-11-2026 ([JOA-19](JOA-19_Guion_Entrega_Final.md)).
- **Turnos (PB-17 a PB-19): terminado.** Están las reglas ([JOA-14](JOA-14_Reglas_Modulo_Turnos.md)), la validación con sus pruebas (JOA-51, PR #118), la tabla con su migración (JOS-19, PR #119), aplicada en desarrollo y en producción el 22-11-2026, el acceso a datos con sus pruebas de integración (JOS-20, PR #121) y las pantallas (JOA-52, PR #123). El 03-12-2026 aprobaron los 14 criterios de JOA-14 con las dos empresas (SIM-15, PR #129).
- **Resumen de la flota (PB-20): terminado.** Están las reglas ([JOA-50](JOA-50_Reglas_Resumen_Flota.md), PR #117) y la pantalla de Inicio (JOS-21, PR #122). El 03-12-2026 aprobó los 11 criterios de JOA-50 (SIM-15).
- **Ingresos (PB-21 a PB-23): retirado el 09-12-2026.** El equipo decidió quitarlo de la aplicación porque se complicaba mantenerlo para la defensa; la tabla queda en la base sin uso. Antes estaba terminado como módulo opcional. Están las reglas y el módulo ([JOA-56](JOA-56_Reglas_Modulo_Ingresos.md), PR #142), que viene desactivado y cada empresa activa desde "Mi empresa". El 06-12-2026 aprobó los 8 criterios de JOA-56 con la Empresa A, la B y una empresa nueva (JOS-29, PR #145); los dos errores que aparecieron (ERR-05 y ERR-06) quedaron cerrados, y sus dos observaciones se corrigieron en JOS-31 (PR #147).
- **Prueba con usuarios (SIM-16):** hecha en cuatro rondas. CP-USA-01 se aprobó el 07-12-2026 y CP-USA-02 el 09-12-2026, cuando los 4 dijeron que sí con todas las mejoras publicadas (JOA-57 a JOA-59).
- **Sigue:** la defensa de título (apartado "Para la defensa de título").

### Alcance de la entrega final (semana 15)

En la revisión del 28-10-2026 la profesora adelantó la entrega final a la semana 15 (SIM-06, sección 6) y pidió dos cosas: vincular el conductor al vehículo y ver los documentos dentro de la ficha del vehículo. Con unas dos semanas de trabajo, no alcanza para todo el MVP completo. El Product Owner propuso este alcance y el equipo lo aprobó en el PR #50 (03-11-2026).

| Entra en la entrega final | Ítems | Por qué |
|---|---|---|
| Documentos completo, con su sección en la ficha del vehículo y del conductor | PB-11 a PB-13 | Es el principal valor del producto y la profesora pidió verlos en la ficha del vehículo (PB-12, criterio 3). |
| Conductor asignado al vehículo | PB-24 | Lo pidió la profesora. |
| Datos de contacto de la empresa | PB-14 | Solo falta registrar sus casos de prueba. |
| Avisos por correo, en versión mínima | PB-15 y PB-16 | Es lo que hace útil el control de vencimientos. Si no alcanza el tiempo, es lo primero que se recorta. |
| Despliegue en Vercel | SIM-10 (tablero) | Sin el sistema publicado no se puede mostrar funcionando. No es un ítem del backlog porque es una tarea de entorno (sección 1). |

| Queda fuera de la entrega final | Ítems | Por qué |
|---|---|---|
| Turnos | PB-17 a PB-19 | Sus reglas están en [JOA-14](JOA-14_Reglas_Modulo_Turnos.md), pero no alcanza el tiempo. PB-24 cubre lo principal: saber quién maneja cada vehículo. |
| Resumen de la flota | PB-20 | Nunca se confirmó que entrara en el MVP. |
| Ingresos | PB-21 a PB-23 | Son opcionales. |

Los ítems que quedaron fuera siguieron en este backlog con sus criterios (secciones 5 y 6) y se terminaron después, para la defensa de título.

### Para la defensa de título

La presentación del 17-11-2026 es la Evaluación Final de la Fase 2; el proyecto sigue en la Fase 3, hasta la defensa de título. El 16-11-2026 el equipo confirmó lo que se entrega para la defensa de título:

| Se entrega para la defensa de título | Ítems | Por qué |
|---|---|---|
| Turnos | PB-17 a PB-19 | Es lo que falta del objetivo de Fase 1 ([JOA-04](JOA-04_Product_Vision.md), sección 6.1). Sus reglas y criterios ya están escritos en [JOA-14](JOA-14_Reglas_Modulo_Turnos.md), que resuelve los **[POR CONFIRMAR]** de sus ítems. |
| Prueba con usuarios | CP-USA-01 y CP-USA-02 ([SIM-04](SIM-04_Plan_de_Pruebas.md)) | Cierra el "validar" del objetivo y los dos indicadores sin medir de la Product Vision (sección 6.2). No es un ítem del backlog porque es una prueba. |
| Resumen de la flota, si alcanza el tiempo | PB-20 | Responde a la necesidad 3 de la Product Vision. Se sumó con el plan de las iteraciones 5 y 6 (PR #113), con prioridad P1 y reglas en [JOA-50](JOA-50_Reglas_Resumen_Flota.md). Si falta tiempo, se recorta después de los filtros de turnos (SIM-06, sección 8). La pantalla está integrada (JOS-21, PR #122) y aprobó sus 11 criterios en SIM-15. |
| La retroalimentación de la Evaluación Final de la Fase 2 | — | Se agrega aquí cuando la comisión la entregue. |

| Se evalúa según el tiempo | Ítems | Por qué |
|---|---|---|
| Ingresos | PB-21 a PB-23 | Son opcionales y todavía no tenían reglas: primero había que resolver sus **[POR CONFIRMAR]**, lo que se hizo en [JOA-56](JOA-56_Reglas_Modulo_Ingresos.md). |
| El correo de aviso en Outlook | CP-COM-05 | Ya se revisó en Gmail, en computador y en celular. |

**Cómo quedó al 06-12-2026:** turnos y el resumen de la flota están terminados (SIM-15), los ingresos también, como módulo opcional (JOS-29), y el correo en Outlook se aprobó el 05-12-2026 (CP-COM-05, SIM-17). Falta la prueba con usuarios (SIM-16).

### Por qué este orden

1. **Acceso y vehículos primero**, porque son la primera entrega y todo lo demás depende de ellos: sin empresa ni vehículos no hay a qué asociar documentos o turnos.
2. **Conductores antes que documentos**, porque la licencia de conducir es un documento del conductor.
3. **Conductor asignado (PB-24) justo después de documentos**, porque la ficha del vehículo muestra los documentos de su conductor.
4. **Documentos y avisos antes que turnos**, porque evitar que se pase un vencimiento es el principal valor del producto (sección 1 de la Product Vision).
5. **Ingresos al final**, porque es opcional y no todas las empresas lo necesitan.

---

## 3. Criterios comunes a todos los ítems

Para no repetirlos en cada historia, todos los ítems deben cumplir además lo siguiente:

1. El usuario solo ve y modifica los datos de su empresa. Pedir un registro de otra empresa responde "no encontrado" (JOA-01, sección 2.4).
2. Los datos se validan en el servidor. Los errores se muestran junto al campo y sin detalles técnicos.
3. Lo que se guarda sigue ahí después de recargar la página.
4. Las pantallas se pueden usar en computador y en celular (360 px de ancho) sin desplazamiento horizontal.
5. Sin sesión iniciada, la pantalla redirige al inicio de sesión.

---

## 4. Ítems de la primera entrega

Los criterios citan entre paréntesis el número del criterio de aceptación de la sección 7 de JOA-01.

### PB-01 · Iniciar sesión

**Historia:** como responsable de una empresa de transporte, quiero iniciar sesión con mi correo y contraseña, para entrar a los datos de mi empresa.

**Tareas del tablero:** SIM-02 y SIM-03.

**Criterios de aceptación:**

1. Con credenciales correctas entro y veo el listado de vehículos de mi empresa (7.1).
2. Con credenciales incorrectas aparece un mensaje genérico, que no indica si falló el correo o la contraseña (7.2).
3. Sin sesión, cualquier página privada redirige al inicio de sesión (7.3).
4. En esta etapa se usan cuentas de prueba creadas por el equipo (JOA-01, sección 2.3).

### PB-02 · Cerrar sesión

**Historia:** como responsable, quiero cerrar sesión, para que nadie más use mi cuenta en ese equipo.

**Tareas del tablero:** SIM-02 y SIM-03.

**Criterios de aceptación:**

1. Al cerrar sesión vuelvo a la pantalla de inicio de sesión.
2. Después de cerrar sesión, volver atrás en el navegador o llamar directamente a una operación privada no muestra ni modifica datos (7.4).

### PB-03 · Separación de datos entre empresas

**Historia:** como responsable, quiero que solo mi empresa pueda ver y modificar sus datos, para que mi información esté segura.

**Tareas del tablero:** JOS-02, JOS-03, SIM-02 y SIM-03.

**Criterios de aceptación:**

1. El usuario de la Empresa A no ve en su listado los vehículos de la Empresa B (7.11).
2. Si el usuario de A abre o edita un vehículo de B escribiendo su `id`, recibe "no encontrado" y los datos de B no cambian (7.12).
3. Ambas empresas pueden tener la misma patente sin conflicto (7.13).
4. El `empresa_id` se toma de la sesión en el servidor y nunca del formulario.

### PB-04 · Registrar vehículo

**Historia:** como responsable, quiero registrar un vehículo con sus datos, para tener mi flota en un solo lugar.

**Tareas del tablero:** JOA-02 (interfaz) y JOS-03 (lógica y datos).

**Criterios de aceptación:**

1. Un vehículo válido se guarda y sigue apareciendo después de recargar la página (7.5).
2. La patente se guarda normalizada (`fghj-34` → `FGHJ34`) y solo acepta los formatos `BBCD12` o `AB1234` (7.7).
3. Una patente que ya existe en la empresa muestra el mensaje de duplicado y no crea nada (7.6).
4. Los campos obligatorios vacíos o fuera de formato muestran su error y no se guardan (7.8).
5. Los campos, rangos y mensajes son los de las secciones 3 y 4 de JOA-01.

### PB-05 · Listar y buscar vehículos

**Historia:** como responsable, quiero ver el listado de mis vehículos y buscarlos por patente o estado, para saber rápidamente qué tengo y cómo está.

**Tareas del tablero:** JOA-02 y JOS-03.

**Criterios de aceptación:**

1. El listado muestra patente, tipo, marca y modelo, año, número interno y estado, ordenado por patente.
2. Puedo buscar por patente y filtrar por estado.
3. Los vehículos inactivos no aparecen por defecto; se ven con "Incluir inactivos".
4. Si no hay vehículos, aparece "Aún no tienes vehículos registrados" y un botón para registrar.

### PB-06 · Ver detalle y editar vehículo

**Historia:** como responsable, quiero abrir un vehículo y corregir sus datos, para mantener la información al día.

**Tareas del tablero:** JOA-02 y JOS-03.

**Criterios de aceptación:**

1. Puedo abrir un vehículo y ver todos sus datos.
2. Al editar, los cambios se guardan y persisten al recargar (7.9).
3. Si cambio la patente, se vuelve a validar su formato y que no esté duplicada.
4. Después de guardar vuelvo al listado con un mensaje de confirmación.

### PB-07 · Desactivar y reactivar vehículo

**Historia:** como responsable, quiero desactivar un vehículo que ya no uso sin perder su historial, para mantener mi listado al día.

**Tareas del tablero:** JOA-02 y JOS-03.

**Criterios de aceptación:**

1. Desactivar pide confirmación y cambia el estado a `inactivo`. El vehículo no se elimina.
2. Un vehículo desactivado sale del listado por defecto; con "Incluir inactivos" vuelve a aparecer (7.10).
3. Un vehículo inactivo se puede reactivar (7.10).

---

## 5. Ítems del MVP completo

Antes de desarrollar cada módulo hay que definir sus campos y reglas, como se hizo con los vehículos en JOA-01. Las reglas de conductores (PB-08 a PB-10) están en [JOA-09](JOA-09_Reglas_Modulo_Conductores.md), que resuelve los **[POR CONFIRMAR]** de esos tres ítems. Las de documentos (PB-11 a PB-13) están en [JOA-10](JOA-10_Reglas_Modulo_Documentos.md), las de los avisos por correo (PB-15 y PB-16, y el destinatario de PB-14) en [JOA-13](JOA-13_Reglas_Alertas_Vencimiento.md) y las de turnos (PB-17 a PB-19) en [JOA-14](JOA-14_Reglas_Modulo_Turnos.md). Cada uno resuelve los **[POR CONFIRMAR]** de sus ítems. Los criterios de los ítems de la entrega final (PB-08 a PB-16) ya están escritos con esas decisiones, y la sección 6 de cada documento de reglas tiene sus criterios detallados para las pruebas. Los que siguen marcados en turnos (PB-17 a PB-19) quedan como referencia de la versión anterior: sus decisiones están en JOA-14.

### PB-08 · Registrar conductor

**Historia:** como responsable, quiero registrar a mis conductores con sus datos, para saber quiénes manejan en mi empresa.

**Criterios de aceptación:**

1. Puedo registrar un conductor con su nombre, RUT y teléfono, que son obligatorios. El correo es opcional.
2. El RUT se valida con su dígito verificador y no se repite dentro de la empresa, aunque el conductor esté inactivo. Otra empresa sí puede registrar el mismo RUT.
3. Los datos inválidos muestran su error y no se guardan.
4. El conductor es un registro y no una cuenta: no inicia sesión en el sistema (JOA-01, sección 2.1).

### PB-09 · Listar, buscar y editar conductores

**Historia:** como responsable, quiero ver y corregir los datos de mis conductores, para mantener la información al día.

**Criterios de aceptación:**

1. Veo el listado de los conductores de mi empresa y puedo buscar por nombre o RUT en un solo cuadro.
2. Puedo abrir un conductor y editar sus datos; los cambios persisten al recargar.
3. Si no hay conductores, aparece un mensaje claro y un botón para registrar.

### PB-10 · Desactivar y reactivar conductor

**Historia:** como responsable, quiero desactivar a un conductor que ya no trabaja conmigo sin perder su historial, para mantener mi listado al día.

**Criterios de aceptación:**

1. Puedo desactivar un conductor, con confirmación, y reactivarlo después.
2. Un conductor desactivado no aparece en el listado por defecto ni se puede asignar a turnos nuevos.
3. Los conductores no se eliminan, igual que los vehículos: se desactivan y se conserva su historial.

### PB-11 · Registrar documento con vencimiento

**Historia:** como responsable, quiero registrar los documentos de mis vehículos y conductores con su fecha de vencimiento, para controlar que estén al día.

**Criterios de aceptación:**

1. Puedo registrar un documento de un vehículo (revisión técnica, SOAP, permiso de circulación u otro) o de un conductor (licencia de conducir u otro).
2. Cada documento tiene tipo, a quién pertenece y fecha de vencimiento obligatoria. La descripción es obligatoria solo en el tipo "otro", y las observaciones son opcionales.
3. Solo puedo asociarlo a vehículos y conductores de mi empresa.
4. En el MVP no se adjunta el archivo del documento.

### PB-12 · Ver documentos y su estado

**Historia:** como responsable, quiero ver qué documentos están vigentes, por vencer o vencidos, para actuar antes de tener un problema.

**Criterios de aceptación:**

1. Cada documento muestra su estado según la fecha de hoy: vigente, por vencer o vencido.
2. "Por vencer" significa que faltan 30 días o menos, contando el día del vencimiento.
3. Puedo ver los documentos de un vehículo o de un conductor, y un listado general ordenado por fecha de vencimiento con filtro por estado.
4. La fecha se evalúa en hora de Chile (`America/Santiago`).

### PB-13 · Renovar o corregir documento

**Historia:** como responsable, quiero actualizar un documento cuando lo renuevo, para que el sistema deje de marcarlo como vencido.

**Criterios de aceptación:**

1. Puedo editar un documento y cambiar su fecha de vencimiento; su estado se recalcula.
2. Después de renovarlo, los avisos se calculan con la nueva fecha.
3. En el MVP no se guarda el historial de vencimientos anteriores: renovar reemplaza la fecha.

### PB-14 · Datos de contacto de la empresa

**Historia:** como responsable, quiero ver y actualizar los datos de mi empresa, para que los avisos lleguen al correo correcto.

**Criterios de aceptación:**

1. Puedo ver y editar el nombre, el correo de contacto y el teléfono de mi empresa (campos de JOA-01, sección 2.2).
2. El correo de contacto es obligatorio y se valida su formato.
3. Ese correo es el destinatario de los avisos de vencimiento (JOA-13, sección 2).

### PB-15 · Aviso por correo antes del vencimiento

**Historia:** como responsable, quiero recibir un correo antes de que venza un documento, para renovarlo a tiempo.

**Criterios de aceptación:**

1. Recibo un correo cuando a un documento le faltan 30, 7 y 1 días para vencer, y el día en que vence. Si un plazo no se avisó a tiempo, solo llega el que corresponde ese día, con los días que faltan de verdad.
2. Llega un solo correo al día por empresa, con todos sus documentos que tienen aviso. Indica qué documento vence, de qué vehículo o conductor es y en qué fecha.
3. El envío se hace una vez al día, a las 11:00 UTC: llega entre las 07:00 y las 08:00 hora de Chile, según la época del año.
4. El único canal es el correo: no hay avisos por WhatsApp, SMS ni notificaciones push.
5. El proveedor de correo es Resend, en su plan gratis.

### PB-16 · Avisos sin duplicados y con registro de envíos

**Historia:** como responsable, quiero que cada aviso llegue una sola vez y quede registrado, para confiar en los avisos y poder revisar si se enviaron.

**Criterios de aceptación:**

1. Cada envío queda registrado (documento, fecha de vencimiento, plazo, destinatario, estado y fecha del intento) y el mismo aviso no se repite, aunque el proceso corra de nuevo.
2. Los documentos de vehículos y conductores inactivos no generan avisos.
3. Si un envío falla, queda registrado como fallido y se reintenta al día siguiente.
4. Un documento renovado (con fecha de vencimiento nueva) vuelve a recibir sus avisos.

### PB-17 · Asignar turno

**Historia:** como responsable, quiero asignar un vehículo y un conductor a una fecha y jornada, para dejar registro de quién maneja qué.

**Criterios de aceptación:**

1. Puedo crear un turno eligiendo fecha, jornada, vehículo y conductor.
2. Solo puedo elegir vehículos y conductores de mi empresa que no estén inactivos. Los vehículos en mantención tampoco se pueden elegir (JOA-14).
3. No puedo asignar el mismo vehículo ni el mismo conductor a dos turnos de la misma fecha y jornada (JOA-14).
4. Las jornadas son mañana, tarde y noche (JOA-14).

### PB-18 · Ver turnos por fecha

**Historia:** como responsable, quiero ver los turnos de un día, para saber qué vehículo y qué conductor salen en cada jornada.

**Criterios de aceptación:**

1. Veo los turnos de un día con su jornada, vehículo y conductor.
2. Puedo cambiar de fecha y filtrar por vehículo o por conductor.
3. Si no hay turnos ese día, aparece un mensaje claro.

### PB-19 · Editar o anular turno

**Historia:** como responsable, quiero corregir o anular un turno, para reflejar los cambios de último momento.

**Criterios de aceptación:**

1. Puedo cambiar el vehículo, el conductor, la fecha o la jornada de un turno, con las mismas validaciones que al crearlo.
2. Puedo anular un turno, con confirmación.
3. El turno anulado no se borra: queda registrado como anulado, con un motivo opcional (JOA-14).

### PB-20 · Resumen de la flota

**Historia:** como responsable, quiero ver un resumen de mi flota al entrar, para saber de un vistazo qué necesita atención.

Este ítem responde a la necesidad 3 de la Product Vision ("ver el estado de la flota de un vistazo"). Quedó fuera de la entrega final (PR #50), entró en el plan de la defensa de título (sección 2) y está terminado. Sus reglas y sus 11 criterios detallados están en [JOA-50](JOA-50_Reglas_Resumen_Flota.md).

**Criterios de aceptación:**

1. Veo cuántos vehículos están activos, en mantención e inactivos.
2. Veo cuántos documentos están vencidos y por vencer, con acceso a su listado.

### PB-24 · Conductor asignado al vehículo

**Historia:** como responsable, quiero indicar qué conductor maneja cada vehículo, para ver en la ficha del vehículo quién lo maneja y si sus documentos están al día.

Lo pidió la profesora en la revisión del 28-10-2026 (SIM-06, sección 6). Es distinto de un turno (PB-17): indica el conductor habitual del vehículo, sin fecha ni jornada.

**Criterios de aceptación:**

1. Al registrar o editar un vehículo puedo elegir su conductor asignado, o dejarlo sin conductor.
2. Solo puedo elegir conductores activos de mi empresa.
3. La ficha del vehículo muestra el conductor asignado y sus documentos con su estado, además de los documentos del propio vehículo.
4. Un conductor puede estar asignado a varios vehículos. Al desactivarlo, sus vehículos quedan sin conductor asignado, y la confirmación y el mensaje lo avisan; reactivarlo no los vuelve a asignar (confirmado por el Product Owner el 04-11-2026).
5. La ficha del conductor muestra los vehículos que tiene asignados, con enlace a cada uno.

---

## 6. Ítems opcionales

### PB-21 · Activar el módulo de ingresos

**Historia:** como responsable, quiero activar o desactivar el módulo de ingresos, para usarlo solo si le sirve a mi tipo de empresa.

**Criterios de aceptación:**

1. Puedo activar o desactivar el módulo desde los datos de mi empresa. Viene desactivado por defecto (JOA-56).
2. Con el módulo desactivado, no aparece en el menú ni se puede entrar a sus pantallas.
3. Desactivarlo no borra los ingresos ya registrados.

### PB-22 · Registrar ingreso

**Historia:** como responsable, quiero registrar los ingresos de mi operación, para llevar un control simple de lo que recaudo.

**Criterios de aceptación:**

1. Puedo registrar un ingreso con fecha y monto en pesos. Puedo asociarlo a un vehículo, si quiero, y describir el servicio en un texto libre (JOA-56).
2. Sirve para distintos tipos de empresa: recaudación diaria en transporte urbano o ingreso por servicio en turismo y viajes particulares.
3. El monto debe ser un número mayor que cero.
4. Puedo corregir o anular un ingreso registrado por error.

### PB-23 · Ver ingresos por período

**Historia:** como responsable, quiero ver mis ingresos de un período, para saber cuánto recaudé.

**Criterios de aceptación:**

1. Veo los ingresos de un rango de fechas con su total.
2. Puedo filtrar por vehículo.
3. No incluye pagos, facturación ni reportes avanzados, que están fuera de alcance.

---

## 7. Fuera del backlog

**Evolución futura** (después del plazo del capstone, sección 7.1 de la Product Vision):

- Varios usuarios por empresa con roles (por ejemplo, un operador que no puede desactivar).
- Registro público, para que una empresa se inscriba sola. Queda fuera del MVP (acordado el 27-10-2026; JOA-01, sección 2.3).
- Reportes y analítica.

**Fuera de alcance** (no se hará, sección 1.4 de JOA-01): GPS y seguimiento de rutas, aplicación móvil nativa, avisos por WhatsApp, SMS o notificaciones push, pagos y facturación, integraciones con organismos externos e inteligencia artificial.

---

## 8. Pendientes de este backlog

- **Estimación:** se estima con tallas XS a XL al planificar cada iteración (acordado el 27-10-2026). La talla de cada tarea queda en el campo *Size* del tablero.
- **Sprints:** los sprints duran 2 semanas, igual que las iteraciones del tablero (acordado el 27-10-2026). La asignación de ítems a cada sprint se registra en el Sprint Backlog (SIM-06).
- **Reglas de cada módulo:** conductores, documentos, turnos e ingresos necesitan un documento de reglas como JOA-01 antes de desarrollarse. Ahí se resuelven los **[POR CONFIRMAR]** de sus ítems. Conductores (PB-08 a PB-10): resueltos en [JOA-09](JOA-09_Reglas_Modulo_Conductores.md). Documentos (PB-11 a PB-13): resueltos en [JOA-10](JOA-10_Reglas_Modulo_Documentos.md). Avisos (PB-14 a PB-16): resueltos en [JOA-13](JOA-13_Reglas_Alertas_Vencimiento.md). Turnos (PB-17 a PB-19): resueltos en [JOA-14](JOA-14_Reglas_Modulo_Turnos.md). Resumen de la flota (PB-20): en [JOA-50](JOA-50_Reglas_Resumen_Flota.md). Ingresos (PB-21 a PB-23): resueltos en [JOA-56](JOA-56_Reglas_Modulo_Ingresos.md).

---

## 9. Cómo se mantiene

- **Cuándo:** al cierre de cada sprint y cada vez que el equipo acuerde un cambio de alcance.
- **Quién:** Joaquín, como Product Owner, propone el cambio en un pull request y otro integrante lo revisa.
- **Qué se actualiza:** el estado de los ítems, el orden de prioridad, los ítems nuevos o descartados, los **[POR CONFIRMAR]** que se resolvieron y el registro de cambios.
- Los identificadores `PB-xx` no se reutilizan ni se renumeran, para que el plan de pruebas (SIM-04) y los Sprint Backlog (SIM-06) puedan citarlos.

### Registro de cambios

| Fecha | Cambio |
|---|---|
| 12-10-2026 | Primera versión del backlog. |
| 18-10-2026 | Cierre de la Iteración 2: PB-03 pasa a En curso, se agrega el avance de la primera entrega y se anota la duración de las iteraciones del tablero. |
| 28-10-2026 | Decisiones de la reunión del 27-10-2026: sprints de 2 semanas, estimación con tallas y registro público fuera del MVP (secciones 7 y 8). |
| 02-11-2026 | Inicio de la Iteración 4: PB-01 a PB-07 pasan a Terminado (SIM-03 y JOA-03); PB-08 a PB-10 y PB-14 pasan a En curso. Se actualiza el avance y se enlazan las reglas de JOA-13 y JOA-14 en la sección 5. |
| 02-11-2026 | PB-08 a PB-10 pasan a Terminado (SIM-08). Se agrega PB-24 (conductor asignado al vehículo), pedido por la profesora, y la propuesta de alcance para la entrega final de la semana 15 (sección 2). |
| 03-11-2026 | El equipo aprueba el alcance de la entrega final (PR #50): se quita su [POR CONFIRMAR], turnos y PB-20 pasan a la etapa "Trabajo futuro" y los ítems fuera de la entrega se anotan en la sección 7. |
| 04-11-2026 | PB-11 a PB-13 pasan a En curso (pantallas unidas en el PR #56; faltan sus pruebas). PB-24 pasa a En curso: se confirma su criterio 4 (varios vehículos por conductor y sin conductor al desactivarlo) y se agrega el criterio 5 (vehículos en la ficha del conductor). |
| 08-11-2026 | PB-15 y PB-16 pasan a En curso (SIM-11, PR #55). Los criterios de los ítems de la entrega final (PB-08 a PB-16) se escriben con las decisiones de JOA-09, JOA-10 y JOA-13 y se les quita el [POR CONFIRMAR], sin cambiar su numeración; PB-16 suma el criterio 4 (documento renovado). Se agregan al avance los avisos y el despliegue con GitHub Actions (PR #62). |
| 11-11-2026 | PB-11 a PB-14 y PB-24 pasan a Terminado: sus casos CP-FUN-23 a CP-FUN-26 y CP-FUN-33 se aprobaron en SIM-12 (PR #81). PB-15 y PB-16 siguen En curso hasta el envío real con Resend. Se quita de la sección 8 el pendiente de PB-24. |
| 15-11-2026 | PB-15 y PB-16 pasan a Terminado: CP-FUN-27 y CP-FUN-28 se aprobaron con un envío real en producción (SIM-11, sección 5). Con esto queda terminado el alcance de la entrega final. |
| 16-11-2026 | El equipo confirma lo que se entrega para la defensa de título: turnos (PB-17 a PB-19) pasan a la nueva etapa "Defensa de título", junto con la prueba con usuarios (CP-USA-01 y 02). El resumen de la flota, los ingresos y el correo en Outlook se evalúan según el tiempo (sección 2). |
| 21-11-2026 | PB-17 a PB-19 pasan a En curso: validación (JOA-51, PR #118) y tabla (JOS-19, PR #119). PB-20 pasa de "Trabajo futuro" a "Defensa de título", si alcanza el tiempo, con sus reglas en JOA-50 (PR #113 y #117). Se quita la etapa "Trabajo futuro", que queda sin ítems. |
| 23-11-2026 | PB-20 pasa a En curso: pantalla de Inicio (JOS-21, PR #122). PB-17 a PB-19 siguen En curso, ahora con el acceso a datos (JOS-20, PR #121) y las pantallas (JOA-52, PR #123). Pasan a Terminado cuando aprueben sus casos de prueba (SIM-14 y SIM-15). |
| 06-12-2026 | PB-17 a PB-20 pasan a Terminado: el 03-12-2026 aprobaron los 25 criterios de JOA-14 y JOA-50 (SIM-15, PR #129). PB-21 a PB-23 pasan a Terminado como módulo opcional: reglas y módulo en JOA-56 (PR #142), 8 de 8 criterios aprobados en JOS-29 (PR #145) y observaciones corregidas en JOS-31 (PR #147). Se quitan los **[POR CONFIRMAR]** de PB-21 y PB-22 con las decisiones de JOA-56, sin cambiar su numeración, y se saca de la sección 7 la línea de turnos, resumen e ingresos, que ya no son trabajo futuro. La prueba con usuarios (SIM-16) sigue pendiente. Después (JOS-36) se quitan los "si alcanza el tiempo" que quedaban en la tabla de etapas y en PB-20, y en la sección 2 se anota que el resumen ya se probó. |
| 09-12-2026 | PB-21 a PB-23 pasan a Retirado (JOA-60, PR #161): el equipo decide quitar el módulo de ingresos de la aplicación. Se quitan las pantallas, el menú, la opción en Mi empresa y sus pruebas; la tabla `ingreso` queda en la base sin uso (JOA-56). |

---

## 10. Checklist de JOA-08

- [x] Incluye todo el alcance del producto: vehículos, conductores, turnos, documentación, avisos por correo e ingresos opcionales (secciones 4, 5 y 6).
- [x] Cada ítem tiene sus criterios de aceptación (secciones 3 a 6).
- [x] Está priorizado y distingue primera entrega, MVP completo y opcionales (sección 2).
- [x] Revisión y aportes de José y Simón en el PR.
- [ ] Se actualiza al cierre de cada sprint (sección 9).
