# SIM-15 · Pruebas de turnos y del resumen de la flota

| | |
|---|---|
| **Tarea** | [SIM-15] Probar turnos y resumen con la Empresa A y B |
| **Responsable** | Simón Jofré (Scrum Master) |
| **Revisión** | José Vargas y Joaquín Orellana |
| **Estado** | Ejecutado: 25 de 25 criterios aprobados (14 de JOA-14 y 11 de JOA-50), sin errores |
| **Fecha** | 03-12-2026 |

Este documento prueba el módulo de turnos (PB-17 a PB-19) con los 14 criterios de aceptación de [JOA-14](JOA-14_Reglas_Modulo_Turnos.md) (sección 6), y el resumen de la flota en "Inicio" (PB-20) con los 11 criterios de [JOA-50](JOA-50_Reglas_Resumen_Flota.md) (sección 6). Usa las dos empresas ficticias y el mismo formato que [SIM-12](SIM-12_Pruebas_Documentos_Empresa_y_Conductor.md). Corresponde a los casos CP-FUN-29 a CP-FUN-32, CP-SEG-15 y CP-COM-06 del [plan de pruebas](SIM-04_Plan_de_Pruebas.md), que se detallaron en SIM-14.

Con esto, PB-17 a PB-20 tienen sus casos de SIM-04 aprobados, que es lo que pide [JOA-08](JOA-08_Product_Backlog.md) para pasarlos a Terminado.

---

## 1. Resumen

| Grupo | Resultado |
|---|---|
| Turnos: crear, criterios 1 a 4 de JOA-14 (CP-FUN-29) | ✅ 4 de 4 |
| Turnos: ver, criterios 5 a 8 (CP-FUN-30) | ✅ 4 de 4 |
| Turnos: editar y anular, criterios 9 a 11 (CP-FUN-31) | ✅ 3 de 3 |
| Resumen de la flota, criterios 1 a 9 de JOA-50 (CP-FUN-32) | ✅ 9 de 9 (el 9 y una parte del 6 y del 8, con pruebas automáticas) |
| Separación entre empresas: criterios 12 y 13 de JOA-14 y 10 de JOA-50 (CP-SEG-15) | ✅ 3 de 3 |
| Celular de 360 px: criterio 14 de JOA-14 y 11 de JOA-50 (CP-COM-06) | ✅ 2 de 2 |
| `npm test` | ✅ 148 de 148 |
| `npm run test:integracion` | ✅ 72 de 72, con la aplicación levantada |

No se encontraron errores. Quedó una observación menor que no bloquea ningún criterio (sección 7).

---

## 2. Entorno y datos

