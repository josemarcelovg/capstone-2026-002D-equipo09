# SIM-04 · Plan de pruebas

| | |
|---|---|
| **Tarea** | [SIM-04] Definir el plan de pruebas |
| **Responsable** | Simón Jofré (Scrum Master) |
| **Revisión** | Joaquín Orellana (requisitos y backlog) y José Vargas (rendimiento y datos) |
| **Estado** | Aprobado por el equipo; en ejecución: 102 de 102 casos vigentes aprobados (4 retirados con el módulo de ingresos) (sección 9) |
| **Fecha** | 21-10-2026 · actualizado el 22-10-2026 (pruebas de integración), el 27-10-2026 (encabezados de seguridad), el 28-10-2026 (decisiones de la reunión del 27-10), el 29-10-2026 (casos de conductores), el 02-11-2026 (resultados de SIM-08, entrega final en la semana 15, y CP-SEG-13 y ERR-01 con JOS-07), el 04-11-2026 (avisos por correo), el 09-11-2026 (versión publicada) y el 10-11-2026 (avisos con la base de datos, pruebas de rendimiento y resultados de SIM-12), el 11-11-2026 (estado de todos los casos, sección 9, y casos pendientes de la primera entrega en SIM-13), el 15-11-2026 (CP-FUN-27 y 28 con un envío real) , el 20-11-2026 (ERR-03, dependencias vulnerables), el 02-12-2026 (tipo de prueba en el nombre de los archivos y ERR-04), el 03-12-2026 (casos de turnos y del resumen de la flota, detallados en SIM-14 y aprobados en SIM-15, y tiempo de guardar y teclado en la versión publicada, en SIM-17), el 05-12-2026 (resultados de José Vargas: teléfono real, otros navegadores, Outlook, datos después de publicar, avisos en producción, disponibilidad y respaldo de la base; y, en local, fallas de la base con la sesión iniciada y sesión vencida), el 06-12-2026 (CP-REN-03 con 100 vehículos en la versión publicada, en SIM-17; casos del módulo de ingresos en JOS-29, con ERR-05 y ERR-06; CP-SEG-09 con el cierre a los 40 minutos sin uso; Firefox y Chrome para Android simulado, en CP-COM-04; y CP-INT-35, la ruta de salud para el monitor, en JOS-32; y Lighthouse de CP-REN-01 y CP-USA-03 en la versión publicada, en SIM-17; umbrales de JOA-05 confirmados, JOS-38; el segundo monitor de UptimeRobot, sobre `/api/salud`, en CP-REN-05, y el respaldo del 06-12-2026 en CP-REN-06, JOS-39; y Chrome en un Android real, en CP-COM-04, JOS-40), el 07-12-2026 (segunda ronda de la prueba con usuarios, en SIM-16; y CP-REN-07: otro integrante levanta el proyecto con Docker siguiendo el README) y el 09-12-2026 (casos de la carga masiva, el reporte para clientes, las mantenciones y los arreglos de la tercera ronda, aprobados en SIM-18, y ERR-07; y cuarta ronda de la prueba con usuarios, con CP-USA-02 aprobado, en SIM-16) y el 13-12-2026 (CP-REN-05 aprobado con las capturas de UptimeRobot) |

Este plan define cómo se prueba MicroLogist: qué tipos de prueba hay, con qué técnicas se ejecutan, en qué entorno y con qué datos, cuándo se hacen y cómo se registran los resultados y los errores. Cada caso de prueba tiene un identificador que no cambia, y cada requisito de [JOA-05](JOA-05_Requisitos_No_Funcionales.md) queda cubierto por al menos un caso (sección 10). Los casos de la primera entrega ya tienen un estado, gracias a la ejecución de [SIM-03](SIM-03_Pruebas_Primera_Entrega.md). Lo marcado como **[POR CONFIRMAR]** todavía no es una decisión del equipo.

---

## 1. Objetivo y alcance

**Objetivo:** comprobar antes de cada entrega que MicroLogist hace lo acordado en [JOA-01](JOA-01_Reglas_Modulo_Vehiculos.md) y en el [Product Backlog](JOA-08_Product_Backlog.md), y que cumple los requisitos no funcionales de JOA-05, con evidencia que cualquier integrante pueda revisar.

| Etapa | Qué se prueba | Nivel de detalle de los casos |
|---|---|---|
| **Primera entrega** | Inicio y cierre de sesión, vehículos y separación entre empresas (PB-01 a PB-07). | Detallados; la mayoría ya ejecutados en SIM-03. |
| **MVP completo** | Conductores, documentos, avisos por correo y turnos (PB-08 a PB-20). | Un caso por ítem del backlog. Se detallan cuando exista el documento de reglas de cada módulo, como pide la sección 8 de JOA-08. |
| **Opcional** | Ingresos (PB-21 a PB-23). | Igual que el MVP, si el módulo se hace. |

**Fuera de alcance:** lo que JOA-01 deja fuera del producto (sección 1.4: GPS, aplicación nativa, avisos por WhatsApp o SMS, pagos, integraciones externas). Tampoco se hacen pruebas de carga masiva ni auditorías de seguridad externas.

---

## 2. Tipos de prueba

JOA-05 (sección 7) partía con cuatro tipos y dejaba pendiente qué hacer con rendimiento y disponibilidad. El equipo acordó el 27-10-2026 agregar un quinto tipo, *Rendimiento y disponibilidad*, para que esos requisitos no queden sin caso.

La revisión de las evidencias de Fase 1 y 2 (corte del 20-10-2026) pidió además cubrir las pruebas de **integración** con pruebas reales en el código. Por eso se agrega un sexto tipo, *Integración*, con casos automáticos (sección 6.6).

| Tipo | Qué comprueba | Requisitos que cubre | Prefijo de los casos |
|---|---|---|---|
| **Funcionales** | Que el sistema hace lo que dicen JOA-01 y el backlog. | Criterios de JOA-01 e ítems PB-xx; RNF-USA-03, RNF-USA-04, RNF-USA-05, RNF-DIS-02 y RNF-DIS-04 | `CP-FUN` |
| **Seguridad** | Acceso solo con sesión, separación entre empresas, validación en el servidor y manejo de secretos. | RNF-SEG-01 a RNF-SEG-10 | `CP-SEG` |
| **Compatibilidad** | Que funciona en celular, tablet, computador y en los navegadores acordados. | RNF-COM-01 a RNF-COM-05 | `CP-COM` |
| **Usabilidad** | Que se aprende sin ayuda, que los usuarios lo encuentran útil y que es accesible. | RNF-USA-01, RNF-USA-02 y RNF-USA-06 | `CP-USA` |
| **Rendimiento y disponibilidad** | Tiempos de carga y respuesta, volumen de datos, disponibilidad, respaldo y facilidad para levantar el proyecto. La parte de la base de datos tiene pruebas automáticas en el código (sección 6.5). | RNF-REN-01 a RNF-REN-04, RNF-DIS-01, RNF-DIS-03 y RNF-DIS-05 | `CP-REN` |
| **Integración** | Que las partes funcionan juntas: la validación de la aplicación con la base de datos real (Prisma y PostgreSQL), y la aplicación levantada con Supabase Auth y la API de Supabase. | RNF-SEG-01, RNF-SEG-02, RNF-SEG-05, RNF-SEG-06 y RNF-DIS-02 (complementa los casos `CP-FUN` y `CP-SEG`) | `CP-INT` |

Los identificadores `CP-xxx-nn` no se reutilizan ni se renumeran, igual que los `PB-xx` y los `RNF-xxx-nn`.

Las pruebas automáticas están en `Aplicación/tests/` y cada archivo deja ver su tipo en el nombre: las unitarias en la carpeta (`vehiculos.test.ts`, `seguridad.test.ts`), las de integración en `tests/integracion/` (`*.integration.test.ts`) y las de rendimiento en `tests/rendimiento/` (`*.performance.test.ts`). El tipo va en el nombre desde el 02-12-2026, porque la revisión del 29-11 solo reconoció las unitarias y las de seguridad.

---

## 3. Técnicas

| Técnica | Para qué se usa | Cómo |
|---|---|---|
| **Pruebas unitarias automáticas** | Reglas que no dependen de la pantalla ni de la base: validación de vehículos y reglas de acceso. | `npm test` desde `Evidencias de sistema/Aplicación` (hoy 109 pruebas en `tests/`). Corren en cada PR de código (DoD, sección 3.1). |
| **Pruebas de integración automáticas** | Que la aplicación, la base de datos y Supabase funcionan juntas (sección 6.6). | `npm run test:integracion` desde `Aplicación` (hoy 24 pruebas en `tests/integracion/`). Usan el `.env`. Las de base de datos trabajan dentro de transacciones que se deshacen, así que no dejan datos; las de la aplicación necesitan `npm run dev` corriendo y solo leen. |
| **Pruebas manuales en el navegador** | Flujos completos, como los vería el usuario. | Con las cuentas de prueba de la Empresa A y la Empresa B. |
| **Solicitudes alteradas** | Comprobar que el servidor protege los datos aunque el navegador mande otra cosa. | Herramientas del navegador: modificar la solicitud antes de enviarla (por ejemplo, cambiar un id o agregar `empresa_id`). |
| **Consultas de solo lectura a la base de datos** | Confirmar el efecto real de una acción, sin confiar solo en lo que dice la pantalla. | Consultas `select` sobre la tabla del módulo, antes y después de probar. Nunca se modifican datos a mano. |
| **Mediciones** | Tiempos de carga y de respuesta, accesibilidad. | Lighthouse en Chrome y pestaña "Red" de las herramientas del navegador, con limitación de red cuando el caso lo pide. |
| **Pruebas con usuarios** | Usabilidad (RNF-USA-01 y RNF-USA-02). | Sección 6.4. |
| **Revisión** | Requisitos que se comprueban leyendo configuración, código o historial. | Esquema de Prisma, configuración de Supabase Auth, historial de git y `npm audit`. |

---

## 4. Entornos y datos

| Entorno | Para qué | Notas |
|---|---|---|
| **Local con Supabase** | La mayoría de los casos. | `npm run dev` desde `Aplicación`, Node.js 24, `.env` con el proyecto `micrologist-dev` ([SIM-02](SIM-02_Inicio_de_Sesion.md), sección 5). |
| **Local con Docker** | Revisar la aplicación sin claves de Supabase. | No sirve para las pruebas de acceso: en Docker no se inicia sesión ([JOS-05](JOS-05_Entorno_Docker.md)). Las pruebas de integración con la base de datos sí corren con la base de Docker; las que necesitan Supabase se saltan con un aviso. |
| **Versión desplegada (Vercel)** | HTTPS, rendimiento, disponibilidad y persistencia tras volver a desplegar. | Se despliega en la Iteración 4, del 02-11 al 15-11 (SIM-10). |

**Datos de prueba:**

- Las dos empresas ficticias del seed y sus cuentas de prueba: `admin.empresa.a@micrologist.cl` (Empresa A) y `admin.empresa.b@micrologist.cl` (Empresa B).
- Los vehículos que se crean al probar llevan patentes fáciles de reconocer, que empiezan con `SIM` (por ejemplo, `SIMT03`), y se anotan en el registro de cada ejecución, porque la aplicación no elimina vehículos.
- Las pruebas de integración crean sus propias empresas, con «(prueba de integración)» en el nombre, y sus vehículos dentro de una transacción que se deshace al terminar. No usan las cuentas de prueba ni dependen del seed, y su última prueba comprueba que no quedó ninguna empresa de prueba en la base.
- No se usan datos personales reales. Las contraseñas de las cuentas de prueba no se escriben en ningún documento ni archivo del repositorio.

---

## 5. Severidad y criterios de entrada y de salida

**Severidad de un error:**

| Severidad | Cuándo |
|---|---|
| **Bloqueante** | Impide completar un flujo principal, pierde datos o deja ver o modificar datos de otra empresa. |
| **Mayor** | Una funcionalidad falla, pero hay una forma de seguir; o un requisito de seguridad que no expone datos no se cumple. |
| **Menor** | Problemas de presentación o de texto que no impiden usar el sistema. |

**Criterios de entrada** (antes de ejecutar las pruebas de una etapa):

- `npm run build`, `npm run lint` y `npm test` sin errores (DoD, sección 3.1).
- `npm run test:integracion` sin errores, con la aplicación levantada y el `.env` del proyecto de desarrollo.
- El código a probar está en `main` o en la rama del PR, y se anota el commit.
- El entorno y las cuentas de prueba están listos (sección 4).

**Criterios de salida** (para dar por probada una etapa):

- El 100 % de los casos de la etapa ejecutados.
- 0 errores bloqueantes y 0 errores mayores de seguridad abiertos.
- Los errores menores registrados, con responsable.
- La evidencia guardada (sección 8).

---

