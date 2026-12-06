# JOS-29 · Pruebas del módulo de ingresos

| | |
|---|---|
| **Tarea** | [JOS-29] Probar el módulo de ingresos con la Empresa A, la B y una empresa nueva |
| **Responsable** | José Vargas (Developer) |
| **Revisión** | Joaquín Orellana (dueño del módulo, JOA-56) y Simón Jofré (pruebas) |
| **Estado** | Ejecutado: 8 de 8 criterios de JOA-56 aprobados. Se encontraron dos errores, los dos cerrados (sección 7) |
| **Fecha** | 06-12-2026 |

Este documento prueba el módulo opcional de ingresos (PB-21 a PB-23) con los 8 criterios de aceptación de [JOA-56](JOA-56_Reglas_Modulo_Ingresos.md) (sección 5). Corresponde a los casos CP-FUN-40, CP-FUN-41, CP-FUN-42 y CP-SEG-16 del [plan de pruebas](SIM-04_Plan_de_Pruebas.md), y sigue el formato de [SIM-15](SIM-15_Pruebas_Turnos_y_Resumen.md).

---

## 1. Resumen

| Grupo | Resultado |
|---|---|
| Activar y desactivar el módulo, criterios 1 a 3 (CP-FUN-40) | ✅ 3 de 3 |
| Registrar, editar y anular, criterios 4 a 6 (CP-FUN-41) | ✅ 3 de 3 |
| Ingresos de un período, criterio 7 (CP-FUN-42) | ✅ 1 de 1 |
| Separación entre empresas y sin sesión, criterio 8 (CP-SEG-16) | ✅ 1 de 1 |
| Chequeos en el navegador y en la base | ✅ 62 de 62 |
| `npm test` | ✅ 174 de 174 |
| `npm run test:integracion` | ✅ 72 de 72, con la aplicación levantada y ninguna saltada |

Errores encontrados (sección 7):

- **ERR-05 (bloqueante, cerrado):** el módulo llegó a producción sin su migración, y las páginas con sesión no cargaban.
- **ERR-06 (menor, cerrado):** con el módulo desactivado, el listado mostraba "No encontrado", pero respondía con el código 200 en vez de 404.

---

## 2. Entorno y datos

