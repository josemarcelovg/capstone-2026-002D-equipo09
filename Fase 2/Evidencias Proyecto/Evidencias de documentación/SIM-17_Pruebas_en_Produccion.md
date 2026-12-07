# SIM-17 · Pruebas pendientes en producción

| | |
|---|---|
| **Tarea** | [SIM-17] Pruebas pendientes en producción: Lighthouse, tiempo de guardar, accesibilidad, otros navegadores y Outlook |
| **Responsable** | Simón Jofré (Scrum Master) |
| **Revisión** | José Vargas y Joaquín Orellana |
| **Estado** | Terminado: CP-REN-01, CP-REN-02, CP-REN-03, CP-USA-03, CP-COM-04 y CP-COM-05 aprobados |
| **Fecha** | 03-12-2026 · actualizado el 05-12-2026 (Edge, Safari y Outlook, probados por José Vargas) y el 06-12-2026 (CP-REN-03 con 100 vehículos; Firefox, probado por José Vargas, y Chrome para Android simulado en local; Lighthouse de CP-REN-01 y CP-USA-03, medido por José Vargas; y Chrome en un Android real, probado por José Vargas) |

Este documento registra los casos del [plan de pruebas](SIM-04_Plan_de_Pruebas.md) que solo se pueden medir en la versión publicada o con otros dispositivos: CP-REN-01, CP-REN-02, CP-REN-03, CP-USA-03, CP-COM-04 y CP-COM-05. Se miden en `https://micrologist-equipo09.vercel.app` con la cuenta de la Empresa A. Las capturas van en `Evidencias de sistema/Aplicación/Capturas`, con el nombre del caso (por ejemplo, `SIM-17_CP-REN-01_login_1.png`).

---

## 1. CP-REN-01 · Carga en un celular simulado (meta: 2,5 s o menos)

**Cómo se mide**, en Chrome de computador:

1. Abrir la página, apretar **F12** y elegir la pestaña **Lighthouse**.
2. En *Mode*, **Navigation**; en *Device*, **Mobile** (simula un celular con 4G lenta); en *Categories*, solo **Performance**.
3. Apretar **Analyze page load** y anotar **Largest Contentful Paint** (el contenido principal).
4. Repetir 3 veces por página. El inicio de sesión se mide en una ventana de incógnito, sin sesión; las otras dos, con la sesión iniciada.

| Página | Medición 1 | Medición 2 | Medición 3 | Mediana | ¿Cumple? |
|---|---|---|---|---|---|
| Inicio de sesión (`/login`) | 1,4 s | 1,4 s | 1,3 s | 1,4 s | ✅ Sí |
| Listado de vehículos (`/vehiculos`) | 2,1 s | 1,3 s | 2,0 s | 2,0 s | ✅ Sí |
| Formulario de vehículo (`/vehiculos/nuevo`) | 1,5 s | 2,4 s | 2,2 s | 2,2 s | ✅ Sí |

**Cómo se midió:** José Vargas, la madrugada del 06-12-2026, con los pasos de arriba. El inicio de sesión se midió en una ventana de incógnito. Las otras dos páginas se midieron con la sesión iniciada y con "Clear storage" desmarcado en la configuración de Lighthouse, para que la medición no cerrara la sesión. La sesión fue la de una de las empresas de prueba de producción, con 4 vehículos, no la de la Empresa A; las capturas no muestran el nombre de la cuenta. Capturas: `SIM-17_CP-REN-01_login_1.png` a `_3`, `SIM-17_CP-REN-01_vehiculos_1.png` a `_3` y `SIM-17_CP-REN-01_formulario_1.png` a `_3`.

**Observaciones:**

- **Puntaje de Performance:** 90 a 93 en el inicio de sesión, 76 a 88 en el listado y 80 a 89 en el formulario. Lo que más lo baja es el *Total Blocking Time* (310 a 930 ms), que es el tiempo en que el navegador está ocupado con el JavaScript de la página. No es parte de la meta, pero es lo primero que habría que mejorar.
- **El formulario varió entre mediciones:** su *Speed Index* fue 2,0 s, 5,1 s y 9,4 s, aunque el contenido principal se mantuvo entre 1,5 y 2,4 s. La página no tiene animaciones, así que la diferencia parece venir de la red o del computador durante la medición.
- **Medición extra de Inicio (`/`):** con la sesión iniciada, el contenido principal cargó en 1,8 s, con un puntaje de 92 (`SIM-17_CP-REN-01_inicio_extra.png`).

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
| Inicio de sesión | 100 | Ninguno |
| Inicio (resumen de la flota) | 100 | Ninguno |
| Vehículos | 100 | Ninguno |
| Formulario de vehículo | 100 | Ninguno |
| Turnos | 100 | Ninguno |