| | |
|---|---|
| **Versión probada** | `main` en el commit `4fc1e9e` (PR #127). La rama de SIM-14 solo cambia SIM-04, no la aplicación |
| **Fecha y hora** | 03-12-2026, desde las 14:00 (hora de Chile). Los turnos y documentos de la prueba se guardaron entre las 14:12 y las 14:36, y las pruebas de integración corrieron a las 15:11. "Hoy" para los turnos y los documentos: 03-12-2026; el último día que se puede planificar es el 01-02-2027 |
| **Dónde** | En local, con `npm run dev` desde `Evidencias de sistema/Aplicación`, Node.js 24.20 |
| **Base de datos e inicio de sesión** | Proyecto `micrologist-dev` en Supabase, con las seis migraciones aplicadas, la última `20261121203605_turnos` (`_prisma_migrations`, consulta de solo lectura) |
| **Navegador** | Chromium, en tamaño de computador (1280 px), con una ventana angosta de unos 430 px que muestra el diseño de celular, y emulando un celular de 360 × 620 px |
| **Cuentas** | Las cuentas de prueba de la Empresa A ("Transportes Cordillera") y de la Empresa B ("Buses del Litoral"), las mismas de SIM-12. Las contraseñas no se registran en este documento. |

**Datos antes de probar** (consulta de solo lectura): la A tenía 11 vehículos (8 activos, 1 en mantención y 2 inactivos), 9 conductores (4 activos), 9 documentos y 8 turnos, todos pasados (del 20 al 24-11-2026) y uno de ellos anulado; la B, 4 vehículos (3 activos y 1 en mantención), 3 conductores (2 activos), 0 documentos y 3 turnos pasados (21 y 22-11-2026).

Las pruebas crearon sus propios datos, todos ficticios, con los vehículos y conductores que ya existían:

| Dato | Para qué |
|---|---|
| 8 turnos en la A, del 03-12-2026 al 01-02-2027, con SIMD-12, SIME-03, SIMF-12, SIMT-03 y FGHJ-34, y con Prueba SIM-12 Uno y Dos, María Muñoz y Pedro Soto | Crear, ver, editar y anular (el detalle está en la sección 5) |
| 1 turno en la B: KLPR-56 con Ana Díaz, el 05-12-2026 en la tarde | Separación entre empresas |
| Documento "Otro · Prueba SIM-15" de SIME-03 (A), que vence el 03-12-2026 | "Vence hoy" en el resumen |
| SOAP "Prueba SIM-15 B" de KLPR-56 (B), vencido el 01-12-2026 | Cambiar los datos de B y revisar que el resumen de A no cambia |

Para ver los avisos y la confirmación al desactivar, SIMT-03 pasó a mantención y después a inactivo, y Prueba SIM-12 Dos se desactivó. Al terminar, los dos se reactivaron y quedaron como estaban.

**Cómo se ingresaron:** desde el navegador, llenando cada formulario y esperando cada respuesta antes del siguiente envío.

---

## 3. Pruebas automáticas

| Prueba | Resultado |
|---|---|
| `npm test` | ✅ 148 de 148. Incluye las reglas de turnos (`tests/turnos.test.ts`, 14 pruebas) y del resumen (`tests/resumen.test.ts`, 4 pruebas). |
| `npm run test:integracion` | ✅ 72 de 72, con la aplicación corriendo. Incluye 11 pruebas de turnos (`tests/integracion/turnos.integration.test.ts`) y 6 del resumen (`tests/integracion/resumen.integration.test.ts`) con la base de datos, cada una con los criterios de JOA-14 o JOA-50 en su nombre, y la comprobación de que no quedaron datos de las pruebas. |

---

## 4. Casos de prueba

**Estados:** ✅ Aprobado · 🟡 Parcial · ❌ No aprobado.

### 4.1 Asignar un turno (CP-FUN-29, Empresa A)

| Criterio | Pasos | Resultado esperado | Resultado obtenido | Estado |
|---|---|---|---|---|
| **1** Turno válido | Asignar el 04-12-2026 en la mañana SIMD-12 con Prueba SIM-12 Uno. Recargar la vista de ese día. | Se guarda, aparece en la mañana del 04-12 y sigue ahí al recargar. | "Turno asignado correctamente." La vista del 04-12 lo muestra en el bloque Mañana, también después de recargar. Con el mismo formulario se asignaron los otros turnos de la prueba: SIME-03 con Prueba SIM-12 Dos el 04-12 en la mañana, SIMF-12 con María Muñoz hoy en la noche, y SIMT-03 con Pedro Soto el 05-12 en la mañana. | ✅ |
| **2** Solo activos de la empresa | Abrir "Asignar turno" y revisar las listas. Con solicitudes alteradas, asignar XY-4321 (inactivo), HJKL-78 (en mantención) y Luis Rojas (inactivo), que el formulario no ofrece. | Las listas tienen solo los vehículos y conductores activos de la A; lo demás se rechaza y no se guarda. | Vehículos: los 8 activos, sin HJKL-78, SIMG-12 ni XY-4321. Conductores: María Muñoz, Pedro Soto, Prueba SIM-12 Dos y Prueba SIM-12 Uno, sin los 5 inactivos. Los que ya tienen turno en la fecha y jornada elegidas aparecen con "· Ya tiene turno". Las solicitudes alteradas: "El vehículo XY-4321 no está activo y no se puede asignar.", "El vehículo HJKL-78 no está activo y no se puede asignar." y "Luis Rojas (ficticio) está inactivo y no se puede asignar." En la base no se guardó ninguno. | ✅ |
| **3** Vehículo o conductor con turno | Con SIMD-12 y Uno ya asignados el 04-12 en la mañana, asignar otro turno a esa hora con SIMD-12, y otro con Uno. Después, asignar SIMD-12 con Uno el 04-12 en la tarde. | Cada repetido muestra su error y no se guarda; en otra jornada se permite. | "SIMD-12 ya tiene un turno el 04-12-2026 en la mañana." y "Prueba SIM-12 Uno ya tiene un turno el 04-12-2026 en la mañana." En la tarde se guardó: "Turno asignado correctamente." | ✅ |
| **4** Fechas | a) 02-12-2026 (ayer) y 02-02-2027 (hoy + 61). b) Hoy, 03-12-2026, y 01-02-2027 (hoy + 60). | a) "La fecha debe estar entre hoy y el …". b) Se aceptan. | a) "La fecha debe estar entre hoy y el 01-02-2027." El campo de fecha solo deja elegir entre el 03-12-2026 y el 01-02-2027. b) Los dos se guardaron: SIMF-12 hoy en la noche y SIMT-03 con Pedro Soto el 01-02-2027 en la mañana. | ✅ |
| **—** Campos vacíos (JOA-14, sección 4) | Enviar el formulario vacío. Con una solicitud alterada, enviar la jornada "madrugada". | Cada campo muestra su mensaje. | "Selecciona la fecha del turno.", "Selecciona la jornada.", "Selecciona el vehículo." y "Selecciona el conductor.", cada uno junto a su campo. La jornada "madrugada": "Selecciona la jornada." | ✅ |