| | |
|---|---|
| **Versión probada** | `main` en el commit `ce4b294` (PR #143), que ya trae el módulo (PR #142), más la corrección de ERR-06 de esta rama. Todos los chequeos se repitieron con la corrección |
| **Fecha y hora** | 06-12-2026, entre la 01:50 y las 02:10 (hora de Chile). "Hoy" para la aplicación: 06-12-2026 |
| **Dónde** | En local, con `npm run dev` desde `Evidencias de sistema/Aplicación`, Node.js 24.21 |
| **Base de datos** | Una base PostgreSQL local y nueva (`prisma dev`), con las siete migraciones aplicadas (la última, `20261206120000_ingresos`) y el seed. No se usó ninguna base de Supabase |
| **Inicio de sesión** | Un servidor local que responde como Supabase Auth, solo para estas pruebas. Entrega sesiones reales con su `session_id`, pero acepta cualquier contraseña de las tres cuentas de prueba. La aplicación es la misma que en producción |
| **Navegador** | Microsoft Edge 158, en tamaño de computador (1280 px), manejado con Playwright para repetir los mismos pasos cada vez |
| **Cuentas** | Tres cuentas ficticias: una de la Empresa A ("Transportes Cordillera"), una de la Empresa B ("Buses del Litoral") y una de una **empresa nueva** creada para la prueba ("Empresa nueva de prueba"), sin vehículos. Las tres empezaron con el módulo desactivado |

**Datos que crearon las pruebas** (todos ficticios):

| Empresa | Fecha | Monto | Vehículo | Descripción | Para qué |
|---|---|---|---|---|---|
| Nueva | 06-12-2026 | $150.000 | — | Prueba de la empresa nueva | Desactivar y activar sin perderlo |
| A | 06-12-2026 | $150.000 | BBCD-12 | Recaudación del día | Registrar con vehículo; filtro por vehículo |
| A | 02-12-2026 | $150.000 → $175.000 | — | Viaje particular → Viaje particular a Valparaíso | Registrar sin vehículo; editar |
| A | 03-12-2026 | $150.000 | FGHJ-34 | — | Anular |
| A | 20-11-2026 | $80.000 | BBCD-12 | Recaudación de noviembre | Otro período; filtro por vehículo |
| A | 05-12-2026 | $45.500 | HJKL-78 (en mantención) | — | Vehículo en mantención |
| A | 06-12-2026 | $7.777 | — | Solicitud con empresa_id de B | Solicitud alterada (CP-SEG-16) |
| B | 06-12-2026 | $99.000 | KLPR-56 | Ingreso de la empresa B | Separación entre empresas |

---

## 3. Pruebas automáticas

| Prueba | Resultado |
|---|---|
| `npm test` | 174 de 174, incluidas las 15 de `tests/ingresos.test.ts` |
| `npm run test:integracion` | 72 de 72, incluidas las 7 de `tests/integracion/ingresos.integration.test.ts`, con la aplicación levantada |
| `npm run lint` y `npx tsc --noEmit` | Sin errores |

---

## 4. Casos de prueba

### 4.1 CP-FUN-40 · Activar y desactivar el módulo (criterios 1 a 3)

Con la cuenta de la empresa nueva.

| Paso | Qué se hizo | Esperado | Resultado | Estado |
|---|---|---|---|---|
| **1** Empresa nueva | Abrir "Mi empresa" y revisar el menú. | El módulo está "Desactivado" y el menú no tiene "Ingresos". | "Módulo de ingresos · Desactivado"; el menú no tiene "Ingresos"; en la base, `modulo_ingresos` es `false`. ([captura 33](<../Evidencias de sistema/Aplicación/Capturas/33-ingresos-modulo-desactivado.png>)) | ✅ |
| **2** Activar | Apretar "Activar". | Mensaje de activado y "Ingresos" en el menú. | "Módulo de ingresos activado. Lo encuentras en el menú, en "Ingresos"."; queda "Activado" y el menú muestra "Ingresos". ([captura 34](<../Evidencias de sistema/Aplicación/Capturas/34-ingresos-modulo-activado.png>)) | ✅ |
| **3** Registrar | Registrar un ingreso de $150.000. | Se guarda. | "Ingreso registrado correctamente." | ✅ |
| **4** Desactivar | Apretar "Desactivar", cancelar la confirmación y después aceptarla. | Pide confirmación; al cancelar no cambia; al aceptar se desactiva. | La confirmación dice que "Ingresos" dejará de aparecer en el menú y que los ingresos no se borran. Al cancelar sigue "Activado". Al aceptar: "Módulo de ingresos desactivado. Los ingresos registrados se mantienen." y el menú ya no muestra "Ingresos". | ✅ |
| **5** Direcciones | Con el módulo desactivado, abrir `/ingresos`, `/ingresos/nuevo` y la ficha del ingreso por su dirección. | Las tres responden "No encontrado". | Las tres muestran "No encontrado" con el código 404. Antes de la corrección, `/ingresos` mostraba "No encontrado" pero respondía 200 (ERR-06). El ingreso sigue en la base. ([captura 35](<../Evidencias de sistema/Aplicación/Capturas/35-ingresos-desactivado-no-encontrado.png>)) | ✅ |
| **6** Activar de nuevo | Activar el módulo y abrir "Ingresos". | El ingreso sigue ahí, igual. | Aparece el ingreso del 06-12-2026 con $150.000 y "Editar". | ✅ |

### 4.2 CP-FUN-41 · Registrar, editar y anular (criterios 4 a 6)

Con la cuenta de la Empresa A, después de activar su módulo.

| Paso | Qué se hizo | Esperado | Resultado | Estado |
|---|---|---|---|---|
| **1** Con vehículo | Fecha de hoy, monto `150000`, BBCD-12 y una descripción. | Vuelve al listado del mes con el mensaje y $150.000. | "Ingreso registrado correctamente.", en `/ingresos?desde=2026-12-01&hasta=2026-12-06`, con $150.000. ([captura 36](<../Evidencias de sistema/Aplicación/Capturas/36-ingreso-registrado.png>)) | ✅ |
| **2** Sin vehículo | Fecha pasada (02-12-2026), monto `150.000`, sin vehículo. | Se guarda. | Se guardó con $150.000 y sin vehículo. | ✅ |
| **3** Con signo peso | Monto `$150.000`, el 03-12-2026, con FGHJ-34. | Se guarda. | Se guardó con $150.000. Los tres montos quedaron como 150000 en la base. | ✅ |
| **4** Montos no válidos | Monto vacío, `0`, `-500`, `1500,5` y `1.000.000.000`. | Cada uno con su mensaje junto al campo, sin guardar. | Vacío: "Ingresa el monto."; `0`, `-500` y `1500,5`: "El monto debe ser un número entero mayor que cero, sin decimales."; `1.000.000.000`: "El monto puede ser de hasta $999.999.999." ([captura 37](<../Evidencias de sistema/Aplicación/Capturas/37-ingreso-monto-muy-alto.png>)) | ✅ |
| **5** Fechas no válidas | Fecha de mañana (07-12-2026) y fecha vacía. | Su mensaje, sin guardar. | "La fecha no puede ser posterior a hoy." y "Selecciona la fecha del ingreso.". Después de los pasos 4 y 5, la A seguía con 3 ingresos. | ✅ |
| **6** Editar | Abrir el ingreso del 02-12-2026, cambiar el monto a `175.000` y la descripción. | Se guarda con su mensaje. | La ficha abrió con $150.000 y el 02-12-2026. Al guardar: "Los cambios del ingreso se guardaron." y en la base quedó 175000. | ✅ |
| **7** Anular | En el ingreso del 03-12-2026, apretar "Anular ingreso" y "Volver"; después anularlo. | Pide confirmación con el monto, la fecha y la patente; el anulado no se borra. | "¿Anular el ingreso de $150.000 del 03-12-2026 (FGHJ-34)? No se borra y deja de sumar en el total." "Volver" la cerró sin cambios. Al anular: "Ingreso anulado."; en la lista queda tachado, con "Anulado" y sin "Editar"; en la base sigue, con `anulado = true`. ([captura 38](<../Evidencias de sistema/Aplicación/Capturas/38-ingreso-anular-confirmacion.png>) y [captura 39](<../Evidencias de sistema/Aplicación/Capturas/39-ingresos-con-anulado.png>)) | ✅ |
| **8** Abrir el anulado | Abrir el ingreso anulado por su dirección. | No se puede modificar. | "Detalle del ingreso" con "Este ingreso está anulado y ya no se puede modificar.", sin formulario ni botón para anular. ([captura 40](<../Evidencias de sistema/Aplicación/Capturas/40-ingreso-anulado-detalle.png>)) | ✅ |

### 4.3 CP-FUN-42 · Ingresos de un período (criterio 7)

Con la cuenta de la Empresa A. Antes se agregaron un ingreso del 20-11-2026 ($80.000, BBCD-12) y otro del 05-12-2026 ($45.500, HJKL-78, en mantención).

| Paso | Qué se hizo | Esperado | Resultado | Estado |
|---|---|---|---|---|
| **1** Sin filtros | Abrir "Ingresos". | El mes en curso hasta hoy; el total suma solo los no anulados y coincide con la suma a mano. | "Total del 01-12-2026 al 06-12-2026": **$370.500** = $150.000 + $175.000 + $45.500, sin el anulado de $150.000. Igual a la suma en la base. Lista: 06-12, 05-12, 03-12 (anulado) y 02-12, sin el de noviembre. HJKL-78, en mantención, se puede elegir. ([captura 41](<../Evidencias de sistema/Aplicación/Capturas/41-ingresos-mes-en-curso.png>)) | ✅ |
| **2** Otro período | Desde 01-11-2026 hasta 30-11-2026, con "Ver". | Solo los de noviembre. | $80.000, "1 ingreso", el del 20-11-2026. | ✅ |
| **3** Sin ingresos | Desde 01-10-2026 hasta 31-10-2026. | "No hay ingresos en este período". | $0, "No hay ingresos en este período" y el botón "Registrar ingreso". ([captura 42](<../Evidencias de sistema/Aplicación/Capturas/42-ingresos-periodo-vacio.png>)) | ✅ |
| **4** Período no válido | "Desde" 05-12 y "Hasta" 01-12; después del 01-01-2025 a hoy; después un año (07-12-2025 a 06-12-2026). | Su mensaje y el mes en curso; un año sí se acepta. | "La fecha "Desde" no puede ser posterior a "Hasta". Se muestra el mes en curso." y "El período puede abarcar hasta un año. Se muestra el mes en curso.". El año se aceptó: $450.500. | ✅ |
| **5** Por vehículo | Del 01-11-2026 a hoy, con BBCD-12. | Solo sus ingresos y su total. | "Total del 01-11-2026 al 06-12-2026 · BBCD-12": $230.000, con sus dos ingresos. ([captura 43](<../Evidencias de sistema/Aplicación/Capturas/43-ingresos-filtro-vehiculo.png>)) | ✅ |
| **6** Con un anulado | Solo el 03-12-2026, que tiene el anulado. | Se ve el anulado y no suma. | $0, "0 ingresos. Los anulados no suman." y el anulado tachado en la lista. | ✅ |

### 4.4 CP-SEG-16 · Separación entre empresas y sin sesión (criterio 8)

| Paso | Qué se hizo | Esperado | Resultado | Estado |
|---|---|---|---|---|
| **1** Sin sesión | Abrir `/ingresos`, `/ingresos/nuevo` y la ficha de un ingreso sin iniciar sesión. | Redirige al inicio de sesión. | Las tres llevan a `/login`. | ✅ |
| **2** Activar en A | Activar el módulo en la A y revisar la B. | El módulo de B no cambia. | En la base, A quedó en `true` y B siguió en `false`; la B veía "Desactivado" y no tenía "Ingresos" en el menú. Después la B activó el suyo y registró $99.000 con KLPR-56. | ✅ |
| **3** Listado de A | Con la cuenta A, abrir "Ingresos". | A no ve los ingresos de B ni sus vehículos. | No aparece el de $99.000, y KLPR-56 no está en la lista de vehículos. | ✅ |
| **4** Ingreso de B por su dirección | Con la cuenta A, abrir la ficha del ingreso de B. | "No encontrado" (404, nunca 403). | "No encontrado", código 404 y la pestaña dice "No encontrado". ([captura 44](<../Evidencias de sistema/Aplicación/Capturas/44-ingreso-otra-empresa-404.png>)) | ✅ |
| **5** Editar y anular el de B | Con la cuenta A, editar y anular un ingreso propio, cambiando en la solicitud su id por el del ingreso de B. | No cambia nada en B. | Las dos veces: "No encontramos el ingreso. Vuelve a los ingresos." El ingreso de B siguió con $99.000 y sin anular, y el propio no cambió. | ✅ |
| **6** Vehículo de B | Con la cuenta A, registrar un ingreso cambiando en el formulario el vehículo por KLPR-56 de B. | No se guarda nada. | "Selecciona un vehículo de la lista." La A y la B quedaron con la misma cantidad de ingresos. ([captura 45](<../Evidencias de sistema/Aplicación/Capturas/45-ingreso-vehiculo-otra-empresa.png>)) | ✅ |
| **7** Otro `empresa_id` | Con la cuenta A, agregar al formulario `empresaId` y `empresa_id` con el id de B, y registrar $7.777. | El ingreso queda en la empresa de la sesión. | Se guardó en la A; la B siguió con 1 ingreso. | ✅ |

**Con la base de datos caída.** Con la sesión iniciada en la A, se apagó la base y se abrió "Ingresos": "No pudimos cargar los ingresos. Puede ser un problema de conexión. Intenta nuevamente.", sin detalles técnicos, igual que el resto de la aplicación (CP-FUN-14). Así se revisó que la corrección de ERR-06 no cambia esa pantalla. ([captura 46](<../Evidencias de sistema/Aplicación/Capturas/46-ingresos-sin-base.png>))

---

## 5. Verificación en la base de datos

Consulta de solo lectura al terminar:

| Empresa | Fecha | Monto | Vehículo | Anulado |
|---|---|---|---|---|
| Nueva | 06-12-2026 | 150000 | — | No |
| A | 20-11-2026 | 80000 | BBCD12 | No |
| A | 02-12-2026 | 175000 | — | No |
| A | 03-12-2026 | 150000 | FGHJ34 | Sí |
| A | 05-12-2026 | 45500 | HJKL78 | No |
| A | 06-12-2026 | 150000 | BBCD12 | No |
| A | 06-12-2026 | 7777 | — | No |
| B | 06-12-2026 | 99000 | KLPR56 | No |

Ningún monto no válido quedó guardado, el anulado sigue en la tabla y cada ingreso está en la empresa de quien lo registró.

---

## 6. Relación con los requisitos

| Criterio de JOA-56 | Caso | Estado |
|---|---|---|
| 1. Una empresa nueva lo tiene desactivado y se activa y desactiva en "Mi empresa" | CP-FUN-40, pasos 1, 2 y 4 | ✅ |
| 2. Desactivado, no está en el menú y sus pantallas dicen "No encontrado" | CP-FUN-40, pasos 4 y 5 | ✅ (con ERR-06 corregido) |
| 3. Desactivar y activar no borra ni cambia los ingresos | CP-FUN-40, pasos 5 y 6 | ✅ |
| 4. Registrar con fecha y monto, con o sin vehículo y descripción | CP-FUN-41, pasos 1 a 3 | ✅ |
| 5. Montos y fechas no válidos se rechazan sin guardar | CP-FUN-41, pasos 4 y 5 | ✅ |
| 6. Corregir y anular; el anulado no se borra, no suma y no se modifica | CP-FUN-41, pasos 6 a 8, y CP-FUN-42, paso 6 | ✅ |
| 7. Listado del período con su total y filtro por vehículo | CP-FUN-42 | ✅ |
| 8. Separación entre empresas y `empresa_id` alterado | CP-SEG-16 | ✅ |

Con esto, PB-21, PB-22 y PB-23 tienen sus casos de SIM-04 aprobados, que es lo que pide [JOA-08](JOA-08_Product_Backlog.md) para pasarlos a Terminado.

---

## 7. Errores y observaciones

| ID | Severidad | Qué pasó | Cómo se cerró |
|---|---|---|---|
| **ERR-05** | Bloqueante | El PR #142 trae la migración `20261206120000_ingresos`, que agrega la columna `empresa.modulo_ingresos`. El PR se unió a `main` y se publicó (04:14 UTC del 06-12-2026), pero la migración no se aplicó antes en producción, como pide [SIM-10](SIM-10_Despliegue_Vercel.md) (sección 4.2). Como la sesión lee esa columna en cada página, después de iniciar sesión todas las pantallas mostraban "No pudimos cargar…". El inicio de sesión sí cargaba, así que el monitor de UptimeRobot (CP-REN-05), que revisa `/login`, no lo detectó. Se reprodujo en local borrando la columna: Inicio, Vehículos, Conductores y Turnos mostraron su pantalla de error. ([captura 47](<../Evidencias de sistema/Aplicación/Capturas/47-sin-migracion-vehiculos.png>)) | José aplicó la migración en producción con `npm run db:deploy` a las 04:49 UTC (01:49 en Chile). En `_prisma_migrations` aparece `20261206120000_ingresos`. Fueron 35 minutos de madrugada. |
| **ERR-06** | Menor | Con el módulo desactivado, `/ingresos` mostraba "No encontrado", pero respondía con el código 200 en vez de 404 (JOA-56, sección 2). La página está dentro de "Cargando ingresos…" (`loading.tsx`), y cuando revisaba el módulo la respuesta ya había salido con 200. `/ingresos/nuevo` y la ficha sí respondían 404. | `src/app/ingresos/(listado)/layout.tsx` revisa el módulo antes de "Cargando ingresos…", y `contextoDeIngresos()` se consulta una vez por solicitud. Probado de nuevo: las tres direcciones responden 404, y con la base caída se ve la pantalla de error de ingresos. |

Observaciones menores, que no bloquean ningún criterio:

| ID | Dónde | Observación | Qué se propone |
|---|---|---|---|
| OBS-01 | Módulo desactivado | La pestaña de `/ingresos` y `/ingresos/nuevo` sigue diciendo "Ingresos" o "Registrar ingreso" aunque la página diga "No encontrado". Además, el enlace "Volver a los ingresos" lleva a otra página "No encontrado". | Que con el módulo desactivado el enlace vuelva al inicio. Prioridad baja; lo decide Joaquín como PO. **Corregida en JOS-31** (06-12-2026), a la espera de la revisión de Joaquín: con el módulo desactivado, la pestaña dice "No encontrado" y el enlace dice "Volver al inicio" ([captura 48](<../Evidencias de sistema/Aplicación/Capturas/48-ingresos-desactivado-volver-al-inicio.png>)). |
| OBS-02 | Total del período | En un período donde solo hay ingresos anulados, dice "0 ingresos" y la lista muestra el anulado. Es correcto, porque cuenta los que suman, pero puede confundir. | Decir, por ejemplo, "0 ingresos (1 anulado)". Prioridad baja; lo decide Joaquín. **Corregida en JOS-31** (06-12-2026), a la espera de la revisión de Joaquín: dice "0 ingresos (1 anulado)" ([captura 49](<../Evidencias de sistema/Aplicación/Capturas/49-ingresos-total-con-anulados.png>)). |

**Para que ERR-05 no se repita:** antes de unir un PR que traiga una carpeta nueva en `Base de datos/migrations`, alguien aplica `npm run db:deploy` en producción y lo anota en el PR (SIM-10, sección 4.2). Que la GitHub Action quede en verde no lo asegura, porque nunca migra producción.

---

## 8. Checklist de JOS-29

- [x] Pruebas automáticas completas: 174 unitarias y 72 de integración (sección 3).
- [x] Casos manuales ejecutados con la Empresa A, la B y una empresa nueva: 8 de 8 criterios de JOA-56 (sección 4).
- [x] Capturas 33 a 47 en `Evidencias de sistema/Aplicación/Capturas`.
- [x] Resultados confirmados en la base con una consulta de solo lectura (sección 5).
- [x] ERR-05 y ERR-06 registrados y cerrados, y ERR-06 probado de nuevo (sección 7).
- [x] Estados de CP-FUN-40 a 42 y CP-SEG-16 actualizados en SIM-04.
- [ ] Tarjeta [JOS-29] en el tablero.
- [ ] Revisión de Joaquín en el PR.
