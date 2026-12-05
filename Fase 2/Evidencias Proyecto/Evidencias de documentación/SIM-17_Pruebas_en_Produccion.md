# SIM-17 · Pruebas pendientes en producción

| | |
|---|---|
| **Tarea** | [SIM-17] Pruebas pendientes en producción: Lighthouse, tiempo de guardar, accesibilidad, otros navegadores y Outlook |
| **Responsable** | Simón Jofré (Scrum Master) |
| **Revisión** | José Vargas y Joaquín Orellana |
| **Estado** | En ejecución: CP-REN-02 y CP-COM-05 aprobados, el teclado de Inicio y Turnos aprobado (CP-USA-03), y Edge y Safari aprobados (CP-COM-04); faltan Lighthouse, Firefox y Chrome para Android |
| **Fecha** | 03-12-2026 · actualizado el 05-12-2026 (Edge, Safari y Outlook, probados por José Vargas) |

Este documento registra los casos del [plan de pruebas](SIM-04_Plan_de_Pruebas.md) que solo se pueden medir en la versión publicada o con otros dispositivos: CP-REN-01, CP-REN-02, CP-USA-03, CP-COM-04 y CP-COM-05. Se miden en `https://micrologist-equipo09.vercel.app` con la cuenta de la Empresa A. Las capturas van en `Evidencias de sistema/Aplicación/Capturas`, con el nombre del caso (por ejemplo, `SIM-17_CP-REN-01_login_1.png`).

---

## 1. CP-REN-01 · Carga en un celular simulado (meta: 2,5 s o menos)

**Cómo se mide**, en Chrome de computador:

1. Abrir la página, apretar **F12** y elegir la pestaña **Lighthouse**.
2. En *Mode*, **Navigation**; en *Device*, **Mobile** (simula un celular con 4G lenta); en *Categories*, solo **Performance**.
3. Apretar **Analyze page load** y anotar **Largest Contentful Paint** (el contenido principal).
4. Repetir 3 veces por página. El inicio de sesión se mide en una ventana de incógnito, sin sesión; las otras dos, con la sesión iniciada.

| Página | Medición 1 | Medición 2 | Medición 3 | Mediana | ¿Cumple? |
|---|---|---|---|---|---|
| Inicio de sesión (`/login`) | — | — | — | — | — |
| Listado de vehículos (`/vehiculos`) | — | — | — | — | — |
| Formulario de vehículo (`/vehiculos/nuevo`) | — | — | — | — | — |

---

## 2. CP-REN-02 · Tiempo de guardar (meta: 2 s o menos)

**Cómo se mide:**

1. Abrir el formulario, apretar **F12**, elegir la pestaña **Red** (*Network*) y marcar el filtro **Fetch/XHR**.
2. Registrar un vehículo y anotar la columna **Tiempo** (*Time*) de la solicitud que aparece al apretar el botón.
3. Repetir 5 veces al registrar (patentes **SIMR-01** a **SIMR-05**, tipo Van, marca Toyota, modelo Hiace, año 2021, capacidad 12) y 5 veces al editar (cambiar el modelo de uno de ellos).

| Acción | 1 | 2 | 3 | 4 | 5 | Máximo | ¿Cumple? |
|---|---|---|---|---|---|---|---|
| Registrar | 0,83 s | 0,64 s | 0,60 s | 0,53 s | 1,16 s | 1,16 s | ✅ Sí |
| Editar | 0,65 s | 0,71 s | 0,84 s | 0,74 s | 0,58 s | 0,84 s | ✅ Sí |

**Cómo se midió:** el 03-12-2026, entre las 15:55 y las 16:05, con la cuenta de la Empresa A, en un navegador basado en Chromium en el computador. El tiempo de cada solicitud se tomó de los tiempos que registra el propio navegador (`performance`, *Resource Timing*), que es lo mismo que muestra la columna **Tiempo** de la pestaña **Red**. Al editar se cambió 5 veces el modelo de SIMR-01, alternando "Hiace Commuter" y "Hiace"; quedó en "Hiace Commuter". Cada vez apareció "Vehículo registrado correctamente." o "Los cambios del vehículo se guardaron.".

La medición más lenta fue el registro 5 (1,16 s), en que el servidor tardó 0,75 s en empezar a responder; en las otras nueve tardó entre 0,46 y 0,79 s. Como referencia, desde el clic hasta ver el aviso en el listado pasaron entre 0,57 y 1,47 s; en el registro 5 fueron 3,69 s, con la ventana del navegador en segundo plano. La meta se compara con el tiempo de la solicitud, como dice el paso 2.

Al terminar se desactivaron SIMR-01 a SIMR-05 desde su ficha (16:09 a 16:11), porque la aplicación no elimina vehículos. Ya no aparecen en el listado, e "Inicio" quedó con 4 activos, 1 en mantención y 7 inactivos.

---

## 3. CP-USA-03 · Accesibilidad (meta: 90 o más)

**Lighthouse:** igual que en la sección 1, pero en *Categories* solo **Accessibility**, una vez por página.

| Página | Puntaje | Avisos principales |
|---|---|---|
| Inicio de sesión | — | — |
| Inicio (resumen de la flota) | — | — |
| Vehículos | — | — |
| Formulario de vehículo | — | — |
| Turnos | — | — |

**Solo con el teclado:** el teclado, el foco y las etiquetas ya se aprobaron en local el 11-11-2026 ([SIM-13](SIM-13_Casos_Pendientes_Primera_Entrega.md)), antes de que existieran "Inicio" y "Turnos". Falta recorrer esas dos pantallas con **Tab**, **Shift+Tab**, **Enter** y **Espacio**: asignar un turno y anularlo, sin usar el mouse.

