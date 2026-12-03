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
