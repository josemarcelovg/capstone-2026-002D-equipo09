# SIM-17 · Pruebas pendientes en producción

| | |
|---|---|
| **Tarea** | [SIM-17] Pruebas pendientes en producción: Lighthouse, tiempo de guardar, accesibilidad, otros navegadores y Outlook |
| **Responsable** | Simón Jofré (Scrum Master) |
| **Revisión** | José Vargas y Joaquín Orellana |
| **Estado** | Preparada: faltan las mediciones |
| **Fecha** | 03-12-2026 |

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
| Registrar | — | — | — | — | — | — | — |
| Editar | — | — | — | — | — | — | — |

Al terminar se desactivan SIMR-01 a SIMR-05, porque la aplicación no elimina vehículos.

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

| Pantalla | ¿Se usa solo con el teclado? | ¿El foco siempre se ve? | Observaciones |
|---|---|---|---|
| Inicio | — | — | — |
| Turnos: asignar y anular | — | — | — |

---

## 4. CP-COM-04 · Otros navegadores

**Flujo principal:** iniciar sesión, registrar un vehículo, editarlo y cerrar sesión. La versión se ve en `edge://version` (Edge), en **Ayuda > Acerca de Firefox** (Firefox) y en **Configuración > Acerca de Chrome** (Chrome para Android).

| Navegador | Versión | Dispositivo | ¿Funciona? | Observaciones |
|---|---|---|---|---|
| Edge | — | Computador | — | — |
| Firefox | — | Computador | — | — |
| Chrome para Android | — | Celular | — | — |

Safari y Safari para iPhone quedan sin probar si nadie del equipo tiene esos dispositivos (SIM-04, sección 11).

---

## 5. CP-COM-05 · Correo de aviso en Outlook

El correo se revisó en Gmail el 15-11-2026 ([SIM-11](SIM-11_Alertas_por_Correo.md), sección 5). Para verlo en Outlook, se agrega la cuenta que recibe los avisos a la aplicación de Outlook del computador y del celular, y se abre el último correo de aviso.

| Dónde | ¿Se ve completo? | ¿Se lee bien? | ¿Hay que moverse hacia el costado? | Observaciones |
|---|---|---|---|---|
| Outlook en computador | — | — | — | — |
| Outlook en el celular | — | — | — | — |

---

## 6. Resultado

| Caso | Estado |
|---|---|
| CP-REN-01 | ⏳ Pendiente |
| CP-REN-02 | ⏳ Pendiente |
| CP-USA-03 (Lighthouse y teclado en Inicio y Turnos) | ⏳ Pendiente |
| CP-COM-04 | ⏳ Pendiente |
| CP-COM-05 (Outlook) | ⏳ Pendiente |

Los estados se copian a SIM-04 (secciones 6 y 9) cuando estén las mediciones.

---

## 7. Checklist de SIM-17

- [x] Pasos y tablas de cada caso (secciones 1 a 5).
- [ ] Mediciones y capturas de cada caso.
- [ ] Vehículos SIMR-01 a SIMR-05 desactivados.
- [ ] Estados al día en SIM-04.
- [ ] Revisión de José y Joaquín en el PR.