José Vargas midió las cinco la madrugada del 06-12-2026: el inicio de sesión en una ventana de incógnito, y las demás con la sesión iniciada. Cada captura muestra la dirección de la página medida (`SIM-17_CP-USA-03_login.png`, `_inicio.png`, `_vehiculos.png`, `_formulario.png` y `_turnos.png`).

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
| Safari para iPhone | iOS 27 | iPhone 17 | ✅ Sí | — |
| Firefox | 161.0.1 (64 bits) | Computador | ✅ Sí | — |
| Chrome para Android | 158.0.8127.107 | Samsung Galaxy S24 FE (Android 16) | ✅ Sí | Antes se simuló en local con un Pixel 7, sin problemas (ver abajo). |

Edge y los dos Safari los probó José Vargas el 05-12-2026, con la cuenta de la Empresa A: inicio, registrar un vehículo, buscar por patente, conductores, documentos y turnos.

Firefox lo probó José Vargas el 06-12-2026 en la versión publicada: inicio, registrar el vehículo FIRE-11, buscarlo, editarlo, conductores, documentos, turnos, desactivar FIRE-11 y cerrar sesión ([vehículo editado](<../Evidencias de sistema/Aplicación/Capturas/SIM-17_CP-COM-04_firefox_vehiculo.png>), [versión](<../Evidencias de sistema/Aplicación/Capturas/SIM-17_CP-COM-04_firefox_version.png>)).

Chrome para Android se simuló primero: el 06-12-2026 se recorrió el mismo flujo en local con un Pixel 7 simulado (Android 14, pantalla de 412 × 839, con el motor de Edge 158, que es el mismo de Chrome): iniciar sesión, abrir el menú del celular, registrar ANDR-22, buscarlo, editarlo, conductores, documentos, turnos, desactivarlo y cerrar sesión. Pasaron los 10 pasos, sin errores en la consola y sin que la página se saliera de la pantalla ([menú](<../Evidencias de sistema/Aplicación/Capturas/SIM-17_CP-COM-04_android_simulado_menu.png>), [vehículo registrado](<../Evidencias de sistema/Aplicación/Capturas/SIM-17_CP-COM-04_android_simulado_registro.png>)). Un celular simulado no reemplaza uno real, así que después se probó en uno.

Chrome para Android lo probó José Vargas el 06-12-2026 en un teléfono real, un Samsung Galaxy S24 FE con Android 16 y Chrome 158.0.8127.107, en la versión publicada y con una cuenta distinta de la Empresa A: abrir el menú, registrar ANDR-22, buscarlo, editarlo, conductores, documentos, turnos, desactivar ANDR-22 y cerrar sesión. Todo funcionó y ninguna pantalla se salió hacia el lado ([menú](<../Evidencias de sistema/Aplicación/Capturas/SIM-17_CP-COM-04_android_real_menu.jpg>), [vehículo registrado](<../Evidencias de sistema/Aplicación/Capturas/SIM-17_CP-COM-04_android_real_registro.jpg>), [vehículo editado](<../Evidencias de sistema/Aplicación/Capturas/SIM-17_CP-COM-04_android_real_editado.jpg>), [vehículo desactivado](<../Evidencias de sistema/Aplicación/Capturas/SIM-17_CP-COM-04_android_real_desactivado.jpg>), [versión](<../Evidencias de sistema/Aplicación/Capturas/SIM-17_CP-COM-04_android_real_version.jpg>)). En la captura del menú se tapó el nombre de la cuenta y de la empresa, y no se guardó la de conductores, porque muestran datos de personas.

---

## 5. CP-COM-05 · Correo de aviso en Outlook

El correo se revisó en Gmail el 15-11-2026 ([SIM-11](SIM-11_Alertas_por_Correo.md), sección 5). Para verlo en Outlook, se agrega la cuenta que recibe los avisos a la aplicación de Outlook del computador y del celular, y se abre el último correo de aviso.