### 4.2 Ver los turnos (CP-FUN-30, Empresa A)

| Criterio | Pasos | Resultado esperado | Resultado obtenido | Estado |
|---|---|---|---|---|
| **5** Vista del día | Abrir "Turnos". Usar "Día siguiente", "Día anterior", "Hoy" e "Ir a la fecha". | Abre en hoy con los bloques Mañana, Tarde y Noche, y los botones cambian de día. | Abre en "03-12-2026 · Hoy" con los tres bloques; cada turno muestra la patente y el conductor. Desde el 04-12, "Día siguiente" pasa al 05-12 y "Día anterior" vuelve al 04-12. "Hoy" vuelve al 03-12, e "Ir a la fecha" con el 06-12 abre ese día. ([captura 16](<../Evidencias de sistema/Aplicación/Capturas/16-turnos-dia-con-avisos.png>)) | ✅ |
| **6** Filtros | Filtrar por SIMT-03, por Prueba SIM-12 Uno y por BBCD-12, que solo tiene turnos pasados. Desmarcar y volver a marcar "Ocultar anulados". | Los turnos desde hoy, ordenados por fecha y jornada, y sin los anulados mientras "Ocultar anulados" esté marcado. | SIMT-03: "Turnos desde hoy", el 05-12-2026 y el 01-02-2027, en ese orden. Uno: el 04-12 en la mañana y en la tarde. BBCD-12: "No hay turnos desde hoy con este filtro." "Ocultar anulados" viene marcado; al desmarcarlo aparece el turno anulado con su motivo, y al marcarlo otra vez se oculta. | ✅ |
| **7** Día sin turnos | Ir al 06-12-2026. Ver hoy (03-12) antes de asignar el primer turno. | Mensaje y botón para asignar. | En los dos: "No hay turnos para este día" y el botón "Asignar turno". | ✅ |
| **8** Avisos | a) Ver el 23-11 y el 24-11, que ya tenían un turno con un vehículo en mantención (HJKL-78) y otro con un conductor inactivo (Luis Rojas). b) Pasar SIMT-03 a mantención y ver el 05-12; después, desactivarlo y filtrar por SIMT-03. c) Desactivar a Prueba SIM-12 Dos y ver el 04-12. | Cada turno afectado muestra su aviso en texto. | a) "Vehículo en mantención" y "Conductor inactivo"; como son pasados, no tienen "Editar". b) "Vehículo en mantención" el 05-12, y después "Vehículo inactivo" en sus dos turnos. c) "Conductor inactivo" en el turno de SIME-03 con Dos. Al terminar, SIMT-03 y Dos se reactivaron. ([captura 16](<../Evidencias de sistema/Aplicación/Capturas/16-turnos-dia-con-avisos.png>) y [captura 17](<../Evidencias de sistema/Aplicación/Capturas/17-turnos-filtro-vehiculo-inactivo.png>)) | ✅ |

### 4.3 Editar y anular (CP-FUN-31, Empresa A)