## 6. Casos de prueba

**Estados:** ✅ Aprobado · 🟡 Parcial (se probó una parte) · ❌ No aprobado · ⏳ Pendiente · 📝 Por detallar (falta el documento de reglas del módulo).

### 6.1 Funcionales (`CP-FUN`)

**Primera entrega**

| ID | Qué se comprueba | Resultado esperado | Origen | Estado |
|---|---|---|---|---|
| CP-FUN-01 | Iniciar sesión con credenciales correctas. | Entra y ve el listado de su empresa. | JOA-01 7.1, PB-01 | ✅ SIM-03 (21-10-2026) |
| CP-FUN-02 | Registrar un vehículo válido. | Se guarda y sigue al recargar. | JOA-01 7.5, PB-04, RNF-DIS-02 | ✅ SIM-03 |
| CP-FUN-03 | Registrar una patente que ya existe en la empresa. | Mensaje de duplicado; no se crea nada. | JOA-01 7.6, PB-04 | ✅ SIM-03 |
| CP-FUN-04 | Escribir la patente con minúsculas, espacios o guion. | Se guarda normalizada (`fghj-34` → `FGHJ34`). | JOA-01 7.7, PB-04 | ✅ SIM-03 |
| CP-FUN-05 | Enviar campos obligatorios vacíos y datos fuera de formato. | Cada campo muestra su error en español, con los mensajes de JOA-01; no se guarda nada. | JOA-01 7.8, RNF-USA-03 | ✅ SIM-03 |
| CP-FUN-06 | Listado: columnas, orden por patente, búsqueda por patente, filtro por estado y mensaje cuando no hay vehículos. | Lo que pide PB-05 y la sección 4 de JOA-01. | PB-05 | ✅ [SIM-13](SIM-13_Casos_Pendientes_Primera_Entrega.md) (11-11-2026); el mensaje sin vehículos, en el código, porque las dos empresas de prueba tienen vehículos |
| CP-FUN-07 | Ver el detalle de un vehículo y editarlo. | Los cambios se guardan y siguen al recargar; vuelve al listado con mensaje. | JOA-01 7.9, PB-06, RNF-DIS-02 | ✅ SIM-03 |
| CP-FUN-08 | Cambiar la patente al editar. | Se vuelven a validar el formato y que no esté duplicada. | PB-06 (criterio 3) | ✅ SIM-13 |
| CP-FUN-09 | Desactivar y reactivar un vehículo. | Pide confirmación; sale del listado normal; aparece con "Incluir inactivos"; se puede reactivar. | JOA-01 7.10, PB-07, RNF-USA-04 | ✅ SIM-03 |
| CP-FUN-10 | Cerrar sesión. | Vuelve a la pantalla de inicio de sesión. | PB-02 (criterio 1) | ✅ SIM-03 |
| CP-FUN-11 | Errores en un formulario con datos ya escritos. | Los mensajes están en español, junto a su campo, y no se borra lo que el usuario escribió. | RNF-USA-03, RNF-USA-04 | ✅ SIM-13 |
| CP-FUN-12 | Guardar con una conexión lenta (simulada en el navegador). | Se ve un estado de carga y termina con un mensaje de confirmación o de error. | RNF-USA-05 | ✅ SIM-13. Con la conexión caída en vez de lenta se encontró ERR-02, corregido el mismo día (sección 9) |
| CP-FUN-13 | Persistencia al recargar, al cerrar sesión y al volver a desplegar. | 0 registros perdidos. | RNF-DIS-02 | ✅ Recargar y cerrar sesión aprobados en SIM-03. Volver a desplegar, aprobado el 05-12-2026 (José Vargas): en producción, con la Empresa A, siguen los vehículos del seed de noviembre y los turnos cargados el 21-11 (por ejemplo, el turno anulado de FGHJ-34 del 22-11, con su motivo), después de 5 publicaciones (22-11, 23-11, 02-12, 03-12 y 04-12, PR #120 a #133) |

**MVP completo**

| ID | Qué se comprueba | Origen | Estado |
|---|---|---|---|
| CP-FUN-14 | Si la base de datos o el proveedor de correo no responden, el usuario ve un mensaje claro y no se pierden datos. | RNF-DIS-04 | ✅ 05-12-2026, en local (versión compilada, base de desarrollo, Empresa A), con la sesión iniciada y la base cortada: la aplicación se levantó apuntando a un puerto cerrado, sin tocar el `.env`. Con el formulario de vehículo lleno, "Registrar vehículo" mostró "No pudimos guardar el vehículo. Intenta nuevamente." y todo lo escrito siguió en el formulario (se probó 2 veces). Con la base de vuelta, el mismo botón guardó sin reescribir nada ("Vehículo registrado correctamente."; SIMF-01, desactivado después). Inicio, Vehículos, la ficha de un vehículo, Conductores, Turnos, Asignar turno, Documentos y Mi empresa muestran "No pudimos cargar …" con el botón "Intentar de nuevo"; con la base de vuelta, ese botón cargó Asignar turno sin recargar la página. Correo: un envío que falla queda `fallido`, no se reintenta el mismo día y se manda al día siguiente (CP-INT-26, ejecutado otra vez el 05-12-2026 con CP-INT-24 a 28: 5 de 5). Observación menor: con la base cortada, la pestaña del navegador de la ficha del vehículo muestra la dirección en vez del título |
| CP-FUN-20 | Registrar un conductor: válido, con RUT y teléfono que se normalizan, con dígito verificador incorrecto, con un RUT que ya existe (también inactivo) y con campos vacíos o fuera de formato. | PB-08, JOA-09 criterios 1 a 5 | ✅ [SIM-08](SIM-08_Pruebas_Conductores.md) (02-11-2026) |
| CP-FUN-21 | Listado (solo activos, por nombre), búsqueda por nombre y por RUT con o sin puntos, mensaje sin conductores y edición. | PB-09, JOA-09 criterios 6 a 8 | ✅ SIM-08 |
| CP-FUN-22 | Desactivar con confirmación, ver con "Incluir inactivos" y reactivar. | PB-10, JOA-09 criterio 9 | ✅ SIM-08 |
| CP-FUN-23 | Registrar un documento: uno válido de un vehículo y uno de un conductor (siguen al recargar); con un tipo que no corresponde al dueño, sin dueño o con un dueño inactivo; un segundo documento del mismo tipo para el mismo dueño; con fecha vacía, inexistente o fuera de rango, y con una fecha pasada dentro del rango. | PB-11, JOA-10 criterios 1 a 4 | ✅ [SIM-12](SIM-12_Pruebas_Documentos_Empresa_y_Conductor.md) (10-11-2026) |
| CP-FUN-24 | Estado y listados: "Vigente", "Por vencer" con los días que faltan, "Vence hoy" y "Vencido"; orden por vencimiento y filtros por estado y tipo; documentos de dueños inactivos solo con "Incluir inactivos"; sección "Documentos" de la ficha del vehículo y del conductor con "Agregar documento"; mensaje cuando no hay documentos. | PB-12, JOA-10 criterios 5 a 10 | ✅ SIM-12 (el criterio 6, con `tests/fechas.test.ts` y `tests/documentos.test.ts`) |
| CP-FUN-25 | Renovar un documento vencido con una fecha futura y cambiar su dueño a otro vehículo; cambiarlo de un vehículo a un conductor no se permite. | PB-13, JOA-10 criterios 11 y 12 | ✅ SIM-12 |
| CP-FUN-26 | Ver y editar en "Mi empresa" el nombre, el correo de contacto y el teléfono; el correo es obligatorio y se valida su formato. | PB-14, criterios 1 y 2 (el 3 lo cubren CP-INT-24 y CP-FUN-27) | ✅ SIM-12 |
| CP-FUN-27 | Aviso por correo, con fechas controladas: un documento que vence en 30, 7 o 1 días, o hoy, aparece en el correo del día con los días que faltan; uno a 31 días o vencido, no; uno a 5 días recibe solo el de 7. Un correo por empresa en su `email_contacto`, sin documentos de otra empresa ni de dueños inactivos. | PB-15, JOA-13 criterios 1 a 7 | ✅ 15-11-2026: envío real en producción, una licencia a 3 días llegó con el aviso de 7 y "Vence en 3 días" ([SIM-11](SIM-11_Alertas_por_Correo.md), sección 5); las demás reglas, en `tests/avisos.test.ts` y con la base de datos en CP-INT-24 (10-11-2026) |
| CP-FUN-28 | Registro y duplicados: cada aviso queda en `aviso_enviado`; una segunda ejecución el mismo día no repite nada; un envío fallido se reintenta al día siguiente; un documento renovado vuelve a recibir sus avisos. | PB-16, JOA-13 criterios 8 a 11 | ✅ 15-11-2026: con envíos reales, cada aviso quedó en `aviso_enviado` y una segunda ejecución no repitió el ya enviado (SIM-11, sección 5); el reintento al día siguiente y el documento renovado, con la base de datos en CP-INT-24 a CP-INT-28 (10-11-2026) |
| CP-FUN-33 | Conductor asignado: elegirlo al registrar y al editar un vehículo, o dejarlo sin conductor (solo aparecen los activos de la empresa); la ficha del vehículo muestra al conductor y sus documentos con su estado; un conductor con varios vehículos; al desactivarlo, sus vehículos quedan sin conductor y la confirmación lo avisa, y al reactivarlo no se vuelven a asignar; la ficha del conductor muestra sus vehículos con enlace. | PB-24, criterios 1 a 5 | ✅ SIM-12 |

**Turnos y resumen de la flota** (detallados en SIM-14 con los criterios de [JOA-14](JOA-14_Reglas_Modulo_Turnos.md) y [JOA-50](JOA-50_Reglas_Resumen_Flota.md); se ejecutaron el 03-12-2026 con las dos empresas en [SIM-15](SIM-15_Pruebas_Turnos_y_Resumen.md))

| ID | Qué se comprueba | Resultado esperado | Origen | Estado |
|---|---|---|---|---|
| CP-FUN-29 | Asignar un turno en "Turnos" > "Asignar turno": uno válido; el mismo vehículo y conductor en otra jornada del mismo día; un vehículo o un conductor que ya tiene turno en esa fecha y jornada; las listas de vehículos y conductores; una fecha pasada, hoy, el último día permitido (hoy + 60) y el día siguiente; cada campo vacío. | El turno válido aparece en la vista de ese día, también después de recargar, con "Turno asignado correctamente."; en otra jornada del mismo día se permite. Las listas muestran solo los vehículos y conductores activos de la empresa, y marcan los que ya tienen turno en esa fecha y jornada. El vehículo o conductor repetido muestra "BBCD-12 ya tiene un turno el … en la mañana." (o el mensaje del conductor) y no se guarda nada. Hoy y hoy + 60 se aceptan; antes o después, "La fecha debe estar entre hoy y el …". Cada campo vacío muestra su mensaje junto al campo. | PB-17, JOA-14 criterios 1 a 4 | ✅ SIM-15 |
| CP-FUN-30 | Ver los turnos: la vista del día con "Día anterior", "Hoy", "Día siguiente" e "Ir a la fecha"; los filtros por vehículo y por conductor, con y sin "Ocultar anulados"; un día sin turnos; turnos cuyo vehículo pasó a mantención o fue desactivado, o cuyo conductor fue desactivado. | Abre en la fecha de hoy y muestra los bloques Mañana, Tarde y Noche, con la patente, el número interno y el conductor de cada turno; los botones y la fecha cambian de día. Los filtros muestran los turnos desde hoy, ordenados por fecha y jornada, y sin los anulados mientras "Ocultar anulados" está marcado. Un día sin turnos muestra "No hay turnos para este día" y el botón "Asignar turno". Cada turno afectado muestra en texto "Vehículo en mantención", "Vehículo inactivo" o "Conductor inactivo". | PB-18, JOA-14 criterios 5 a 8 | ✅ SIM-15 |
| CP-FUN-31 | Editar y anular: editar un turno de hoy en adelante, también hacia una fecha y jornada donde su vehículo o conductor ya tiene turno; abrir un turno pasado y uno anulado; anular con motivo y sin motivo; asignar otro turno con el vehículo y el conductor que liberó el anulado; desactivar un vehículo y un conductor que tienen turnos desde hoy. | Editar guarda con las mismas validaciones de CP-FUN-29 y vuelve al día con "Los cambios del turno se guardaron."; un turno pasado o anulado no se puede editar ni anular ("Este turno ya no se puede modificar."). "Anular turno" pide confirmación con la jornada, la fecha, la patente y el conductor ("¿Anular el turno de la mañana del …?"), guarda el motivo si se escribió y muestra el turno como "Anulado", con su motivo; el vehículo y el conductor quedan libres para esa jornada. Al desactivar, la confirmación dice cuántos turnos tiene desde hoy, y esos turnos no se anulan: quedan con su aviso. | PB-19, JOA-14 criterios 9 a 11 | ✅ SIM-15 |
| CP-FUN-32 | Resumen de la flota en "Inicio": los vehículos activos, en mantención, inactivos y el total; los documentos vencidos, por vencer y los que vencen hoy; hacer clic en cada número y contar el listado; documentos de vehículos o conductores inactivos; un documento que vence hoy; la pantalla después de iniciar sesión y el menú; una empresa sin vehículos o sin documentos, y una con todos sus documentos al día. | Cada número lleva a su listado filtrado (JOA-50, sección 3) y el listado muestra exactamente esa cantidad. Los documentos de dueños inactivos no se cuentan. Un documento que vence hoy cuenta como por vencer y aparece en "1 vence hoy"; desde el día siguiente cuenta como vencido. Al iniciar sesión se llega a "Inicio", que es la primera opción del menú. Sin vehículos o sin documentos se ve "Todavía no tienes vehículos registrados." o "Todavía no tienes documentos registrados." con el botón para registrar; con todo al día, "Tus documentos están al día: ninguno vencido ni por vencer en los próximos 30 días.". | PB-20, JOA-50 criterios 1 a 9 | ✅ SIM-15 |

**Opcional**

| ID | Qué se comprueba | Resultado esperado | Origen | Estado |
|---|---|---|---|---|
| CP-FUN-40 | Activar y desactivar el módulo de ingresos en "Mi empresa": una empresa nueva; activarlo; registrar un ingreso; desactivarlo (cancelar y aceptar la confirmación); abrir `/ingresos`, `/ingresos/nuevo` y la ficha del ingreso por su dirección; activarlo de nuevo. | La empresa nueva lo tiene "Desactivado" y el menú no muestra "Ingresos". Al activarlo aparece "Ingresos" en el menú. Al desactivarlo se pide confirmación; desactivado, el menú no lo muestra y las tres direcciones responden "No encontrado". Al activarlo de nuevo, el ingreso sigue ahí con el mismo monto. | PB-21, JOA-56 criterios 1 a 3 | ➖ Retirado el 09-12-2026: el equipo quitó el módulo de ingresos (JOA-56). Se había aprobado el 06-12-2026 en JOS-29 |
| CP-FUN-41 | Registrar, editar y anular: un ingreso con vehículo y descripción; uno sin vehículo; montos `150000`, `150.000` y `$150.000`; monto vacío, `0`, `-500`, `1500,5` y `1.000.000.000`; fecha de hoy, una pasada y una futura; editar un ingreso; anularlo (cancelar y aceptar); abrir el anulado. | Los válidos vuelven al listado del mes con "Ingreso registrado correctamente." y el monto como $150.000. Cada dato inválido muestra su mensaje junto al campo (JOA-56, sección 4) y no se guarda nada. Editar guarda con "Los cambios del ingreso se guardaron.". "Anular ingreso" pide confirmación con el monto, la fecha y la patente; el anulado queda tachado con "Anulado", no se borra y su ficha dice "Este ingreso está anulado y ya no se puede modificar.". | PB-22, JOA-56 criterios 4 a 6 | ➖ Retirado el 09-12-2026: el equipo quitó el módulo de ingresos (JOA-56). Se había aprobado el 06-12-2026 en JOS-29 |
| CP-FUN-42 | Ver los ingresos de un período: abrir "Ingresos" sin filtros; elegir otro período; un período sin ingresos; "Desde" posterior a "Hasta" y un período de más de un año; filtrar por vehículo; un período con un ingreso anulado. | Sin filtros muestra el mes en curso hasta hoy. El total suma solo los no anulados y coincide con la suma a mano. Sin ingresos se ve "No hay ingresos en este período". Un período no válido muestra su mensaje y el mes en curso. El filtro por vehículo muestra solo sus ingresos y su total. | PB-23, JOA-56 criterio 7 | ➖ Retirado el 09-12-2026: el equipo quitó el módulo de ingresos (JOA-56). Se había aprobado el 06-12-2026 en JOS-29 |
| CP-FUN-43 | Carga masiva de vehículos: pegar 4 filas copiadas desde Excel; un CSV con punto y coma y tildes; una planilla con un tipo desconocido, una patente repetida en la planilla y una ya registrada; una sin los títulos obligatorios. | Las correctas se registran todas juntas y el listado dice "Se registraron 4 vehículos.". Con errores, cada fila dice cuál y en qué fila, y no se guarda ninguna. Sin títulos, dice cuáles faltan. | JOA-57 criterios 1 a 4 | ✅ SIM-18. Con la tabla de revisión, la página se sale de una pantalla de 360 px: ERR-07 (sección 9) |
| CP-FUN-44 | Reporte para clientes: un vehículo con todo vigente, uno con un documento vencido y uno sin SOAP; imprimir y guardar como PDF. | Dice "Documentación al día" solo en el primero; en los otros, en rojo, cuántos están vencidos o sin registrar. Al imprimir no salen el menú ni los botones. | JOA-57 criterios 5 y 6 | ✅ SIM-18. La impresión se revisó aplicando en pantalla las reglas de impresión de la página; no se guardó el PDF |
| CP-FUN-45 | Registrar y anular mantenciones: solo lo obligatorio; con kilómetros "125.000", costo "$180.000" y próxima; fecha futura, sin tipo, descripción de 2 letras, próxima fecha anterior y próximos km menores; anular una (cancelar y aceptar); un vehículo inactivo. | Se guardan y se ven en la ficha con lo gastado; los inválidos muestran el error en su campo; la anulada queda tachada y no suma; el vehículo inactivo no ofrece registrar. | JOA-58 criterios 1, 2, 5 y 6 | ✅ SIM-18. Los botones del diálogo de anular son "Volver" y "Anular mantención" |
| CP-FUN-46 | Próxima mantención y aviso en Inicio: próxima fecha en 10 días; otra vencida ayer; una por km con 500 km de margen; luego una mantención nueva con próxima fecha en 6 meses. | "Mantención próxima" y "Pronto" en Inicio; "Atrasada" para la vencida; la nueva saca al vehículo de Inicio. Los inactivos no aparecen. | JOA-58 criterios 3, 4 y 6 | ✅ SIM-18 |
| CP-FUN-47 | Carga masiva de conductores: una planilla correcta; una con nombre sin apellido, RUT con dígito malo, teléfono corto, RUT repetido en la planilla y uno ya registrado (activo y desactivado); registrar solo las correctas. | Las correctas se registran y el listado dice cuántas y cuántas filas quedaron fuera. Cada error dice cuál y en qué fila. | JOA-59 criterio 4 | ✅ SIM-18 (reglas también probadas en `tests/importar-conductores.test.ts`). Con la tabla de revisión, la página se sale de una pantalla de 360 px: ERR-07 (sección 9) |
| CP-FUN-48 | Arreglos de la tercera ronda: correo de soporte en el login; un vehículo sin SOAP y un conductor sin licencia; "+ SOAP"; aviso del turno con documentos vencidos; ayuda del estado al elegir "Inactivo"; carga de vehículos con 1 fila con error. | Se ve contacto@micrologist.cl; el aviso y la lista de faltantes aparecen en Inicio y Documentos y abren el formulario con el tipo elegido; el aviso del turno da la fecha; la ayuda cambia; se pueden registrar solo las filas correctas. | JOA-59 criterios 1 a 3 y 5 | ✅ SIM-18 (faltantes también probados en la base con `tests/integracion/faltantes.integration.test.ts`). El formulario no ofrece "Inactivo": un vehículo queda inactivo con "Desactivar vehículo". La ayuda se probó con "En mantención" |

### 6.2 Seguridad (`CP-SEG`)

Cuando se agregue cada módulo del MVP (conductores, documentos, turnos e ingresos), los casos CP-SEG-01, CP-SEG-03, CP-SEG-04 y CP-SEG-06 se repiten para ese módulo. Para conductores están en [SIM-08](SIM-08_Pruebas_Conductores.md) (criterios 10 a 13 de JOA-09), para documentos en [SIM-12](SIM-12_Pruebas_Documentos_Empresa_y_Conductor.md) (criterios 13 a 15 de JOA-10), para turnos y el resumen de la flota en CP-SEG-15 (criterios 12 y 13 de JOA-14 y 10 de JOA-50), y para ingresos en CP-SEG-16 (criterio 8 de JOA-56).

| ID | Qué se comprueba | Resultado esperado | Origen | Estado |
|---|---|---|---|---|
| CP-SEG-01 | Abrir cada página privada sin sesión. | Todas redirigen al inicio de sesión. | RNF-SEG-01, JOA-01 7.3 | ✅ SIM-03 |
| CP-SEG-02 | Después de cerrar sesión, volver atrás y enviar una operación privada. | No se muestran ni se modifican datos. | RNF-SEG-01, JOA-01 7.4 | ✅ SIM-03 |
| CP-SEG-03 | Listado de cada empresa. | Ninguna ve registros de la otra. | RNF-SEG-02, JOA-01 7.11 | ✅ SIM-03; para conductores, SIM-08; para documentos, SIM-12 (10-11-2026) |
| CP-SEG-04 | Abrir o modificar un registro de otra empresa por su dirección o con una solicitud alterada. | "No encontrado" (404, nunca 403) y los datos de la otra empresa no cambian. | RNF-SEG-02, JOA-01 7.12 | ✅ SIM-03, confirmado en la base de datos; para conductores, SIM-08; para documentos, SIM-12 (10-11-2026) |
| CP-SEG-05 | Registrar en dos empresas la misma patente. | Se acepta en ambas, sin conflicto. | RNF-SEG-02, JOA-01 7.13 | ✅ SIM-03 |
| CP-SEG-06 | Enviar un `empresa_id` distinto en la solicitud. | El registro queda en la empresa de la sesión. | RNF-SEG-03 | ✅ SIM-03, confirmado en la base de datos |
| CP-SEG-07 | Enviar datos inválidos sin pasar por el formulario y ejecutar las pruebas automáticas. | El servidor rechaza el 100 % de los datos inválidos de la sección 6.2 de JOA-01. | RNF-SEG-04 | ✅ SIM-03 y `npm test` (24 de 24) |
| CP-SEG-08 | Revisar el modelo de datos y probar el inicio de sesión con un correo inexistente y con una contraseña incorrecta. | No hay columna de contraseña; el mensaje es idéntico en los dos casos. | RNF-SEG-05, JOA-01 7.2 | ✅ SIM-03 y revisión del esquema (21-10-2026) |
| CP-SEG-09 | Reglas de contraseña y sesión vencida. | Contraseña de 8 caracteres o más; una sesión vencida redirige al inicio de sesión sin mostrar datos. | RNF-SEG-06 | ✅ 06-12-2026. Largo mínimo configurado en Supabase (SIM-02). Sesión vencida, probada el 05-12-2026 en local: se reemplazó la cookie de sesión por una sesión vencida de prueba y se abrió `/vehiculos`; la aplicación mandó a `/login`, borró la cookie y no mostró datos. Duración acordada el 06-12-2026: la sesión se cierra a los **40 minutos sin usar la aplicación** (RNF-SEG-06, JOS-28). Probado en local: con 39 minutos sigue, con 41 va a `/login` con el aviso y se cierra en Supabase; sin la cookie de actividad, con la hora cambiada a mano o con la cookie de otra sesión también se cierra; guardar con la sesión vencida no guarda nada, y la pantalla se va sola al inicio de sesión. En el Supabase de producción el token de acceso dura 3600 s y se renueva solo mientras se use la aplicación |
| CP-SEG-10 | Buscar contraseñas, claves y archivos `.env` en el repositorio y en su historial. | 0 secretos. | RNF-SEG-07 | ✅ Revisión del 21-10-2026: 0 archivos `.env` y ningún patrón de clave en el historial |
| CP-SEG-11 | Entrar a la versión desplegada con `http://`. | Redirige a `https://` y todas las páginas usan HTTPS. | RNF-SEG-08 | ✅ 09-11-2026: en `https://micrologist-equipo09.vercel.app`, `http://` redirige con 308 a `https://` y las respuestas llevan HSTS ([SIM-10](SIM-10_Despliegue_Vercel.md), sección 5) |
| CP-SEG-12 | Forzar errores (por ejemplo, con la base de datos desconectada en un entorno de prueba). | Ningún mensaje incluye trazas, consultas ni nombres de tablas. | RNF-SEG-09 | ✅ Inicio de sesión con el servicio caído y pantalla de vehículos sin base de datos, sin detalles técnicos (SIM-02). El 05-12-2026, con la sesión iniciada y la base cortada (CP-FUN-14), se buscó en el HTML de Inicio, Vehículos, la ficha de un vehículo, Conductores, Turnos, Asignar turno, Documentos y Mi empresa "prisma", "P1001", "127.0.0.1", "Can't reach", "findUnique", "usuario." y "DatabaseNotReachable": no apareció ninguno. Al guardar, el mensaje fue solo "No pudimos guardar el vehículo. Intenta nuevamente.". El detalle técnico (P1001, "Can't reach database server") quedó solo en el registro del servidor |
| CP-SEG-13 | Ejecutar `npm audit --omit=dev`. | Sin vulnerabilidades altas ni críticas. | RNF-SEG-10 | ✅ 02-12-2026: 0 vulnerabilidades con `cross-spawn` 7.1.2 (cierra ERR-04). Ese mismo día, ❌ 1 crítica en `cross-spawn` 7.0.6. ✅ 20-11-2026: 0 vulnerabilidades con `next` 16.4.6 y `effect` 3.22.5 (JOA-55, cierra ERR-03). Ese mismo día, ❌ 3 altas por `effect` 3.20.0, que llega con Prisma, y 1 moderada en `next` 16.4.4. ✅ 02-11-2026: 0 vulnerabilidades con `next` 16.4.4 (JOS-07). Antes, ❌ el 21-10-2026: 3 altas (`next` 16.3.6, `sharp` y `source-map-js`). Ver ERR-01 en la sección 9 |
| CP-SEG-14 | Revisar los encabezados HTTP de las respuestas. | Todas llevan los encabezados de seguridad de `src/lib/seguridad.ts` (CSP con `frame-ancestors`, `base-uri`, `form-action` y `object-src`; `X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy` y HSTS) y ninguna envía `X-Powered-By`. | Buenas prácticas de OWASP; complementa RNF-SEG-08 | ✅ 27-10-2026: `tests/seguridad.test.ts` y CP-INT-16 |
| CP-SEG-15 | Turnos y resumen de la flota, como CP-SEG-01, 03, 04 y 06: abrir `/turnos`, `/turnos/nuevo` y la ficha de un turno sin sesión; con la cuenta A, la vista del día y los filtros; abrir, editar o anular por su dirección un turno de la Empresa B; crear un turno con un vehículo o un conductor de B, o con otro `empresa_id` (solicitud alterada); crear o desactivar datos en B y volver al resumen de A. | Sin sesión redirige al inicio de sesión. A no ve los turnos de B. El turno de B responde "No encontrado" (404, nunca 403) y no cambia. Con un vehículo o conductor de B no se guarda nada. Con otro `empresa_id`, el turno queda en la empresa de la sesión. El resumen de A no cambia. | RNF-SEG-01, RNF-SEG-02, RNF-SEG-03; JOA-14 criterios 12 y 13; JOA-50 criterio 10 | ✅ SIM-15 |
| CP-SEG-16 | Ingresos, como CP-SEG-01, 03, 04 y 06: abrir `/ingresos`, `/ingresos/nuevo` y la ficha de un ingreso sin sesión; con la cuenta A, el listado; abrir, editar o anular por su dirección un ingreso de la Empresa B; registrar un ingreso con un vehículo de B o con otro `empresa_id` (solicitud alterada); activar el módulo en A y revisar B. | Sin sesión redirige al inicio de sesión. A no ve los ingresos de B. El ingreso de B responde "No encontrado" (404, nunca 403) y no cambia. Con un vehículo de B no se guarda nada. Con otro `empresa_id`, el ingreso queda en la empresa de la sesión. El módulo de B no cambia. | RNF-SEG-01, RNF-SEG-02, RNF-SEG-03; JOA-56 criterio 8 | ➖ Retirado el 09-12-2026: el equipo quitó el módulo de ingresos (JOA-56). Se había aprobado el 06-12-2026 en JOS-29 |
| CP-SEG-17 | Con la Empresa B, abrir el reporte de un vehículo de la Empresa A por su dirección, y cargar una planilla con una patente que solo tiene la Empresa A. | El reporte responde "No encontrado". La patente se registra en la Empresa B sin aviso de repetida, y la Empresa A no ve el vehículo nuevo. | JOA-57 criterio 7, RNF-SEG-02 | ✅ SIM-18 |
| CP-SEG-18 | Con la Empresa B, abrir `/vehiculos/<id de la Empresa A>/mantenciones/nueva`, llamar la acción de registrar y la de anular con ids de la Empresa A, y mirar Inicio. | "No encontrado" o "No encontramos la mantención"; no se guarda ni se anula nada, e Inicio de B no muestra mantenciones de A. | JOA-58 criterio 7, RNF-SEG-02 | ✅ SIM-18. La acción directa de registrar y anular con ids de la Empresa A está cubierta por la prueba de integración `tests/integracion/mantenciones.integration.test.ts` |

### 6.3 Compatibilidad (`CP-COM`)

| ID | Qué se comprueba | Resultado esperado | Origen | Estado |
|---|---|---|---|---|
| CP-COM-01 | Flujos principales en un celular de 360 px. | Se completan sin desplazamiento horizontal. | RNF-COM-01, JOA-01 7.14 | ✅ Aprobado con las herramientas del navegador (SIM-03) y, el 05-12-2026, en un teléfono real (José Vargas): en un iPhone 17 (iOS 27) con Safari se ve bien y funcionan todos los flujos |
| CP-COM-02 | Flujos principales a 768 px. | Se completan sin desplazamiento horizontal. | RNF-COM-02 | ✅ SIM-13. La observación menor de los filtros apretados se corrigió el mismo día |
| CP-COM-03 | Flujos principales desde 1280 px. | Se completan. | RNF-COM-03 | ✅ SIM-13 |
| CP-COM-04 | Flujo principal en cada navegador acordado, anotando la versión. | Funciona en todos. | RNF-COM-04 | ✅ 06-12-2026. Chromium aprobado (SIM-03). El 05-12-2026 (José Vargas), aprobados Edge 158, Safari de escritorio (WebKit 26) y Safari de iPhone 17 (iOS 27): inicio, registrar vehículo, buscar por patente, conductores, documentos y turnos ([SIM-17](SIM-17_Pruebas_en_Produccion.md), sección 4). El 06-12-2026, José Vargas aprobó Firefox 161 en la versión publicada, con el mismo recorrido más editar, desactivar y cerrar sesión. Ese día Chrome para Android se simuló primero en local con un Pixel 7, y después José Vargas lo aprobó en un teléfono real: Chrome 158 en un Samsung Galaxy S24 FE con Android 16, con el mismo recorrido que Firefox. Observación menor: en Edge, al cargar, la consola muestra un aviso de React por atributos distintos, que no afecta el uso |
| CP-COM-05 | Correo de aviso en Gmail y Outlook, en computador y celular. | Se ve completo y legible. | RNF-COM-05 | ✅ 15-11-2026: Gmail en computador y en la app de Gmail del celular (modo oscuro), completo, legible y sin desplazamiento horizontal ([SIM-11](SIM-11_Alertas_por_Correo.md), sección 5). 05-12-2026 (José Vargas): en Outlook, en el computador y en el celular, también se ve completo, legible y sin desplazamiento horizontal ([SIM-17](SIM-17_Pruebas_en_Produccion.md), sección 5) |
| CP-COM-06 | Turnos y resumen de la flota a 360 px: la vista del día, los filtros, el formulario de turno, la confirmación para anular e "Inicio". | Se usan sin desplazamiento horizontal: los bloques Mañana, Tarde y Noche, y los de vehículos y documentos del resumen, quedan uno debajo del otro. | RNF-COM-01; JOA-14 criterio 14; JOA-50 criterio 11 | ✅ SIM-15 |

### 6.4 Usabilidad (`CP-USA`)

| ID | Qué se comprueba | Resultado esperado | Origen | Estado |
|---|---|---|---|---|
| CP-USA-01 | Un usuario nuevo registra un vehículo, sin ayuda y con cronómetro. | Lo logra en menos de 2 minutos. | RNF-USA-01 | ✅ Segunda ronda de [SIM-16](SIM-16_Prueba_con_Usuarios.md): los 4 lo lograron sin ayuda, entre 19,5 s y 36,9 s. Con observaciones: eran las mismas personas de la primera ronda y se usaron computador y celular |
| CP-USA-02 | Pregunta al final de la prueba con usuarios: "¿lo usaría?". | Al menos 3 de 4 dicen que sí. | RNF-USA-02 | ✅ Cuarta ronda del 09-12-2026, con todas las mejoras publicadas: los 4 dicen que sí (2 la usarían y 2 la adoptan a prueba), con las mismas personas de las rondas anteriores ([SIM-16](SIM-16_Prueba_con_Usuarios.md)). Antes no se había aprobado: 1 sí con condiciones, 2 tal vez y 1 no (06-12); 0 sí, 3 tal vez y 1 no (07-12); 3 "la probaría" y 1 no (tercera ronda) |
| CP-USA-03 | Recorrer cada pantalla solo con el teclado, revisar etiquetas y contraste, y pasar la auditoría de accesibilidad de Lighthouse. | Todo se usa con el teclado, el foco siempre se ve, cada campo tiene etiqueta y Lighthouse da 90 o más. | RNF-USA-06 | ✅ Teclado, foco, etiquetas y contraste aprobados en SIM-13, y el teclado en Inicio y Turnos en la versión publicada el 03-12-2026 (SIM-17). El 06-12-2026 (José Vargas), Lighthouse dio 100 en el inicio de sesión, Inicio, Vehículos, el formulario de vehículo y Turnos |

**Cómo se hace la prueba con usuarios:** 4 personas que no conozcan la aplicación, idealmente del rubro del transporte. A cada una se le entrega la misma tarea escrita, se cronometra y no se le dan indicaciones; al terminar se le hace la pregunta de CP-USA-02. En el registro se las nombra como "Usuario 1" a "Usuario 4", sin datos personales.

### 6.5 Rendimiento y disponibilidad (`CP-REN`)

Los umbrales de rendimiento se miden sobre la versión desplegada, no en el computador de desarrollo (JOA-05, sección 3).

**Pruebas automáticas** (`tests/rendimiento/rendimiento.performance.test.ts`, con `npm run test:rendimiento` desde `Aplicación`). Miden la parte de la base de datos de CP-REN-03 y CP-REN-04 con una empresa de 100 vehículos (80 activos, 10 en mantención y 10 inactivos) y sus 300 documentos, con vencimientos entre hace 15 días y 45 días más. Igual que las de integración, crean sus datos dentro de una transacción que se deshace, así que no dejan datos ni mandan correos. Cada consulta se repite 5 veces después de una de calentamiento, y se toma la mediana. Las consultas son las mismas de `listarVehiculos()` y `listarDocumentos()`. El tiempo de carga en el navegador sigue siendo CP-REN-01, con Lighthouse. También corren en cada PR, en la GitHub Action, contra la base PostgreSQL de prueba.

Los umbrales son para la versión publicada, donde la función de Vercel y la base de datos están en la misma región (SIM-10). Desde el computador de desarrollo, en cambio, cada consulta SQL viaja de Chile a la base de `micrologist-dev` en Oregón (us-west-2) y vuelve: unos 240 ms por viaje, medidos con un `SELECT 1`. Por eso la prueba cuenta cuántas consultas SQL hace Prisma en cada listado y compara con el límite el tiempo **sin la latencia de red** (el medido menos un viaje por consulta). Muestra las dos cifras. En la GitHub Action la base está en la misma máquina y la latencia es casi cero.

| Medición del 10-11-2026 (2 ejecuciones) | Medido desde el computador | Consultas SQL | Sin la latencia de red | Límite |
|---|---|---|---|---|
| Vehículos: listado, búsqueda por patente, filtro «En mantención» e «Incluir inactivos» | 235 a 671 ms | 1 | 0 a 431 ms | 1 s (RNF-REN-03) |
| Documentos: listado, filtro «Por vencer», filtro por tipo e «Incluir inactivos» | 715 a 1.298 ms | 3 | 0 a 578 ms | 1 s (RNF-REN-03) |
| Proceso diario de avisos: 137 avisos de la empresa de prueba en 1 correo | 33,5 y 36,0 s | 143 | — | 5 min (RNF-REN-04) |

Los documentos hacen 3 consultas porque traen también el vehículo o el conductor de cada uno. Las diferencias entre las dos ejecuciones son variaciones de la red, no de la base. El proceso de avisos se compara con su tiempo total, sin descontar nada: aun con unos 240 ms por consulta queda muy bajo los 5 minutos.

| ID | Qué se comprueba | Resultado esperado | Origen | Estado |
|---|---|---|---|---|
| CP-REN-01 | Carga del inicio de sesión, el listado y el formulario en un celular simulado con 4G (Lighthouse, 3 mediciones). | Contenido principal en 2,5 s o menos. | RNF-REN-01 | ✅ SIM-17, el 06-12-2026 (José Vargas), en la versión publicada con Lighthouse en modo celular: contenido principal en 1,4 s en el inicio de sesión, 2,0 s en el listado y 2,2 s en el formulario (medianas de 3 mediciones) |
| CP-REN-02 | Tiempo de guardar al registrar y al editar (pestaña "Red", 5 repeticiones). | 2 s o menos. | RNF-REN-02 | ✅ SIM-17: 1,16 s como máximo al registrar y 0,84 s al editar, en la versión publicada |
| CP-REN-03 | Listado, búsqueda y filtros con 100 vehículos en una empresa. | Cumple CP-REN-01; búsqueda y filtros en 1 s o menos. | RNF-REN-03 | ✅ SIM-17, la noche del 05 al 06-12-2026, en la versión publicada con 100 vehículos de prueba en la Empresa A: contenido principal de `/vehiculos` en 2,31 s, y buscar la patente "RZ00" en 611 ms, filtrar "En mantención" en 362 ms e "Incluir inactivos" en 418 ms (medianas de 3). Una búsqueda con dos filtros a la vez tardó una vez 1,29 s (408 y 427 ms al repetirla). Las consultas de la base ya se habían aprobado el 10-11-2026 con `npm run test:rendimiento` (0 a 578 ms sin la latencia de red) |
| CP-REN-04 | Duración del proceso diario de avisos. | Menos de 5 minutos. | RNF-REN-04 | ✅ Aprobado en desarrollo el 10-11-2026: 33,5 s con 300 documentos y 137 avisos (`npm run test:rendimiento`). En producción, el 05-12-2026 (José Vargas), el proceso se ejecutó a mano desde Vercel (Cron Jobs → Run): `/api/avisos` respondió 200 y la función duró 860 ms (máximo configurado en Vercel: 5 minutos), con 242 MB de memoria. Ese día no había avisos pendientes, así que no se mandaron correos |
| CP-REN-05 | Disponibilidad de la versión desplegada durante un mes. | 99 % o más. | RNF-DIS-01 | ✅ Aprobado el 13-12-2026, con observaciones. Desde el 05-12-2026 hay un monitor en UptimeRobot sobre `https://micrologist-equipo09.vercel.app/login` (José Vargas): revisa cada 5 minutos y avisa por correo si se cae. Partió "Up", con 100 % y 0 incidentes. Antes no había monitoreo, así que no hay datos del mes anterior. José Vargas agregó un segundo monitor sobre `/api/salud`, que también revisa la base (CP-INT-35). En la captura del 06-12-2026, el de `/login` llevaba 1 día y 21 horas arriba y el de `/api/salud`, 19 horas y media, los dos con 100 % ([captura](<../Evidencias de sistema/Aplicación/Capturas/SIM-04_CP-REN-05_uptimerobot_2026-12-06.png>)). El 100 % de `/login` no cuenta los 35 minutos de ERR-05, porque esa página no usa la base; 35 minutos son menos del 0,1 % de un mes. El 13-12-2026, en las capturas de UptimeRobot, los dos monitores marcan 100 % en los últimos 7 y 30 días, con 0 incidentes: `/login` lleva 8 días y 21 horas arriba y `/api/salud`, 7 días y 19 horas ([`/login`](<../Evidencias de sistema/Aplicación/Capturas/SIM-04_CP-REN-05_uptimerobot_2026-12-13_login.png>), [`/api/salud`](<../Evidencias de sistema/Aplicación/Capturas/SIM-04_CP-REN-05_uptimerobot_2026-12-13_api-salud.png>), [monitores](<../Evidencias de sistema/Aplicación/Capturas/SIM-04_CP-REN-05_uptimerobot_2026-12-13_monitores.png>)). Observación: el período medido es de unos 9 días, no un mes completo, y el monitor de `/login` no vio los 35 minutos de ERR-05; aun contándolos, la disponibilidad queda sobre el 99 %. El equipo lo da por aprobado con esta observación |
| CP-REN-06 | Respaldar la base de datos y restaurarla en un proyecto de prueba. | Se restaura completa. | RNF-DIS-03 | ✅ 05-12-2026 (José Vargas): se respaldaron las 7 tablas de la aplicación desde la base de producción (solo lectura) a un archivo, y se restauraron en una base de prueba vacía con las mismas 6 migraciones. La comparación tabla por tabla (cantidad de registros y huella de los datos) dio idéntica: empresa 6, usuario 18, conductor 7, vehiculo 16, documento 10, aviso_enviado 16 y turno 13 (86 registros). Las cuentas de inicio de sesión las administra Supabase Auth y no se incluyen. El archivo de respaldo no se sube al repositorio porque tiene datos de producción. El 06-12-2026 José Vargas lo repitió con `Base de datos/respaldo.ps1`, que sigue la política de RNF-DIS-03, ya con las 8 tablas (se suma `ingreso`) y las 7 migraciones: empresa 6, usuario 19, conductor 11, vehiculo 22, documento 15, aviso_enviado 16, turno 17 e ingreso 0 (106 registros), y la base restaurada dio igual a la de origen |
| CP-REN-07 | Otro integrante clona el repositorio y levanta la aplicación siguiendo el README, en un computador distinto. | Lo logra en menos de 15 minutos. | RNF-DIS-05 | ✅ 07-12-2026 (Simón Jofré, en su computador con Windows 11 y Docker 29.10.1): clonó el repositorio y levantó la aplicación con `docker compose up --build`, como dice el README, en **10 min 33 s** desde el `git clone` (01:25:32) hasta ver Inicio (01:36:05). En ese computador los puertos 5432 y 3000 ya estaban ocupados (PostgreSQL local y otra copia de la aplicación), así que se cambiaron en el `.env` con `DB_PUERTO=5433` y `APP_PUERTO=3001`, como indica JOS-05, y el tiempo incluye resolverlo. La terminal mostró "Seed listo: 2 empresas, 7 vehículos, 5 conductores y 11 turnos" ([captura](<../Evidencias de sistema/Aplicación/Capturas/SIM-04_CP-REN-07_docker_terminal_seed.png>)); Inicio, 2 activos, 1 en mantención, 1 inactivo y 4 en total ([captura](<../Evidencias de sistema/Aplicación/Capturas/SIM-04_CP-REN-07_docker_inicio.png>)); y Turnos, BBCD-12 con Pedro Soto en la mañana y en la noche, y FGHJ-34 con María Muñoz en la tarde ([captura](<../Evidencias de sistema/Aplicación/Capturas/SIM-04_CP-REN-07_docker_turnos.png>)). Una revisión técnica de BBCD-12 que vence el 20-12-2026 quedó en Inicio como "Por vencer: 1". También lo pide la sección 6.3 de JOA-03 |

### 6.6 Integración (`CP-INT`)

Son pruebas automáticas que comprueban que las partes del sistema funcionan juntas, sin pasar por la pantalla. Se ejecutan con `npm run test:integracion` desde `Aplicación` y están en tres archivos:

- **`tests/integracion/base-de-datos.integration.test.ts`** (CP-INT-01 a CP-INT-10 y CP-INT-17 a CP-INT-20): los esquemas de validación de la aplicación (`src/lib/vehiculos.ts` y `src/lib/conductores.ts`) y el cliente Prisma generado, contra la base de `DATABASE_URL`, igual que la aplicación. Cada caso crea sus propias empresas, vehículos y conductores dentro de una transacción que se deshace al final, así que no deja datos ni depende del seed.
- **`tests/integracion/aplicacion.integration.test.ts`** (CP-INT-11 a CP-INT-16, CP-INT-21 a CP-INT-23 y CP-INT-35): la aplicación levantada con `npm run dev` (por defecto en `http://localhost:3000`; otra dirección va en `URL_APLICACION`), con su proxy y Supabase Auth, y la API de Supabase con la clave pública. Solo leen: no inician sesión con las cuentas de prueba ni crean datos.
- **`tests/integracion/avisos.integration.test.ts`** (CP-INT-24 a CP-INT-34): el proceso diario de avisos (`src/lib/avisos-datos.ts`) contra la base de `DATABASE_URL`. Cada caso crea sus empresas, vehículos, conductores y documentos dentro de una transacción que se deshace, y reemplaza el envío por una función que solo guarda los correos: no deja datos ni manda correos reales.

Si falta el `.env` o la aplicación no está corriendo, los casos que lo necesitan se saltan con un aviso que dice qué falta, en vez de fallar.

| ID | Qué se comprueba | Resultado esperado | Origen | Estado |
|---|---|---|---|---|
| CP-INT-01 | Un vehículo validado por la aplicación se guarda en la base. | Queda tal como lo normalizó la validación: patente `BBCD12` (se muestra `BBCD-12`), textos sin espacios sobrantes, opcionales vacíos como nulos y estado «activo». | PB-04, JOA-01 3.1, RNF-DIS-02 | ✅ 22-10-2026 |
| CP-INT-02 | Los valores límite que acepta el formulario (largos máximos, año actual + 1, año 1980, capacidad 1 y 100). | Todos caben en las columnas de la base. | JOA-01 sección 3 | ✅ 22-10-2026 |
| CP-INT-03 | Guardar un vehículo sin indicar el estado. | La base le asigna «activo». | JOA-01 3.2 | ✅ 22-10-2026 |
| CP-INT-04 | Guardar dos veces la misma patente en una empresa, la primera inactiva. | La base rechaza la segunda (error P2002, el que la aplicación traduce a "Ya tienes un vehículo registrado…"). | JOA-01 3.1 y 7.6, PB-04 | ✅ 22-10-2026 |
| CP-INT-05 | Guardar la misma patente en dos empresas. | Se aceptan las dos. | JOA-01 7.13, RNF-SEG-02 | ✅ 22-10-2026 |
| CP-INT-06 | Cambiar la patente al editar por una que la empresa ya tiene. | La base lo rechaza (P2002). Complementa CP-FUN-08, que revisa el mensaje en pantalla. | PB-06 (criterio 3) | ✅ 22-10-2026 |
| CP-INT-07 | La consulta del listado, con búsqueda, filtro por estado e «Incluir inactivos». | Solo vehículos de la empresa, ordenados por patente y filtrados correctamente. Complementa CP-FUN-06. | PB-05, RNF-SEG-02 | ✅ 22-10-2026 |
| CP-INT-08 | Buscar y editar por id un vehículo de otra empresa, con la misma condición que usa la aplicación (id y empresa de la sesión). | No lo encuentra, la edición falla (P2025, que la aplicación muestra como "No encontrado") y el vehículo no cambia. | JOA-01 7.12, RNF-SEG-02 | ✅ 22-10-2026 |
| CP-INT-09 | Guardar un vehículo en una empresa que no existe. | La base lo rechaza (P2003). | JOA-01 2.2, RNF-SEG-02 | ✅ 22-10-2026 |
| CP-INT-10 | Seguridad del esquema en la base real. | RLS activado en `empresa`, `usuario`, `vehiculo` y `conductor`, y ninguna columna de contraseña en `usuario`. | RNF-SEG-02, RNF-SEG-05 | ✅ 22-10-2026 con las tres primeras tablas; ✅ 02-11-2026 también con `conductor` |
| CP-INT-11 | Abrir el inicio de sesión. | Responde 200, en español, con los campos de correo y contraseña. | PB-01 | ✅ 22-10-2026 |
| CP-INT-12 | Abrir sin sesión `/`, `/vehiculos`, `/vehiculos?inactivos=1`, `/vehiculos/nuevo`, la ficha de un vehículo del seed y la de un id que no existe. | Todas responden 307 hacia `/login`, sin datos. Automatiza CP-SEG-01. | RNF-SEG-01, JOA-01 7.3 | ✅ 22-10-2026 |
| CP-INT-13 | Enviar una cookie de sesión con el formato de Supabase, pero con un token de firma inventada. | Supabase rechaza el token y la aplicación redirige al inicio de sesión, sin datos. | RNF-SEG-01, RNF-SEG-06 | ✅ 22-10-2026 |
| CP-INT-14 | Pedir un archivo público (`/favicon.ico`) sin sesión. | Se entrega sin redirigir: el proxy no bloquea los archivos estáticos. | SIM-02 (proxy) | ✅ 22-10-2026 |
| CP-INT-15 | Leer `empresa`, `usuario` y `vehiculo` directo desde la API de Supabase con la clave pública, sin pasar por la aplicación. | No devuelve ninguna fila (RLS sin políticas públicas). | RNF-SEG-02 | ✅ 22-10-2026 |
| CP-INT-16 | Pedir el inicio de sesión, un archivo público y una página privada sin sesión (redirección del proxy). | Las tres respuestas llevan todos los encabezados de seguridad y ninguna envía `X-Powered-By`. Automatiza CP-SEG-14. | CP-SEG-14 | ✅ 27-10-2026 |
| CP-INT-17 | Un conductor validado por la aplicación se guarda en la base. | Queda normalizado: nombre sin espacios sobrantes, RUT `11111111-1`, teléfono `+56900000001`, correo vacío como nulo y activo. | PB-08, JOA-09 criterios 1 y 2 | ✅ 02-11-2026 |
| CP-INT-18 | Guardar un RUT que ya existe en la empresa (aunque esté inactivo) y el mismo RUT en otra empresa. | La base rechaza el primero (P2002) y acepta el segundo. | PB-08, JOA-09 criterios 4 y 12 | ✅ 02-11-2026 |
| CP-INT-19 | Buscar y editar por id un conductor de otra empresa, con el filtro que usa la aplicación. | No lo encuentra, la edición falla (P2025) y el conductor no cambia. | JOA-09 criterio 11, RNF-SEG-02 | ✅ 02-11-2026 |
| CP-INT-20 | La consulta del listado, con búsqueda e «Incluir inactivos». | Solo conductores de la empresa, activos por defecto y ordenados por nombre; busca por nombre y por RUT, con o sin puntos. Complementa CP-FUN-21. | PB-09, JOA-09 criterios 6 y 10 | ✅ 02-11-2026 |
| CP-INT-21 | Abrir sin sesión `/conductores` (también con búsqueda e «Incluir inactivos»), `/conductores/nuevo`, la ficha de un conductor del seed y la de un id que no existe. | Todas responden 307 hacia `/login`, sin datos. | JOA-09 criterio 13, RNF-SEG-01 | ✅ 29-10-2026 |
| CP-INT-22 | Leer `conductor` directo desde la API de Supabase con la clave pública. | No devuelve ninguna fila. | RNF-SEG-02 | ✅ 29-10-2026. Revisado otra vez el 02-11-2026: la API responde 200 sin filas |
| CP-INT-23 | Llamar `/api/avisos` sin la clave de `CRON_SECRET`, con una inventada y con una vacía. | Responde 401 y no redirige al inicio de sesión: el proxy la deja pasar y la ruta se protege con la clave. | JOA-13 criterio 12, RNF-SEG-01 | ✅ 04-11-2026 |
| CP-INT-24 | Ejecutar el proceso de avisos con documentos de dos empresas: un SOAP a 7 días y una licencia que vence hoy, de dueños activos, y otros a 31 días, vencido y de un vehículo inactivo. | Un solo correo por empresa a su `email_contacto`, con el SOAP y la licencia y sin los demás. Cada aviso queda en `aviso_enviado` como `enviado`, con su plazo y su destinatario. | PB-15, PB-16, JOA-13 criterios 1, 2, 4, 6, 7 y 8 | ✅ 10-11-2026 |
| CP-INT-25 | Ejecutar el proceso dos veces el mismo día. | La segunda ejecución no manda correos ni crea registros. | PB-16, JOA-13 criterio 9 | ✅ 10-11-2026 |
| CP-INT-26 | Con un documento a 10 días, ejecutar con un envío que falla, otra vez el mismo día y al día siguiente. | El aviso de 30 días queda `fallido`; el mismo día no se reintenta; al día siguiente se envía («Vence en 9 días») y queda `enviado`. | PB-16, JOA-13 criterio 10, RNF-DIS-04 | ✅ 10-11-2026 |
| CP-INT-27 | Renovar un documento que ya recibió su aviso de 7 días (la nueva fecha vence en 30) y ejecutar otra vez. | Llega un correo nuevo y queda un registro por cada fecha de vencimiento. | PB-13, PB-16, JOA-13 criterio 11 | ✅ 10-11-2026 |
| CP-INT-28 | Registrar directo en `aviso_enviado` el mismo aviso dos veces, y uno con un plazo de 5 días. | La base rechaza el duplicado (P2002, por la restricción única) y el plazo que no existe (regla CHECK: solo 30, 7, 1 y 0). | JOA-13 sección 3.3, JOS-04 sección 3.7 | ✅ 10-11-2026 |
| CP-INT-29 | Ejecutar el proceso con cuatro documentos de una empresa que vencen en 30, 7 y 1 días y hoy. | Un solo correo con los cuatro («Vence en 30 días», «Vence en 7 días», «Vence mañana» y «Vence hoy») y cuatro registros `enviado`, uno por plazo. | PB-15, JOA-13 criterio 1 | ✅ 10-11-2026 (base en memoria) |
| CP-INT-30 | Un documento a 5 días sin avisos: ejecutar hoy y al día siguiente. | Hoy recibe solo el de 7, con «Vence en 5 días»; al día siguiente no llega nada y el de 30 nunca se manda atrasado. | PB-15, JOA-13 criterio 3 | ✅ 10-11-2026 (base en memoria) |
| CP-INT-31 | Un SOAP de un vehículo en mantención y una licencia de un conductor inactivo, a 7 días. | Llega el aviso del SOAP y no el de la licencia, que tampoco queda registrado. | PB-16, JOA-13 criterio 6 | ✅ 10-11-2026 (base en memoria) |
| CP-INT-32 | Dos empresas, una con dos documentos con aviso y otra con uno. | Cada una recibe un correo a su `email_contacto`, con su nombre, su asunto («2 documentos por vencer», «1 documento por vencer») y solo sus documentos. | PB-15, JOA-13 criterios 4 y 7 | ✅ 10-11-2026 (base en memoria) |
| CP-INT-33 | Una empresa cuyos documentos no tienen aviso hoy (a 31 días, vencido y uno con su aviso de 7 ya enviado) y otra sin documentos. | Ninguna recibe correo y no se crea ningún registro nuevo. | PB-15, JOA-13 criterio 5 | ✅ 10-11-2026 (base en memoria) |
| CP-INT-34 | Un documento que vence hoy, con un envío que falla solo la primera vez. | El correo se intenta dos veces en la misma ejecución, llega con «Vence hoy» y el aviso queda `enviado`. | PB-16, JOA-13 criterio 10 | ✅ 10-11-2026 (base en memoria) |
| CP-INT-35 | Llamar `/api/salud` sin sesión, con la base completa, sin una columna que espera la aplicación y con la base apagada. | Sin sesión no redirige al inicio de sesión. Con la base completa responde 200 y `{"estado":"ok"}`; si a una tabla le falta una columna (como en ERR-05) o la base no responde, 503 y `{"estado":"sin base"}`. Nunca muestra datos ni el error, y lleva `Cache-Control: no-store`. | RNF-DIS-01, ERR-05 | ✅ 06-12-2026 (JOS-32, local) |

**Ejecución del 22-10-2026:** 16 de 16 aprobadas (los 15 casos y la comprobación final de que no quedaron datos). Entorno: rama `sim-04-pruebas-integracion` desde `main` (`cb62a6d`), Node.js 24.20, proyecto `micrologist-dev` de Supabase y la aplicación con `npm run dev` en el puerto 3000. Antes y después de la ejecución, una consulta de solo lectura confirmó que la base seguía con las mismas 2 empresas y los mismos 11 vehículos.

**Ejecución del 27-10-2026:** 17 de 17 aprobadas, con CP-INT-16 agregado. Entorno: rama `sim-encabezados-seguridad` desde `main` (`a5bce55`), mismo proyecto de Supabase y la aplicación con `npm run dev` en el puerto 3000.

**Ejecución del 29-10-2026 (solo `aplicacion.integration.test.ts`):** 8 de 8 aprobadas, con CP-INT-21 y CP-INT-22 agregados. Entorno: rama `sim-08-pruebas-conductores` desde `main` (`9978c9f`), mismo proyecto de Supabase y la aplicación con `npm run dev`. No se ejecutó `base-de-datos.integration.test.ts` (CP-INT-10 y CP-INT-17 a CP-INT-20): quedó para la ejecución completa de SIM-08.

**Ejecución del 02-11-2026 (SIM-08):** 23 de 23 aprobadas (los 22 casos y la comprobación final de que no quedaron datos). Entorno: rama `sim-08-pruebas-conductores` desde `main` (`9978c9f`), proyecto `micrologist-dev` con la migración `conductores` aplicada y la aplicación con `npm run dev`.

**Ejecución del 04-11-2026 (solo `aplicacion.integration.test.ts`, SIM-11):** 9 de 9 aprobadas, con CP-INT-23 agregado. Entorno: rama `sim-11-alertas-correo`, mismo proyecto de Supabase y la aplicación con `npm run dev`. Las pruebas del proceso de avisos con la base de datos se agregan cuando las migraciones de documentos y avisos estén aplicadas ([SIM-11](SIM-11_Alertas_por_Correo.md), sección 5).

**Ejecución del 09-11-2026 (solo `aplicacion.integration.test.ts`, contra producción):** 9 de 9 aprobadas, con `URL_APLICACION=https://micrologist-equipo09.vercel.app` ([SIM-10](SIM-10_Despliegue_Vercel.md), sección 5). CP-INT-13, CP-INT-15 y CP-INT-22 usaron la clave pública de desarrollo; falta repetirlos con la de producción.

**Ejecución del 10-11-2026 (SIM-11):** 37 de 37 aprobadas, con CP-INT-24 a CP-INT-28 agregados (los 5 casos y la comprobación final de que no quedaron datos). Entorno: rama `sim-11-pruebas-integracion`, Node.js 24.20 y proyecto `micrologist-dev`, con las cinco migraciones aplicadas según una consulta de solo lectura hecha antes. La aplicación no estaba levantada, así que se saltaron los casos de `aplicacion.integration.test.ts` que la necesitan; CP-INT-15 y CP-INT-22 sí se ejecutaron. En la misma rama, `npm test` aprobó 120 de 120, y `npx tsc --noEmit`, `npm run lint` y `npm run build` terminaron sin errores.

**Ejecución del 10-11-2026 (`npm run test:integracion`, JOA-24):** 40 de 40 aprobadas, con CP-INT-29 a CP-INT-33 agregados. Sin la aplicación levantada ni Supabase, los casos de `aplicacion.integration.test.ts` que los necesitan se saltaron. Entorno: rama `joa-24-pruebas-avisos`, Node.js 26.13, sin Supabase ni Docker, con una base PostgreSQL en memoria (PGlite 0.5 y pglite-socket 0.2) en `127.0.0.1:5433`, con las cinco migraciones aplicadas en orden; cómo montarla está en el PR #70. Falta repetirlas en `micrologist-dev` o en Docker. Con CP-INT-34 (reintento inmediato, rama `joa-27-reintento-aviso-vence-hoy`), 41 de 41 en el mismo entorno.

**Ejecución del 06-12-2026 (`npm run test:integracion`, JOS-32):** 80 de 80 aprobadas y ninguna saltada, con CP-INT-35 agregado. Entorno: rama `jos-32-monitor-con-base` desde `main` (`c83b2d7`), base local de `prisma dev` con todas las migraciones y el seed, y la aplicación levantada con `npm run dev` en `http://localhost:3999`, con un servidor local que imita Supabase Auth. Además, a mano: `/api/salud` respondió 200; sin la columna `empresa.modulo_ingresos` respondió 503 mientras `/login` seguía en 200, que es lo que pasó en ERR-05; con la base apagada, 503 en 0,09 s; y 200 otra vez al restaurar la columna y al volver a levantar la base.

---

## 7. Cuándo se ejecutan

| Momento | Qué se ejecuta |
|---|---|
| **En cada PR de código** | Pruebas automáticas (`npm test` y `npm run test:integracion`) y los casos del módulo que cambió (DoD, sección 3.1). |
| **Al cierre de cada iteración** (cada 2 semanas, acordado el 27-10-2026) | Casos funcionales y de seguridad de lo terminado en la iteración, registrados en su documento de pruebas. |
| **Primera entrega** (Iteración 3, 19-10 al 01-11) | Lo ejecutado en SIM-03 y los casos de primera entrega que siguen pendientes (sección 9). |
| **Al desplegar en Vercel** | CP-SEG-11, CP-REN-01 a CP-REN-03 y la parte de CP-FUN-13 que requiere volver a desplegar. |
| **Entrega final** (semana 15, según la profesora el 28-10-2026) | Todos los casos de la primera entrega otra vez (regresión), los casos del MVP ya detallados y la prueba con usuarios (CP-USA-01 y CP-USA-02). Antes se planificaban un MVP integrado en la semana 14 y la entrega final en la 18. |

---

## 8. Registro de resultados y de errores

- **Cada ejecución** se registra en un documento con el formato de [SIM-03](SIM-03_Pruebas_Primera_Entrega.md): versión probada (commit), fecha, entorno, cuentas usadas y, por cada caso, su ID, los pasos, el resultado esperado, el resultado obtenido y el estado. Cuando el caso lo permite, el resultado se confirma con una consulta de solo lectura a la base de datos.
- **Cada error** recibe un identificador `ERR-nn` y se registra con: el caso que lo encontró, los pasos para reproducirlo, el resultado esperado y el obtenido, la severidad (sección 5), el responsable y el estado. También se crea su tarjeta en el tablero del Project.
- **Cada corrección se vuelve a probar** con el mismo caso, y el resultado se agrega al registro (DoD, sección 3.3).
- **Evidencia:** las capturas van en `Evidencias de sistema/Aplicación/Capturas` y los documentos en `Evidencias de documentación`. Nunca contienen datos personales reales ni contraseñas.

---

## 9. Estado al 13-12-2026

Conteo de las tablas de la sección 6: **106 casos**, de los que 4 se retiraron con el módulo de ingresos (102 vigentes).

| Estado | Cantidad | Casos |
|---|---|---|
| ✅ Aprobado | 102 | CP-FUN-01 a 14, 20 a 33 y 43 a 48; CP-SEG-01 a 15, 17 y 18; CP-COM-01 a 06; CP-USA-01 a 03; CP-REN-01 a 07; CP-INT-01 a 35 |
| 🟡 Parcial | 0 | — |
| ⏳ Pendiente | 0 | — |
| ➖ Retirado | 4 | CP-FUN-40 a 42 y CP-SEG-16: el 09-12-2026 el equipo decidió quitar el módulo de ingresos de la aplicación. La tabla `ingreso` queda en la base, sin uso, para no perder datos |

El 27-10-2026 había 35 aprobados de 53 casos de la primera entrega. Desde entonces se aprobaron los de conductores (SIM-08), la versión publicada sin sesión (SIM-10), los avisos con la base de datos (SIM-11), los de documentos, la empresa y el conductor asignado (SIM-12), y la parte de la base de las pruebas de rendimiento (sección 6.5). El mismo 11-11-2026 se ejecutaron en local los casos de la primera entrega que necesitaban una sesión iniciada ([SIM-13](SIM-13_Casos_Pendientes_Primera_Entrega.md)). El 15-11-2026 se aprobaron CP-FUN-27 y 28 con un envío real en producción, y CP-COM-05 quedó parcial: el correo se revisó en Gmail, en computador y en celular, pero no en Outlook (SIM-11). El 03-12-2026 se detallaron los casos de turnos y del resumen de la flota, que ya están construidos (JOS-19 a JOS-21 y JOA-52): CP-FUN-29 a 32, más CP-SEG-15 para la separación entre empresas y CP-COM-06 para el celular (SIM-14). Ese mismo día se ejecutaron con las dos empresas y se aprobaron los seis, con los 25 criterios de JOA-14 y JOA-50 y sin errores ([SIM-15](SIM-15_Pruebas_Turnos_y_Resumen.md)). También el 03-12-2026, en la versión publicada, se aprobó CP-REN-02 (1,16 s como máximo para guardar) y se recorrieron Inicio y Turnos solo con el teclado; CP-USA-03 sigue parcial porque falta Lighthouse ([SIM-17](SIM-17_Pruebas_en_Produccion.md)). El 05-12-2026, José Vargas aprobó CP-COM-01 en un iPhone 17, CP-COM-05 en Outlook, CP-FUN-13 (los datos siguen después de 5 publicaciones), CP-REN-04 en producción (860 ms) y CP-REN-06 (respaldo de producción restaurado en una base de prueba). CP-COM-04 avanzó con Edge y Safari, y CP-REN-05 quedó parcial, con un monitor de disponibilidad activo desde ese día. También el 05-12-2026, en local, se aprobaron CP-FUN-14 y CP-SEG-12 cortando la base con la sesión iniciada: la aplicación avisa sin detalles técnicos y no se pierde lo escrito. CP-SEG-09 sigue parcial: la sesión vencida ya se probó, pero falta acordar cuánto dura la sesión. La noche del 05 al 06-12-2026 se aprobó CP-REN-03 en la versión publicada, con 100 vehículos de prueba en la Empresa A que se cargaron con el script de JOS-27 y se borraron al terminar (SIM-17). El 06-12-2026, en local, José Vargas aprobó los cuatro casos del módulo de ingresos con la Empresa A, la B y una empresa nueva: CP-FUN-40 a 42 y CP-SEG-16, con los 8 criterios de JOA-56 ([JOS-29](JOS-29_Pruebas_Modulo_Ingresos.md)). Se registraron dos errores, los dos cerrados ese día: ERR-05, porque el módulo se publicó sin aplicar antes su migración en producción, y ERR-06, porque con el módulo desactivado el listado respondía con el código 200. Ese mismo día se aprobó CP-SEG-09: el equipo acordó que la sesión se cierra a los 40 minutos sin usar la aplicación (JOS-28). También el 06-12-2026, José Vargas aprobó Firefox 161 en la versión publicada (CP-COM-04), y Chrome para Android se recorrió en local con un celular simulado, sin problemas; Esa noche lo probó en un teléfono real, un Samsung Galaxy S24 FE con Chrome 158, y CP-COM-04 quedó aprobado (SIM-17). También ese día se agregó y aprobó CP-INT-35 (JOS-32): el monitor de `/login` no detectó ERR-05 porque el login no usa la base, y la nueva ruta `/api/salud` sí falla cuando a la base le falta una columna o no responde. La madrugada del 06-12-2026, José Vargas midió la versión publicada con Lighthouse: se aprobaron CP-REN-01, con el contenido principal en 2,2 s o menos en las tres páginas, y CP-USA-03, con 100 en la auditoría de accesibilidad de las cinco páginas (SIM-17). El 07-12-2026 se registró la segunda ronda de la prueba con usuarios: CP-USA-01 se aprobó (los 4 registraron el vehículo sin ayuda en 37 s o menos) y CP-USA-02 sigue sin aprobarse (0 sí, 3 tal vez y 1 no), con el detalle y las observaciones en SIM-16. Ese mismo día, Simón Jofré clonó el repositorio en su computador y levantó la aplicación con Docker siguiendo el README, en 10 min 33 s, y CP-REN-07 quedó aprobado; es también la prueba de JOS-05 de que otro integrante levanta el entorno. El 09-12-2026 se aprobaron en la versión publicada, con la Empresa A y la B, los ocho casos de lo construido después de la prueba con usuarios: la carga desde Excel y el reporte para clientes (JOA-57), las mantenciones (JOA-58) y los arreglos de la tercera ronda (JOA-59), es decir, CP-FUN-43 a 48 y CP-SEG-17 y 18 ([SIM-18](SIM-18_Pruebas_Mejoras_Usuarios.md)). Se registró ERR-07, menor: en las páginas de carga desde Excel, la tabla de revisión saca la página de una pantalla de 360 px.

El 09-12-2026 se aprobó CP-USA-02 en la cuarta ronda de la prueba con usuarios: con la carga desde Excel, el reporte para clientes, las mantenciones y los arreglos de la tercera ronda ya publicados, los 4 dijeron que sí (2 la usarían y 2 la adoptan a prueba), con las respuestas textuales y las observaciones en SIM-16. Ese mismo día el equipo quitó el módulo de ingresos, y sus 4 casos quedaron retirados.

**Qué falta para cada uno de los casos que no están aprobados:**

| Qué se necesita | Casos |
|---|---|
| Otros recursos o decisiones | Ninguno: el 13-12-2026 se aprobó CP-REN-05, el último caso parcial |

**Errores registrados:**

| ID | Caso | Descripción | Cómo reproducirlo | Severidad | Responsable | Estado |
|---|---|---|---|---|---|---|
| ERR-01 | CP-SEG-13 | El 21-10-2026, `npm audit --omit=dev` informaba 3 vulnerabilidades altas: `next` 16.3.6, `sharp` y `source-map-js` (las dos últimas llegan a través de Next.js). Revisado de nuevo el 02-11-2026, con `next` 16.3.6 hay 2 avisos críticos y 5 altos. Los críticos son de ejecución remota de código sin iniciar sesión ([GHSA-2464-fhr4-w9xw](https://github.com/advisories/GHSA-2464-fhr4-w9xw) y [GHSA-673q-mjm6-r5xr](https://github.com/advisories/GHSA-673q-mjm6-r5xr)) y afectan a Next.js hasta la 16.4.0. Los altos son 2 de `next`, más `sharp`, `source-map-js` y `zod`. | Ejecutar `npm audit --omit=dev` desde `Aplicación`. | Bloqueante (antes Mayor): ejecutar código en el servidor permitiría ver o modificar datos de cualquier empresa (sección 5) | José (JOS-07). Umbral acordado el 27-10-2026: sin vulnerabilidades altas ni críticas (RNF-SEG-10) | Cerrado el 02-11-2026 (JOS-07): Next.js y `eslint-config-next` a 16.4.4 y `npm audit fix` sin `--force`; `npm audit --omit=dev` informa 0 vulnerabilidades. |
| ERR-02 | CP-FUN-12 (con la conexión caída en vez de lenta) | Si la solicitud de guardar falla, el formulario completo se reemplaza por la pantalla "No pudimos cargar los vehículos": el mensaje habla de cargar y no de guardar, y se pierde lo escrito (RNF-USA-04). Los datos ya guardados no cambian. Pasa en los formularios de vehículos, conductores, documentos y "Mi empresa", y en los botones de desactivar y reactivar. | Abrir la ficha de un vehículo, cambiar un campo, cortar la conexión y apretar "Guardar cambios" ([SIM-13](SIM-13_Casos_Pendientes_Primera_Entrega.md), sección 4). | Mayor: una funcionalidad falla, pero se puede seguir recargando y escribiendo de nuevo; no expone datos | Simón | Cerrado el 11-11-2026: `llamarAlServidor()` (`src/lib/guardado.ts`) muestra "No pudimos guardar. Revisa tu conexión e intenta nuevamente." y conserva lo escrito. Probado en los cuatro formularios y los dos botones, y con `tests/guardado.test.ts` (SIM-13, sección 4). |
| ERR-03 | CP-SEG-13 | El 20-11-2026 la GitHub Action falló en `npm audit --omit=dev --audit-level=high` sin que cambiara el código: se publicaron avisos nuevos. 3 altos por `effect` 3.20.0 ([GHSA-7589-6fvf-x4pw](https://github.com/advisories/GHSA-7589-6fvf-x4pw), ReDoS en `Schema.TemplateLiteral`), que llega con `@prisma/config` de Prisma 7.10.1, la última versión; y 1 moderado en `next` 16.4.4 (7 avisos, corregidos en la 16.4.6). `npm audit fix --force` proponía bajar Prisma a la 6.12.0, un cambio de versión mayor. | Ejecutar `npm audit --omit=dev` desde `Aplicación`. | Mayor: la Action falla en todos los PR, así que nada se puede integrar ni publicar. | Joaquín | ✅ Cerrado el 20-11-2026 (JOA-55): Next.js y `eslint-config-next` 16.4.6, y `effect` 3.22.5 con un `overrides` en `package.json`. `npm audit --omit=dev` informa 0 vulnerabilidades. Quitar el `overrides` cuando Prisma traiga una versión de `effect` corregida (JOS-06, sección 9). |
| ERR-04 | CP-SEG-13 | El 02-12-2026 la GitHub Action del PR #126 falló en `npm audit --omit=dev --audit-level=high` sin que cambiara el código: se publicó un aviso crítico en `cross-spawn` 7.0.0 a 7.0.6 ([GHSA-ghv9-86vm-4v8m](https://github.com/advisories/GHSA-ghv9-86vm-4v8m), inyección de comandos en Windows al ejecutar archivos batch), que llega con `foreground-child`. `npm audit fix` cambiaba muchos más paquetes de los necesarios. | Ejecutar `npm audit --omit=dev` desde `Aplicación`. | Mayor: la Action falla en todos los PR, así que nada se puede integrar ni publicar. | Joaquín | ✅ Cerrado el 02-12-2026 (PR #126): `cross-spawn` 7.1.2 en `package-lock.json`, con las mismas dependencias que la 7.0.6. `npm audit --omit=dev` informa 0 vulnerabilidades; lint, tipos y las 148 pruebas unitarias pasan. |
| ERR-05 | CP-FUN-40 (al revisar producción) | El PR #142 (módulo de ingresos) trae la migración `20261206120000_ingresos`, que agrega la columna `empresa.modulo_ingresos`. Se unió y se publicó el 06-12-2026 a las 04:14 UTC sin aplicar antes la migración en producción (SIM-10, sección 4.2). Como la sesión lee esa columna en cada página, después de iniciar sesión todas las pantallas mostraban "No pudimos cargar…". El inicio de sesión sí cargaba, así que el monitor de CP-REN-05, que revisa `/login`, no lo detectó. | En local, borrar la columna `modulo_ingresos` e iniciar sesión ([JOS-29](JOS-29_Pruebas_Modulo_Ingresos.md), sección 7). En producción se vio en `_prisma_migrations`, donde la última era `20261121203605_turnos`. | Bloqueante: impedía usar la aplicación con sesión. No se perdieron datos. | José | ✅ Cerrado el 06-12-2026 a las 04:49 UTC: `npm run db:deploy` en producción; `_prisma_migrations` muestra `20261206120000_ingresos`. Para que no se repita, la migración de un PR se aplica en producción antes de unirlo y se anota en el PR. |
| ERR-06 | CP-FUN-40 | Con el módulo de ingresos desactivado, `/ingresos` mostraba "No encontrado", pero respondía con el código 200 en vez de 404 (JOA-56, sección 2). La página está dentro de "Cargando ingresos…" (`loading.tsx`), y cuando revisaba el módulo la respuesta ya había salido. `/ingresos/nuevo` y la ficha sí respondían 404. | Desactivar el módulo y abrir `/ingresos` mirando el código de la respuesta (F12 > Red). | Menor: se veía bien y no mostraba datos | José | ✅ Cerrado el 06-12-2026 (JOS-29): `src/app/ingresos/(listado)/layout.tsx` revisa el módulo antes de "Cargando ingresos…". Probado de nuevo: responde 404, y con la base caída se ve la pantalla de error de ingresos. |
| ERR-07 | CP-FUN-43 y CP-FUN-47 (SIM-18) | En "Cargar desde Excel", de vehículos y de conductores, la página mide 360 px hasta apretar "Revisar planilla". Cuando aparece la tabla de revisión, queda más ancha que la pantalla y hay que moverla hacia el lado: a 360 px, en vehículos mide 387 px con una fila correcta y 411 px con una fila con error, y en conductores, 422 px y 462 px. A 452 px también pasa en conductores (462 px). La tabla tiene su propio desplazamiento, pero igual empuja la página. No cumple RNF-COM-01. | Con un ancho de 360 px (F12 > modo celular), abrir Conductores › Cargar desde Excel, pegar una planilla con una fila y apretar "Revisar planilla" ([SIM-18](SIM-18_Pruebas_Mejoras_Usuarios.md), sección 4). | Menor: es de presentación; se puede revisar y registrar moviendo la página | Por asignar | Abierto |

Las dos observaciones menores de presentación de SIM-03 (sección 6) no eran errores; quedan registradas allí y se corrigieron el 27-10-2026. La observación menor de SIM-13 (los filtros apretados a 768 px) tampoco es un error; queda registrada allí y se corrigió el 11-11-2026.

---

## 10. Relación con JOA-05

Con esta tabla se completa la sección 7 de JOA-05: cada requisito tiene al menos un caso.

| Requisito | Caso(s) | | Requisito | Caso(s) |
|---|---|---|---|---|
| RNF-SEG-01 | CP-SEG-01, CP-SEG-02, CP-SEG-15, CP-SEG-16, CP-INT-12, CP-INT-13, CP-INT-21, CP-INT-23 | | RNF-USA-01 | CP-USA-01 |
| RNF-SEG-02 | CP-SEG-03, CP-SEG-04, CP-SEG-05, CP-SEG-15, CP-SEG-16, CP-INT-05, CP-INT-08, CP-INT-10, CP-INT-15, CP-INT-18, CP-INT-19, CP-INT-22 | | RNF-USA-02 | CP-USA-02 |
| RNF-SEG-03 | CP-SEG-06, CP-SEG-15, CP-SEG-16 | | RNF-USA-03 | CP-FUN-05, CP-FUN-11 |
| RNF-SEG-04 | CP-SEG-07 | | RNF-USA-04 | CP-FUN-09, CP-FUN-11 |
| RNF-SEG-05 | CP-SEG-08, CP-INT-10 | | RNF-USA-05 | CP-FUN-12 |
| RNF-SEG-06 | CP-SEG-09, CP-INT-13 | | RNF-USA-06 | CP-USA-03 |
| RNF-SEG-07 | CP-SEG-10 | | RNF-COM-01 | CP-COM-01, CP-COM-06 |
| RNF-SEG-08 | CP-SEG-11, CP-SEG-14 | | RNF-COM-02 | CP-COM-02 |
| RNF-SEG-09 | CP-SEG-12 | | RNF-COM-03 | CP-COM-03 |
| RNF-SEG-10 | CP-SEG-13 | | RNF-COM-04 | CP-COM-04 |
| RNF-REN-01 | CP-REN-01 | | RNF-COM-05 | CP-COM-05 |
| RNF-REN-02 | CP-REN-02 | | RNF-DIS-01 | CP-REN-05, CP-INT-35 |
| RNF-REN-03 | CP-REN-03 | | RNF-DIS-02 | CP-FUN-02, CP-FUN-07, CP-FUN-13, CP-INT-01 |
| RNF-REN-04 | CP-REN-04 | | RNF-DIS-03 | CP-REN-06 |
| | | | RNF-DIS-04 | CP-FUN-14, CP-INT-26 |
| | | | RNF-DIS-05 | CP-REN-07 |

---

## 11. Riesgos

| Riesgo | Cómo lo manejamos |
|---|---|
| Sin despliegue no se pueden probar HTTPS, rendimiento ni disponibilidad. | Esos casos quedan programados para el despliegue (sección 7) y no bloquean las pruebas en local. |
| Pocas personas disponibles para la prueba con usuarios. | Agendarla con anticipación; si no se consiguen personas del rubro, usar personas que no conozcan la aplicación. |
| La base de desarrollo es compartida y los datos de prueba se acumulan. | Patentes que empiezan con `SIM` y registro de lo creado en cada ejecución (sección 4). Las pruebas de integración no dejan datos: trabajan en transacciones que se deshacen. |
| Las pruebas de integración necesitan el `.env` y la aplicación levantada. | Si falta algo, se saltan con un aviso y no fallan; por eso `npm test` sigue siendo la prueba mínima de cada PR, y la ejecución completa se anota en el registro. |
| El equipo no tiene todos los navegadores y dispositivos de RNF-COM-04. | Usar los dispositivos de los integrantes y anotar los que no se pudieron probar. |
| Los planes gratuitos de Vercel y Supabase limitan las mediciones de disponibilidad. | RNF-DIS-01 se confirmó el 06-12-2026 con los planes actuales; el monitor externo mide desde el 05-12-2026 (CP-REN-05). |

---

## 12. Pendientes

- **Proponer agregar `npm run test:integracion`** a la sección 3.1 de la Definition of Done (SIM-05), junto a `npm test`.
- **Pruebas de rendimiento en la versión publicada:** las consultas de la base y el proceso de avisos ya tienen pruebas automáticas (sección 6.5). En `https://micrologist-equipo09.vercel.app` se aprobaron el tiempo de guardar (CP-REN-02) el 03-12-2026, y la pantalla con 100 vehículos (CP-REN-03) y Lighthouse de CP-REN-01 el 06-12-2026 (SIM-17).
- **Política de contenido con nonce:** la CSP de CP-SEG-14 todavía no restringe los scripts, para no interferir con Next.js. Restringirlos requiere generar un nonce en el proxy en cada solicitud.
- **Casos de la primera entrega:** los que se podían probar en local ya están (SIM-13, 11-11-2026), y ERR-02 y la observación de SIM-13 se corrigieron el mismo día. Los que quedan necesitan la versión publicada, usuarios u otros recursos (sección 9). ERR-01 se cerró el 02-11-2026 (JOS-07).
- **Registrar con su ID las pruebas automáticas de turnos y del resumen** (`tests/turnos.test.ts`, `tests/resumen.test.ts` y los de `tests/integracion/` de los dos módulos), que hoy no aparecen en la sección 6.6.
- **Fecha de la entrega de la semana 15:** martes 17-11-2026 (JOA-19).

---

## 13. Checklist de SIM-04

- [x] Tipos de prueba definidos, con el quinto tipo, rendimiento y disponibilidad, acordado el 27-10-2026 (sección 2).
- [x] Técnicas, entornos, datos y criterios de entrada y de salida (secciones 3 a 5).
- [x] Casos con identificador para la primera entrega, el MVP y el módulo opcional (sección 6).
- [x] Cada requisito de JOA-05 cubierto por al menos un caso (sección 10).
- [x] Cuándo se ejecuta cada grupo de casos y cómo se registran los resultados y los errores (secciones 7 y 8).
- [x] Estado de los 94 casos al 11-11-2026, con lo que falta para cada uno (sección 9).
- [x] Tipo de prueba de integración con 15 casos automáticos en el código, ejecutados el 22-10-2026 (secciones 2 y 6.6).
- [x] Encabezados de seguridad: CP-SEG-14 y CP-INT-16, aprobados el 27-10-2026 (secciones 6.2 y 6.6).
- [x] Casos de conductores: CP-FUN-20 a 22 y CP-INT-17 a 22, aprobados el 02-11-2026 en SIM-08 (secciones 6.1 y 6.6).
- [x] Avisos por correo: CP-INT-23 a 28 aprobados, los de la base de datos el 10-11-2026 en SIM-11 (sección 6.6). CP-FUN-27 y 28, con un envío real el 15-11-2026.
- [x] Pruebas de rendimiento en el código: la parte de la base de CP-REN-03 y CP-REN-04, aprobadas el 10-11-2026 (sección 6.5).
- [x] Casos de documentos, datos de la empresa y conductor asignado: CP-FUN-23 a CP-FUN-26 y CP-FUN-33, aprobados el 10-11-2026 en SIM-12 (sección 6.1).
- [x] Casos pendientes de la primera entrega que se podían probar en local: CP-FUN-06, 08, 11 y 12 y CP-COM-02 y 03 aprobados, y CP-USA-03 parcial, el 11-11-2026 en SIM-13; ERR-02 registrado y cerrado el mismo día (secciones 6 y 9).
- [x] Casos de turnos y del resumen de la flota: CP-FUN-29 a 32, CP-SEG-15 y CP-COM-06, detallados el 03-12-2026 en SIM-14 con los criterios de JOA-14 y JOA-50 (secciones 6.1 a 6.3).
- [x] Ejecución de esos casos con las dos empresas: aprobados el 03-12-2026 en SIM-15, con 25 de 25 criterios.
- [x] Tiempo de guardar en la versión publicada: CP-REN-02 aprobado el 03-12-2026 en SIM-17, junto con el teclado de Inicio y Turnos para CP-USA-03 (secciones 6 y 9).
- [x] Resultados de José Vargas del 05-12-2026: CP-COM-01, CP-COM-05, CP-FUN-13, CP-REN-04 y CP-REN-06 aprobados, y CP-COM-04 y CP-REN-05 parciales (secciones 6 y 9).
- [x] Fallas con la sesión iniciada, el 05-12-2026 en local: CP-FUN-14 y CP-SEG-12 aprobados, y la sesión vencida de CP-SEG-09 probada; CP-SEG-09 sigue parcial hasta acordar la duración de la sesión (secciones 6 y 9).
- [x] Pantalla con 100 vehículos en la versión publicada: CP-REN-03 aprobado la noche del 05 al 06-12-2026 en SIM-17 (secciones 6 y 9).
- [x] Módulo de ingresos: CP-FUN-40 a 42 y CP-SEG-16 aprobados el 06-12-2026 en JOS-29, con ERR-05 y ERR-06 registrados y cerrados (secciones 6 y 9).
- [x] Duración de la sesión acordada (40 minutos sin uso, JOS-28): CP-SEG-09 aprobado el 06-12-2026 (secciones 6 y 9).
- [x] Firefox 161 aprobado en la versión publicada el 06-12-2026 (CP-COM-04); Chrome para Android solo simulado, falta un teléfono real (secciones 6 y 9).
- [x] Ruta de salud para el monitor: CP-INT-35 agregado y aprobado el 06-12-2026 en JOS-32, con 80 de 80 pruebas de integración (secciones 6.6 y 9).
- [x] Lighthouse en la versión publicada: CP-REN-01 y CP-USA-03 aprobados el 06-12-2026, con 100 en accesibilidad en las cinco páginas (SIM-17; secciones 6 y 9).
- [x] Chrome en un Android real (Samsung Galaxy S24 FE): CP-COM-04 aprobado el 06-12-2026 en SIM-17 (secciones 6 y 9).
- [x] Otro integrante levanta el proyecto con Docker siguiendo el README: CP-REN-07 aprobado el 07-12-2026, en 10 min 33 s, con capturas de la terminal, Inicio y Turnos (secciones 6 y 9).
- [x] Carga desde Excel, reporte para clientes, mantenciones y arreglos de la tercera ronda: CP-FUN-43 a 48 y CP-SEG-17 y 18 aprobados el 09-12-2026 en SIM-18, con ERR-07 registrado (secciones 6 y 9).
- [x] Revisión de Joaquín y José en el PR.
- [x] Disponibilidad: CP-REN-05 aprobado el 13-12-2026 con las capturas de UptimeRobot (100 % desde el 05-12-2026), con observaciones (secciones 6 y 9).