| Dónde | ¿Se ve completo? | ¿Se lee bien? | ¿Hay que moverse hacia el costado? | Observaciones |
|---|---|---|---|---|
| Outlook en el computador | ✅ Sí | ✅ Sí | No | Lo revisó José Vargas el 05-12-2026. |
| Outlook en el celular | ✅ Sí | ✅ Sí | No | Lo revisó José Vargas el 05-12-2026. |

---

## 6. CP-REN-03 · Vehículos con 100 vehículos en la empresa (meta: 2,5 s o menos para el contenido principal, y 1 s o menos para buscar y filtrar)

**Cómo se midió**, la noche del 05 al 06-12-2026, con la cuenta de la Empresa A, en Chrome 158 del computador, en una ventana de incógnito:

1. **Carga:** a las 23:11 del 05-12-2026 se ejecutó `prueba-100-vehiculos.sql` (JOS-27, [Base de datos](<../Evidencias de sistema/Base de datos/README.md>)) en Supabase > SQL Editor, en la base de producción. La comprobación del final dio activo 80, en_mantencion 10 e inactivo 10, con patentes RZ0001 a RZ0100 ([captura](<../Evidencias de sistema/Aplicación/Capturas/SIM-17_CP-REN-03_carga_100_vehiculos.png>)).
2. **Contenido principal de `/vehiculos`:** Lighthouse 13.5.0, igual que en la sección 1 (*Navigation*, *Mobile* y solo *Performance*), con la sesión iniciada y "Clear storage" desmarcado. Se anotó el **Largest Contentful Paint** del informe de cada medición, guardado en JSON: a las 23:29, 23:32 y 23:32.
3. **Búsqueda y filtros:** pestaña **Red**, filtro **Fetch/XHR**, sin limitar la red (*No throttling*) y con la vista de celular de DevTools (363 px de ancho). Se anotó la columna **Tiempo** de la solicitud `vehiculos?patente=…` que aparece al apretar "Buscar", con un filtro a la vez, entre las 23:58 del 05-12-2026 y las 00:42 del 06-12-2026.
4. **Borrado:** al terminar se borraron los 100 vehículos. La comprobación dio 0 a las 00:49 del 06-12-2026 ([captura](<../Evidencias de sistema/Aplicación/Capturas/SIM-17_CP-REN-03_borrado.png>)).

| Medición | 1 | 2 | 3 | Mediana | ¿Cumple? |
|---|---|---|---|---|---|
| Contenido principal de `/vehiculos` (LCP) | 2,31 s | 2,46 s | 1,34 s | 2,31 s | ✅ Sí |
| Buscar la patente "RZ00" ([captura](<../Evidencias de sistema/Aplicación/Capturas/SIM-17_CP-REN-03_busqueda_rz00.png>)) | 611 ms | 450 ms | 614 ms | 611 ms | ✅ Sí |
| Estado "En mantención" ([captura](<../Evidencias de sistema/Aplicación/Capturas/SIM-17_CP-REN-03_filtro_en_mantencion.png>)) | 388 ms | 362 ms | 340 ms | 362 ms | ✅ Sí |
| "Incluir inactivos" ([captura](<../Evidencias de sistema/Aplicación/Capturas/SIM-17_CP-REN-03_filtro_incluir_inactivos.png>)) | 388 ms | 431 ms | 418 ms | 418 ms | ✅ Sí |

**Observaciones:**

- **El contenido principal fue el texto bajo el título** ("Registra y controla los vehículos de tu empresa."), no la lista de vehículos. Lighthouse decide por su cuenta cuál es el contenido principal.
- **Mediciones anteriores del contenido principal:** antes de las tres de la tabla se hicieron 5, desde las 23:21, pero esos informes se cerraron sin guardarlos. En dos alcanzó a verse el LCP: 2,5 s en naranjo (o sea, algo más de 2,5 s, porque Lighthouse redondea) y 2,3 s. De las otras tres solo quedó el puntaje de rendimiento: 94, 90 y 96. Por eso se repitieron las tres mediciones, esta vez guardando cada informe. De esas tres no hay captura; los valores salen de los informes en JSON.
- **Búsquedas con más de un filtro:** algunas búsquedas se hicieron sin querer con dos o tres filtros a la vez. No cuentan para la tabla, pero se anotan todas:

  | Filtros | Tiempos |
  |---|---|
  | "RZ00" y "En mantención" | 333 y 505 ms |
  | "En mantención" e "Incluir inactivos" | 480 ms |
  | "RZ00" e "Incluir inactivos" | 1,29 s, 408 ms y 427 ms |
  | "RZ00", Estado "Inactivo" e "Incluir inactivos" | 979, 392, 308, 317 y 433 ms |

  La única sobre 1 s fue la primera de "RZ00" con "Incluir inactivos" (1,29 s). Al repetirla dos veces tardó 408 y 427 ms, y la mediana de las tres es 427 ms.