| Criterio | Pasos | Resultado esperado | Resultado obtenido | Estado |
|---|---|---|---|---|
| **9** Editar | a) Con Prueba SIM-12 Dos desactivado, abrir su turno con SIME-03 y guardarlo sin cambios. b) Pasar el turno de SIMD-12 con Uno del 04-12 en la tarde a la mañana, donde los dos ya tienen turno; después, a la noche. c) Abrir un turno pasado (20-11) y uno anulado (22-11). | a) Puede mantener lo que ya tenía. b) Las mismas validaciones de crear; en la noche se guarda. c) No se pueden modificar. | a) "Los cambios del turno se guardaron." b) A la mañana: "SIMD-12 ya tiene un turno el 04-12-2026 en la mañana." y "Prueba SIM-12 Uno ya tiene un turno el 04-12-2026 en la mañana." A la noche: "Los cambios del turno se guardaron." c) Los dos abren "Detalle del turno" con "Este turno ya no se puede modificar.", sin formulario ni botón para anular. ([captura 18](<../Evidencias de sistema/Aplicación/Capturas/18-turno-editar-repetido.png>)) | ✅ |
| **10** Anular | a) En el turno de SIMD-12 con Uno del 04-12 en la mañana, tocar "Anular turno" y después "Volver". Anularlo con un motivo de 201 caracteres, quitando antes el límite del campo. Anularlo con el motivo "Prueba SIM-15: SIMD-12 pasa a revisión.". b) Asignar otra vez SIMD-12 con Uno el 04-12 en la mañana. c) Anular sin motivo el turno de SIMF-12 de hoy en la noche. | Pide confirmación con los datos del turno, guarda el motivo, muestra el turno como anulado y libera el vehículo y el conductor. | a) "¿Anular el turno de la mañana del 04-12-2026 (SIMD-12 · Prueba SIM-12 Uno)?". "Volver" la cierra sin cambios. Con 201 caracteres: "El motivo puede tener hasta 200 caracteres." Con el motivo: "Turno anulado.", y el turno sigue a la vista como "Anulado", tachado y con su motivo. b) La lista ya no marcaba a SIMD-12 ni a Uno con "Ya tiene turno", y el turno se guardó. c) "¿Anular el turno de la noche del 03-12-2026 (SIMF-12 · María Muñoz (ficticia))?", y se anuló sin motivo. ([captura 19](<../Evidencias de sistema/Aplicación/Capturas/19-turno-anular-confirmacion.png>) y [captura 20](<../Evidencias de sistema/Aplicación/Capturas/20-turno-anulado-con-motivo.png>)) | ✅ |
| **11** Desactivar con turnos desde hoy | Desactivar SIMT-03, que tiene 2 turnos desde hoy, y Prueba SIM-12 Dos, que tiene 1. | La confirmación dice cuántos tiene, y los turnos no se anulan. | "¿Desactivar el vehículo SIMT-03? Dejará de aparecer en el listado. Tiene 2 turnos desde hoy. No se anulan: quedarán con un aviso para reasignarlos." y "¿Desactivar a Prueba SIM-12 Dos? … Tiene 1 turno desde hoy. No se anula: quedará con un aviso para reasignarlo." Los turnos siguieron sin anular, con su aviso (criterio 8). | ✅ |

### 4.4 Resumen de la flota (CP-FUN-32)