Se recorrieron el 03-12-2026, entre las 16:04 y las 16:08, en la versión publicada, con la ventana a 1280 px de ancho (Inicio también a 512 px). En cada elemento que recibió el foco se revisó que se marcara con un contorno o un anillo.

| Pantalla | ¿Se usa solo con el teclado? | ¿El foco siempre se ve? | Observaciones |
|---|---|---|---|
| Inicio | ✅ Sí | ✅ Sí | 16 elementos en orden: el logo, el menú, "Cerrar sesión", "Registrar vehículo", "Registrar documento" y las 6 tarjetas. **Shift+Tab** vuelve atrás y **Enter** en la tarjeta "Vencidos" abre Documentos con ese filtro. En el botón naranjo el foco es una línea blanca con un anillo oscuro, y se ve. A 512 px el menú se pliega en "Menú", que también recibe el foco. No hay un enlace para saltar el menú: con la ventana ancha hay que pasar 8 elementos antes de llegar al resumen. |
| Turnos: asignar y anular | ✅ Sí | ✅ Sí | Se llegó a Turnos con **Tab** y **Enter** desde el menú. Se asignó un turno para el 03-12-2026 en la tarde, SIMR-01 con María Muñoz (ficticia): la jornada, el vehículo y el conductor se eligen con las flechas, la fecha recorre día, mes y año con **Tab**, y "Asignar turno" se apretó con **Espacio**. Apareció "Turno asignado correctamente.". Después se abrió el turno con **Enter** desde su tarjeta y se anuló con el motivo "Prueba de teclado SIM-17": la confirmación se abre con **Enter** o **Espacio** y pone el foco en "Motivo"; mientras está abierta, **Tab** solo recorre "Motivo", "Volver" y "Anular turno"; **Escape** la cierra y devuelve el foco al botón. Apareció "Turno anulado.". Después de guardar o anular, el siguiente **Tab** parte desde el principio del contenido de la página. |

El turno anulado queda a la vista en el día 03-12-2026, como todos los turnos anulados (JOA-14, criterio 10), y SIMR-01 se desactivó después (sección 2).

---

## 4. CP-COM-04 · Otros navegadores

**Flujo principal:** iniciar sesión, registrar un vehículo, editarlo y cerrar sesión. La versión se ve en `edge://version` (Edge), en **Ayuda > Acerca de Firefox** (Firefox) y en **Configuración > Acerca de Chrome** (Chrome para Android).

| Navegador | Versión | Dispositivo | ¿Funciona? | Observaciones |
|---|---|---|---|---|
| Edge | 158 | Computador | ✅ Sí | Observación menor: al cargar, la consola muestra un aviso de React por atributos distintos. No afecta el uso. |
| Safari | WebKit 26 | Computador | ✅ Sí | — |
| Safari para iPhone | No se anotó | iPhone 17 | ✅ Sí | — |
| Firefox | — | Computador | — | — |
| Chrome para Android | — | Celular | — | — |

Edge y los dos Safari los probó José Vargas el 05-12-2026, con la cuenta de la Empresa A: inicio, registrar un vehículo, buscar por patente, conductores, documentos y turnos.

---

## 5. CP-COM-05 · Correo de aviso en Outlook

El correo se revisó en Gmail el 15-11-2026 ([SIM-11](SIM-11_Alertas_por_Correo.md), sección 5). Para verlo en Outlook, se agrega la cuenta que recibe los avisos a la aplicación de Outlook del computador y del celular, y se abre el último correo de aviso.

| Dónde | ¿Se ve completo? | ¿Se lee bien? | ¿Hay que moverse hacia el costado? | Observaciones |
|---|---|---|---|---|
| Outlook en el computador | ✅ Sí | ✅ Sí | No | Lo revisó José Vargas el 05-12-2026. |
| Outlook en el celular | ✅ Sí | ✅ Sí | No | Lo revisó José Vargas el 05-12-2026. |

---

## 6. Resultado

| Caso | Estado |
|---|---|
| CP-REN-01 | ⏳ Pendiente |
| CP-REN-02 | ✅ Aprobado: 1,16 s como máximo al registrar y 0,84 s al editar (sección 2) |
| CP-USA-03 (Lighthouse y teclado en Inicio y Turnos) | 🟡 Teclado aprobado en Inicio y Turnos (sección 3); falta Lighthouse |
| CP-COM-04 | 🟡 Edge, Safari y Safari para iPhone aprobados (sección 4); faltan Firefox y Chrome para Android |
| CP-COM-05 (Outlook) | ✅ Aprobado: completo y legible en Outlook, en el computador y en el celular (sección 5) |

CP-REN-02, CP-COM-05 y los avances de CP-USA-03 y CP-COM-04 ya están en SIM-04 (secciones 6 y 9). Los demás estados se copian cuando estén las mediciones.

---

## 7. Checklist de SIM-17

- [x] Pasos y tablas de cada caso (secciones 1 a 5).
- [x] Tiempo de guardar (CP-REN-02) y recorrido con el teclado de Inicio y Turnos (CP-USA-03), el 03-12-2026 (secciones 2 y 3).
- [x] Edge y Safari (CP-COM-04) y Outlook (CP-COM-05), revisados por José Vargas el 05-12-2026 (secciones 4 y 5).
- [ ] Lighthouse (CP-REN-01 y CP-USA-03), y Firefox y Chrome para Android (CP-COM-04), con sus capturas.
- [x] Vehículos SIMR-01 a SIMR-05 desactivados.
- [x] CP-REN-02 y el avance de CP-USA-03 al día en SIM-04.
- [x] CP-COM-05 y el avance de CP-COM-04 al día en SIM-04.
- [ ] Los demás estados al día en SIM-04.
- [ ] Revisión de José y Joaquín en el PR.