- **El script de borrar no funcionó en el SQL Editor:** `prueba-100-vehiculos-borrar.sql` se detuvo en el primer borrado con el error 42P01, porque la tabla temporal `vehiculos_prueba` ya no existía. Al parecer, el SQL Editor no mantuvo juntos el `begin` y el `commit`, y la tabla, que se borra al terminar la transacción, desapareció apenas se creó. Los vehículos se borraron con una consulta equivalente sin tabla temporal: las mismas condiciones (Empresa A, patente RZ con 4 números y la observación de la prueba) y el mismo orden (avisos, documentos, turnos y vehículos). Queda para que José revise el script (JOS-27).

---

## 7. Resultado

| Caso | Estado |
|---|---|
| CP-REN-01 | ✅ Aprobado: contenido principal en 1,4 s en el inicio de sesión, 2,0 s en el listado y 2,2 s en el formulario (medianas, sección 1) |
| CP-REN-02 | ✅ Aprobado: 1,16 s como máximo al registrar y 0,84 s al editar (sección 2) |
| CP-REN-03 | ✅ Aprobado con 100 vehículos: contenido principal de `/vehiculos` en 2,31 s, y buscar y filtrar en 611 ms como máximo (medianas, sección 6) |
| CP-USA-03 (Lighthouse y teclado en Inicio y Turnos) | ✅ Aprobado: teclado en Inicio y Turnos, y Lighthouse con 100 en las cinco páginas (sección 3) |
| CP-COM-04 | ✅ Aprobado: Edge, Safari, Safari para iPhone, Firefox y Chrome en un Android real (sección 4) |
| CP-COM-05 (Outlook) | ✅ Aprobado: completo y legible en Outlook, en el computador y en el celular (sección 5) |

Los estados de los seis casos ya están en SIM-04 (secciones 6 y 9).

---

## 8. Checklist de SIM-17

- [x] Pasos y tablas de cada caso (secciones 1 a 6).
- [x] Tiempo de guardar (CP-REN-02) y recorrido con el teclado de Inicio y Turnos (CP-USA-03), el 03-12-2026 (secciones 2 y 3).
- [x] Edge y Safari (CP-COM-04) y Outlook (CP-COM-05), revisados por José Vargas el 05-12-2026 (secciones 4 y 5).
- [x] CP-REN-03 con 100 vehículos, la noche del 05 al 06-12-2026, con sus capturas (sección 6).
- [x] Firefox (CP-COM-04), revisado por José Vargas el 06-12-2026, y Chrome para Android simulado en local, con sus capturas (sección 4).
- [x] Lighthouse de CP-REN-01 y de accesibilidad en las cinco páginas (CP-USA-03), medido por José Vargas el 06-12-2026, con sus capturas (secciones 1 y 3).
- [x] Chrome en un Android real (CP-COM-04), probado por José Vargas el 06-12-2026, con sus capturas (sección 4).
- [x] Vehículos SIMR-01 a SIMR-05 desactivados.
- [x] Vehículo FIRE-11, de la prueba de Firefox, desactivado.
- [x] Vehículo ANDR-22, de la prueba en Android, desactivado.
- [x] Los 100 vehículos de prueba de CP-REN-03 borrados (sección 6).
- [x] CP-REN-02 y el avance de CP-USA-03 al día en SIM-04.
- [x] CP-COM-05 y el avance de CP-COM-04 al día en SIM-04.
- [x] CP-REN-03 al día en SIM-04.
- [x] CP-REN-01 y CP-USA-03 al día en SIM-04.
- [x] CP-COM-04 al día en SIM-04.
- [ ] Revisión de José y Joaquín en el PR.