| Criterio | Pasos | Resultado esperado | Resultado obtenido | Estado |
|---|---|---|---|---|
| **1** Vehículos | Con la cuenta A, abrir "Inicio" con SIMT-03 y Prueba SIM-12 Dos desactivados, y después de reactivarlos. | Cuántos vehículos están activos, en mantención e inactivos, y el total. | Con SIMT-03 inactivo: 7 activos, 1 en mantención, 3 inactivos y 11 en total. Al reactivarlo: 8, 1, 2 y 11. ([captura 21](<../Evidencias de sistema/Aplicación/Capturas/21-resumen-empresa-a.png>)) | ✅ |
| **2** Listados de vehículos | Hacer clic en cada número y contar el listado. | Cada listado muestra esa misma cantidad. | Activos: 7. En mantención: HJKL-78. Inactivos: SIMG-12, SIMT-03 y XY-4321. Total: 11. | ✅ |
| **3** Documentos | Ver los números de documentos antes y después de registrar uno que vence hoy. | Vencidos, por vencer y cuántos de ellos vencen hoy. | Con Dos inactivo: 1 vencido y 2 por vencer. Con Dos activo y el documento nuevo: 2 vencidos y 3 por vencer, con "1 vence hoy". | ✅ |
| **4** Dueños inactivos | Comparar los vencidos con Prueba SIM-12 Dos desactivado y activo. | Los documentos de dueños inactivos no se cuentan. | Con Dos inactivo no se contaba su licencia, vencida el 11-11-2026: 1 vencido. Al reactivarlo: 2. | ✅ |
| **5** Listados de documentos | Hacer clic en cada número y contar el listado. | Cada listado muestra esa misma cantidad. | Vencidos (con Dos inactivo): 1, la licencia de Prueba SIM-12 Uno. Por vencer: 2, la revisión técnica (10-12) y el "Seguro de pasajeros" (11-12) de SIMD-12; con el documento nuevo, 3, y el primero dice "Vence hoy". | ✅ |
| **6** Vence hoy | Registrar "Otro · Prueba SIM-15" de SIME-03 con vencimiento el 03-12-2026. | Cuenta como por vencer y en "vence hoy"; desde mañana, como vencido. | "Documento registrado correctamente." Por vencer pasó de 2 a 3, con "1 vence hoy". Lo que pasa desde mañana lo cubre `resumen.integration.test.ts` («un documento que vence hoy está por vencer, y desde mañana cuenta como vencido»), porque la prueba manual no podía esperar al día siguiente. | ✅ |
| **7** Inicio después de iniciar sesión | Iniciar sesión con A y con B. Ver el menú y el resumen a 1280 px. | Llega a "Inicio", que es la primera opción del menú. | Las dos cuentas llegan a "/", "Inicio", que es la primera opción del menú. A 1280 px, los bloques de vehículos y de documentos quedan lado a lado. | ✅ |
| **8** Sin vehículos o sin documentos | Con la cuenta B, que no tenía documentos, abrir "Inicio" y contar sus listados. | Mensaje y botón para registrar. | Vehículos: 3 activos, 1 en mantención, 0 inactivos y 4 en total, iguales a sus listados (BBCD-12, KLPR-56 y SIMT-03; AB-1234). Documentos: "Todavía no tienes documentos registrados." con su botón para registrar. Ninguna de las dos empresas está sin vehículos, así que ese mensaje lo cubre `resumen.integration.test.ts` (criterios 8 y 9). ([captura 22](<../Evidencias de sistema/Aplicación/Capturas/22-resumen-empresa-b-sin-documentos.png>)) | ✅ |
| **9** Documentos al día | — | "Tus documentos están al día: ninguno vencido ni por vencer en los próximos 30 días." | Ninguna de las dos empresas tiene todos sus documentos al día, y para lograrlo habría que cambiar documentos que usan otras pruebas. Lo cubren `resumen.integration.test.ts` («una empresa sin datos ve ceros, y con documentos sin avisos queda «al día»») y `tests/resumen.test.ts`, que revisa el mensaje. | ✅ |

### 4.5 Separación entre empresas (CP-SEG-15)

| Criterio | Pasos | Resultado esperado | Resultado obtenido | Estado |
|---|---|---|---|---|
| **—** Sin sesión (como CP-SEG-01) | Pedir `/`, `/turnos`, `/turnos?fecha=…`, `/turnos/nuevo` y la ficha de un turno de A y de uno de B, sin la cookie de sesión. | Redirige al inicio de sesión. | Todas redirigen a `/login`. | ✅ |
| **JOA-14, 12** A no ve los turnos de B | Con la cuenta A, ver el 21-11, un día con turnos en las dos empresas, y las listas de los filtros. Con la cuenta B, lo mismo, y el 05-12 después de crear su turno. | Cada empresa ve solo lo suyo. | A ve solo sus turnos del 21-11, sin KLPR-56 ni Ana Díaz, y sus filtros ofrecen solo sus vehículos y conductores. B ve solo los suyos: BBCD-12 con Pedro Soto en la mañana y KLPR-56 con Ana Díaz en la tarde, y sus listas tienen sus 3 vehículos y 2 conductores activos. El 05-12 de B no muestra los turnos de A, y el de A no muestra el de B. | ✅ |
| **JOA-14, 13** Abrir o asignar con datos de la otra empresa | Con la cuenta A: a) abrir un turno de B por su dirección; b) asignar un turno con un vehículo de B, y otro con un conductor de B; c) guardar el turno de SIME-03 con `empresa_id` y `empresaId` de B agregados al formulario. Con la cuenta B, lo mismo con datos de A, y asignar KLPR-56 con Ana Díaz el 05-12 en la tarde con el `empresa_id` de A. | El turno de la otra empresa responde "No encontrado" (404) y no se guarda nada en la otra empresa. | a) 404 "No encontrado" ("No encontramos lo que buscas.") con "Volver a los turnos"; desde B, lo mismo con un turno de A. b) "No encontramos el turno, el vehículo o el conductor. Vuelve a los turnos." en los cuatro intentos, también desde B con SIMT-03 y María Muñoz de A. c) Cada turno quedó en la empresa de la sesión: el de SIME-03 en A, y el de KLPR-56 en B (en la base, B pasó de 3 a 4 turnos). ([captura 23](<../Evidencias de sistema/Aplicación/Capturas/23-turno-otra-empresa-404.png>) y [captura 24](<../Evidencias de sistema/Aplicación/Capturas/24-turno-conductor-otra-empresa.png>)) | ✅ |
| **JOA-50, 10** El resumen de A no cambia | Con la cuenta B, después de asignar su turno, registrar el SOAP "Prueba SIM-15 B" de KLPR-56, vencido el 01-12-2026, y ver su resumen. Volver a la cuenta A. | El resumen de A sigue igual. | B: 1 vencido y 0 por vencer, y su listado muestra solo ese documento. A, al volver: 8 activos, 1 en mantención, 2 inactivos y 11 en total; 2 vencidos y 3 por vencer, con "1 vence hoy", lo mismo que antes. Su 05-12 no tiene a KLPR-56. | ✅ |

Las solicitudes alteradas de los criterios 2 y 13 se hicieron desde el navegador: se cambió el id del vehículo o del conductor en el formulario antes de enviarlo, o se le agregaron los campos `empresa_id` y `empresaId`, igual que en SIM-08 y SIM-12. Editar o anular un turno de B por su id no se puede intentar desde la pantalla, porque su ficha ya responde 404; eso lo cubre la prueba de integración de los criterios 12 y 13 («con la empresa equivocada un turno no se ve, no se edita ni se anula…»).

### 4.6 Celular de 360 px (CP-COM-06, Empresa A)

| Criterio | Pasos | Resultado esperado | Resultado obtenido | Estado |
|---|---|---|---|---|
| **JOA-14, 14** Turnos | Emulando un celular de 360 × 620 px: abrir la vista del 04-12, los filtros con SIMT-03, el formulario y la confirmación para anular (cerrada con "Volver"). Asignar FGHJ-34 con María Muñoz el 04-12 en la tarde. | Se usan sin desplazamiento horizontal, con las jornadas una debajo de la otra. | En las cuatro pantallas el ancho del documento es 360 px, igual al de la ventana. Los bloques Mañana, Tarde y Noche quedan uno debajo del otro, los filtros y los turnos filtrados caben, y la confirmación ocupa el ancho de la pantalla con sus botones uno debajo del otro. El turno se guardó desde el celular: "Turno asignado correctamente." ([captura 25](<../Evidencias de sistema/Aplicación/Capturas/25-turnos-dia-celular-360.png>) y [captura 26](<../Evidencias de sistema/Aplicación/Capturas/26-turno-formulario-celular-360.png>)) | ✅ |
| **JOA-50, 11** Resumen | Abrir "Inicio" a 360 px. | Sin desplazamiento horizontal; los bloques de vehículos y documentos, uno debajo del otro. | El ancho del documento es 360 px y todas las tarjetas del resumen quedan en la misma columna, una debajo de la otra. ([captura 27](<../Evidencias de sistema/Aplicación/Capturas/27-resumen-celular-360.png>)) | ✅ |

---

## 5. Verificación en la base de datos

Consultas de solo lectura antes y después de los casos manuales, y otra vez después de las pruebas de integración. No se modificaron datos a mano.

| Momento | Resultado |
|---|---|
| Antes de las pruebas | A: 11 vehículos (8 activos, 1 en mantención y 2 inactivos), 9 conductores (4 activos), 9 documentos y 8 turnos pasados, 1 de ellos anulado. B: 4 vehículos (3 activos y 1 en mantención), 3 conductores (2 activos), 0 documentos y 3 turnos pasados. Migraciones: las seis aplicadas. |
| Al terminar | A: 16 turnos, 3 de ellos anulados (los 8 nuevos están en la tabla de abajo), y 10 documentos. Sus vehículos y conductores quedaron con el estado del inicio, con SIMT-03 y Prueba SIM-12 Dos activos otra vez. B: 4 turnos, con el de KLPR-56 del 05-12, y 1 documento, el SOAP "Prueba SIM-15 B". Ningún registro de los intentos rechazados: repetidos, con vehículos o conductores inactivos o de la otra empresa, ni con fechas fuera del rango. Las pruebas de integración tampoco dejaron datos. |

Turnos nuevos de la Empresa A:

| Fecha | Jornada | Vehículo y conductor | Estado |
|---|---|---|---|
| 03-12-2026 | Noche | SIMF-12 · María Muñoz | Anulado, sin motivo |
| 04-12-2026 | Mañana | SIMD-12 · Prueba SIM-12 Uno | Anulado: "Prueba SIM-15: SIMD-12 pasa a revisión." |
| 04-12-2026 | Mañana | SIMD-12 · Prueba SIM-12 Uno | Asignado después de anular el anterior |
| 04-12-2026 | Mañana | SIME-03 · Prueba SIM-12 Dos | Activo |
| 04-12-2026 | Tarde | FGHJ-34 · María Muñoz | Activo, asignado desde el celular |
| 04-12-2026 | Noche | SIMD-12 · Prueba SIM-12 Uno | Activo, editado desde la tarde |
| 05-12-2026 | Mañana | SIMT-03 · Pedro Soto | Activo |
| 01-02-2027 | Mañana | SIMT-03 · Pedro Soto | Activo, el último día permitido |

Los datos de prueba quedaron en la base de desarrollo, igual que los de SIM-12.

---

## 6. Relación con los requisitos

| Criterios | Casos de SIM-04 | Requisitos |
|---|---|---|
| JOA-14, 1 a 4 | CP-FUN-29 | PB-17 |
| JOA-14, 5 a 8 | CP-FUN-30 | PB-18 |
| JOA-14, 9 a 11 | CP-FUN-31 | PB-19 |
| JOA-50, 1 a 9 | CP-FUN-32 | PB-20 |
| JOA-14, 12 y 13; JOA-50, 10 | CP-SEG-15 | RNF-SEG-01, RNF-SEG-02, RNF-SEG-03 |
| JOA-14, 14; JOA-50, 11 | CP-COM-06 | RNF-COM-01 |

---

## 7. Errores y observaciones

No se encontraron errores. Quedó una observación menor, que no bloquea ningún criterio:

| ID | Dónde | Observación | Qué se propone |
|---|---|---|---|
| OBS-01 | Formulario de turno | Mientras se guarda ("Guardando…"), sigue a la vista el error del intento anterior hasta que llega la respuesta. No cambia el resultado, pero por un momento parece que el error es del envío nuevo. | Borrar los errores al enviar. Prioridad baja; lo decide Joaquín como PO. |

**Validaciones que se vieron en el navegador.** Las fechas fuera del rango y la jornada "madrugada" las detuvo el formulario antes de enviarlas, con las mismas reglas que usa el servidor. Que el servidor también las rechaza lo prueban `tests/turnos.test.ts` («una fecha pasada o a más de 60 días muestra su error (criterio 4)» y «rechaza una fecha que no existe y una jornada inventada») y las pruebas de integración de turnos. El motivo de 201 caracteres sí llegó al servidor, porque antes se quitó el límite del campo.

---

## 8. Checklist de SIM-15

- [x] Casos detallados en SIM-04: CP-FUN-29 a 32, CP-SEG-15 y CP-COM-06 (SIM-14).
- [x] Pruebas automáticas completas: 148 unitarias y 72 de integración (sección 3).
- [x] Casos manuales ejecutados con las dos empresas: 14 de 14 criterios de JOA-14 y 11 de 11 de JOA-50 (sección 4).
- [x] Capturas 16 a 27 en `Evidencias de sistema/Aplicación/Capturas`.
- [x] Resultados confirmados en la base con consultas de solo lectura (sección 5).
- [x] Estados de los casos actualizados en SIM-04.
- [ ] Tarjeta [SIM-15] en el tablero.
- [ ] Revisión de José o Joaquín en el PR.
