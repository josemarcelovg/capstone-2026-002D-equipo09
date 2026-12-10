# SIM-18 · Pruebas de las mejoras de la prueba con usuarios

| | |
|---|---|
| **Tarea** | [SIM-18] Ejecutar en la versión publicada los casos pendientes de SIM-04: carga masiva y reporte para clientes, mantenciones y arreglos de la tercera ronda |
| **Responsable** | Simón Jofré (Scrum Master) |
| **Revisión** | José Vargas y Joaquín Orellana |
| **Estado** | Ejecutado: 8 de 8 casos aprobados. Se registró un error menor (ERR-07) y 6 observaciones menores |
| **Fecha** | 09-12-2026 |

Este documento registra la ejecución de los 8 casos que seguían pendientes en el [plan de pruebas](SIM-04_Plan_de_Pruebas.md) (sección 6): CP-FUN-43 a CP-FUN-48, CP-SEG-17 y CP-SEG-18. Prueban lo construido después de la prueba con usuarios ([SIM-16](SIM-16_Prueba_con_Usuarios.md)): la carga desde Excel y el reporte para clientes ([JOA-57](JOA-57_Carga_Masiva_y_Reporte_para_Clientes.md)), el historial de mantenciones ([JOA-58](JOA-58_Historial_de_Mantenciones.md)) y los arreglos de la tercera ronda ([JOA-59](JOA-59_Arreglos_Tercera_Ronda.md)). Cada caso tiene sus pasos, el resultado esperado y el resultado obtenido, con el formato de [SIM-03](SIM-03_Pruebas_Primera_Entrega.md).

---

## 1. Resumen

| Caso | Qué prueba | Resultado |
|---|---|---|
| CP-FUN-43 | Carga de vehículos desde Excel | ✅ Aprobado |
| CP-FUN-44 | Reporte para clientes | ✅ Aprobado |
| CP-FUN-45 | Registrar y anular mantenciones | ✅ Aprobado |
| CP-FUN-46 | Próxima mantención y aviso en Inicio | ✅ Aprobado |
| CP-FUN-47 | Carga de conductores desde Excel | ✅ Aprobado |
| CP-FUN-48 | Arreglos de la tercera ronda | ✅ Aprobado |
| CP-SEG-17 | Separación entre empresas en el reporte y la carga | ✅ Aprobado |
| CP-SEG-18 | Separación entre empresas en mantenciones | ✅ Aprobado |

**Error encontrado:** ERR-07, menor. En las dos páginas de carga desde Excel, al aparecer la tabla de revisión, la página queda más ancha que la pantalla de un celular (sección 4). No cambia el resultado de los casos, pero no cumple RNF-COM-01, y quedó registrado en SIM-04.

---

## 2. Entorno y datos

| | |
|---|---|
| **Versión probada** | Versión publicada en `https://micrologist-equipo09.vercel.app`, con la rama `main` en el commit `985e7c2` (PR #161) |
| **Fecha** | 09-12-2026 |
| **Navegador** | Chromium en el computador, con una ventana de 452 px de ancho (tamaño de celular). ERR-07 se midió además a 360 px. |
| **Cuentas** | `admin.empresa.a@micrologist.cl` (Empresa A, "Transportes Cordillera (ficticia)") y `admin.empresa.b@micrologist.cl` (Empresa B, "Buses del Litoral (ficticia)"). Las contraseñas no se registran en este documento. |

**Cómo se comprobó cada resultado:** en el navegador se leyó lo que muestra cada pantalla: mensajes, tablas, campos y el código de respuesta de las páginas "No encontrado". No se consultó la base de producción.

**Tres pasos se hicieron con la consola del navegador (F12 > Consola)**, porque en el navegador usado no se podían hacer a mano:

- **Confirmaciones de "Desactivar"** (CP-FUN-45, CP-FUN-47 y la limpieza): el navegador cancelaba solo las ventanas de confirmación. Antes de apretar "Desactivar vehículo" o "Desactivar conductor" se escribió `window.confirm = () => true`, que responde "Aceptar". Se guardó el texto de cada confirmación, y es el esperado (por ejemplo, "¿Desactivar el vehículo SIMA-04? Dejará de aparecer en el listado").
- **Elegir un archivo CSV** (CP-FUN-43, paso 3): el navegador no abría el selector de archivos. El archivo se puso en el campo de "O elegir un archivo CSV" con un script, con los mismos 143 bytes del archivo original (se comparó su huella SHA-256), y la aplicación lo leyó igual que si se hubiera elegido a mano.
- **Imprimir** (CP-FUN-44, paso 5): el navegador no imprime. Se aplicaron en pantalla las reglas de impresión de la página (`@media print`) y se tomó la captura. No se guardó el PDF.

**Datos creados por estas pruebas** (al terminar quedaron desactivados, sección 6):

| Empresa | Datos | Para qué |
|---|---|---|
| A | Vehículos SIMA-01 a SIMA-04 | Carga desde Excel (CP-FUN-43), reporte (CP-FUN-44) y mantenciones (CP-FUN-45 y 46) |
| A | Vehículos SIMA-07 y SIMA-08 | Carga con una fila con error (CP-FUN-48) |
| A | 8 documentos con la descripción "Prueba SIM-18" | Reporte para clientes (CP-FUN-44) |
| A | 6 mantenciones: 3 de SIMA-01 (una anulada), 2 de SIMA-02 y 1 de SIMA-03 | CP-FUN-45 y CP-FUN-46 |
| A | Conductores "Ana Soto (prueba)" (44.444.444-4) y "Luis Díaz (prueba)" (55.555.555-5) | Carga de conductores (CP-FUN-47) |
| B | Vehículo SIMA-01 | Misma patente en las dos empresas (CP-SEG-17) |

No se registraron SIMA-05 (el CSV solo se revisó), SIMA-06 ni SIMA-09 (filas con error), ni el documento de "+ SOAP" ni el turno de CP-FUN-48.

---

## 3. Casos de prueba

Las capturas están en [`Evidencias de sistema/Aplicación/Capturas`](<../Evidencias de sistema/Aplicación/Capturas>), con el nombre `SIM-18_<caso>_<qué>.png`.

### 3.1 CP-FUN-43 · Carga de vehículos desde Excel (Empresa A)

| Caso | Pasos | Esperado | Obtenido | Estado |
|---|---|---|---|---|
| **CP-FUN-43 · 1** Plantilla | Vehículos › Cargar desde Excel › Descargar plantilla para Excel. | Descarga la plantilla con los títulos. | Descarga `plantilla-vehiculos.csv` con 9 títulos: Patente, Tipo, Marca, Modelo, Año, Capacidad de pasajeros, Número interno, Color y Observaciones. | ✅ |
| **CP-FUN-43 · 2** Cuatro filas correctas | Pegar con sus títulos 4 filas: SIMA01 Bus Mercedes-Benz O500, SIMA02 Minibús Mercedes-Benz Sprinter 515, SIMA03 Bus Yutong ZK6729 y SIMA04 Minibús Hyundai County, todas del 2020 y con 20 pasajeros. Apretar "Registrar 4 vehículos". | El listado dice "Se registraron 4 vehículos.". | La revisión dice "4 vehículos listos" y las 4 filas "Bien". Al registrar, el listado dice "Se registraron 4 vehículos." ([captura](<../Evidencias de sistema/Aplicación/Capturas/SIM-18_CP-FUN-43_registrados.png>)). | ✅ |
| **CP-FUN-43 · 3** CSV con punto y coma y tildes | Elegir con "O elegir un archivo CSV" el archivo `SIM-18_vehiculo_SIMA05.csv`: separado por punto y coma, con la codificación que usa Excel en Windows (Windows-1252) y 1 fila: SIMA05, tipo "Minibús". | Se lee bien, con la tilde, y queda "1 vehículo listo". No se registra. | El cuadro muestra el archivo con las tildes bien ("Año", "Número", "Minibús") y la revisión dice "1 vehículo listo para registrar.": SIMA-05, "Minibús Mercedes-Benz Sprinter 515 · 2020 · 20 pas.", "Bien". No se registró ([captura](<../Evidencias de sistema/Aplicación/Capturas/SIM-18_CP-FUN-43_csv.png>)). | ✅ |
| **CP-FUN-43 · 4** Filas con error | Pegar 3 filas: SIMA06 con tipo "Avión", SIMA06 otra vez (Bus) y SIMA01, que ya existe. | Cada fila muestra su error y su número de fila. El botón dice "Corrige N filas para registrar todo" y queda desactivado. | "3 de 3 filas tienen errores". Fila 2: "Tipo «Avión» no reconocido. Usa: Bus, Minibús, Van, Furgón, Automóvil, Otro.". Fila 3: "La patente SIMA-06 ya está en la fila 2.". Fila 4: "Ya tienes registrado el vehículo SIMA-01.". El botón dice "Corrige 3 filas para registrar todo" y está desactivado ([captura](<../Evidencias de sistema/Aplicación/Capturas/SIM-18_CP-FUN-43_errores.png>), [captura 2](<../Evidencias de sistema/Aplicación/Capturas/SIM-18_CP-FUN-43_errores_2.png>)). | ✅ |
| **CP-FUN-43 · 5** Sin títulos | Pegar solo una fila de datos (SIMA07 Bus Mercedes-Benz O500 2020 20), sin los títulos. | Dice qué títulos faltan. | "La primera fila debe tener los títulos de las columnas. Falta: Patente, Tipo, Marca, Modelo, Año, Capacidad de pasajeros. Usa la plantilla." ([captura](<../Evidencias de sistema/Aplicación/Capturas/SIM-18_CP-FUN-43_sin_titulos.png>)). | ✅ |

### 3.2 CP-FUN-44 · Reporte para clientes (Empresa A)

| Caso | Pasos | Esperado | Obtenido | Estado |
|---|---|---|---|---|
| **CP-FUN-44 · 1** Preparar 3 vehículos | Registrar documentos con la descripción "Prueba SIM-18": a SIMA-02, revisión técnica, SOAP y permiso de circulación al 31-12-2027; a SIMA-03, lo mismo pero con la revisión técnica al 30-11-2026 (vencida); a SIMA-01, revisión técnica y permiso al 31-12-2027, sin SOAP. | Se guardan. | 8 veces "Documento registrado correctamente.". La ficha de cada vehículo tiene el enlace "Reporte para clientes". | ✅ |
| **CP-FUN-44 · 2** Todo vigente | Abrir el reporte de SIMA-02. | Dice "Documentación al día". | En verde: "Documentación al día: ningún documento vencido ni faltante.", con los 3 documentos "Vigente" ([captura](<../Evidencias de sistema/Aplicación/Capturas/SIM-18_CP-FUN-44_al_dia.png>)). | ✅ |
| **CP-FUN-44 · 3** Un documento vencido | Abrir el reporte de SIMA-03. | Dice en rojo cuántos están vencidos. | En rojo: "Documentación con problemas: 1 vencido.". La revisión técnica dice "Vencido · Venció hace 9 días" ([captura](<../Evidencias de sistema/Aplicación/Capturas/SIM-18_CP-FUN-44_vencido.png>)). | ✅ |
| **CP-FUN-44 · 4** Sin SOAP | Abrir el reporte de SIMA-01. | Dice en rojo cuántos faltan. | En rojo: "Documentación con problemas: 1 sin registrar.". El SOAP dice "— No registrado" ([captura](<../Evidencias de sistema/Aplicación/Capturas/SIM-18_CP-FUN-44_sin_soap.png>)). | ✅ |
| **CP-FUN-44 · 5** Imprimir | Ver el reporte de SIMA-02 con las reglas de impresión de la página (sección 2). | Al imprimir no salen el menú ni los botones. | Con las reglas de impresión solo se ve el reporte: la empresa, el título, el estado, el vehículo, los documentos y el conductor. No salen el encabezado con el menú, "← Volver al vehículo", "Imprimir" ni la ayuda para guardarlo como PDF ([captura](<../Evidencias de sistema/Aplicación/Capturas/SIM-18_CP-FUN-44_impresion.png>)). El pie dice "Generado con MicroLogist el 09-12-2026 con los datos que registró la empresa…". No se guardó el PDF. | ✅ |

### 3.3 CP-FUN-45 · Registrar y anular mantenciones (Empresa A, SIMA-01)

| Caso | Pasos | Esperado | Obtenido | Estado |
|---|---|---|---|---|
| **CP-FUN-45 · 1** Solo lo obligatorio | En la ficha › Registrar mantención: fecha de hoy, Preventiva y "Cambio de aceite". | "Mantención registrada." y aparece en el historial. | "Mantención registrada." y aparece en el historial de la ficha. | ✅ |
| **CP-FUN-45 · 2** Con todos los datos | Otra con 09-12-2026, Correctiva, "Cambio de frenos delanteros", kilómetros `125.000`, costo `$180.000`, taller "Taller de prueba SIM-18" y próxima fecha 09-06-2027. | Se guarda y la ficha muestra lo gastado ($180.000). | "Mantención registrada.". La ficha dice "Próxima mantención: el 09-06-2027 (último registro: 125.000 km)." y "Gastado en mantenciones: $180.000" ([captura](<../Evidencias de sistema/Aplicación/Capturas/SIM-18_CP-FUN-45_ficha.png>)). | ✅ |
| **CP-FUN-45 · 3** Datos inválidos | Intentar guardar con fecha 10-12-2026 (mañana), sin tipo, con la descripción "ab", 125.000 km, próxima fecha 01-12-2026 y próximos km 120.000. Después corregir la fecha, el tipo y la descripción, y dejar igual la próxima fecha y los próximos km. | Cada error aparece en su campo y no se guarda nada. | Primer intento, cada uno en su campo: "La fecha no puede ser posterior a hoy.", "Elige si fue preventiva o correctiva." y "Describe qué se hizo (entre 3 y 300 caracteres)." ([captura](<../Evidencias de sistema/Aplicación/Capturas/SIM-18_CP-FUN-45_errores.png>)). Segundo intento: "La próxima mantención debe ser posterior a esta." y "Los kilómetros de la próxima mantención deben ser mayores que los de esta." ([captura](<../Evidencias de sistema/Aplicación/Capturas/SIM-18_CP-FUN-45_errores_2.png>)). La ficha sigue con 2 mantenciones: no se guardó nada. Los errores salen en dos tandas (observación 1). | ✅ |
| **CP-FUN-45 · 4** Anular | Apretar "Anular" en la correctiva: primero "Volver" y después "Anular mantención". | Con cancelar no pasa nada. Con aceptar queda tachada y deja de sumar en lo gastado. | El diálogo dice "¿Anular la mantención del 09-12-2026? No se borra, pero deja de contar para la próxima y para lo gastado." Sus botones son "Volver" y "Anular mantención" (el plan dice Cancelar y Aceptar). Con "Volver" no cambia nada ([captura](<../Evidencias de sistema/Aplicación/Capturas/SIM-18_CP-FUN-45_anular.png>)). Con "Anular mantención": "Mantención anulada."; queda tachada, con "(anulada)" y sin el botón "Anular"; desaparecen "Gastado en mantenciones" y la próxima mantención ([captura](<../Evidencias de sistema/Aplicación/Capturas/SIM-18_CP-FUN-45_anulada.png>)). | ✅ |
| **CP-FUN-45 · 5** Vehículo inactivo | Desactivar SIMA-04 y abrir su ficha. | No ofrece "Registrar mantención". | "Vehículo desactivado. Puedes verlo marcando «Incluir inactivos».". La ficha dice "Inactivo"; la sección Mantenciones no tiene el botón "Registrar mantención", y abajo está "Reactivar vehículo" ([captura](<../Evidencias de sistema/Aplicación/Capturas/SIM-18_CP-FUN-45_inactivo.png>)). | ✅ |

### 3.4 CP-FUN-46 · Próxima mantención y aviso en Inicio (Empresa A)

| Caso | Pasos | Esperado | Obtenido | Estado |
|---|---|---|---|---|
| **CP-FUN-46 · 1** Próxima en 10 días | A SIMA-02: 09-12-2026, Preventiva, "Cambio de aceite", próxima fecha 19-12-2026. | La ficha dice "Mantención próxima" e Inicio la muestra como "Pronto". | Ficha: "Mantención próxima: el 19-12-2026.". Inicio: "SIMA-02 · Toca el 19-12-2026 · Pronto". | ✅ |
| **CP-FUN-46 · 2** Vencida ayer | A SIMA-03: 09-11-2026, Preventiva, "Revisión de frenos", próxima fecha 08-12-2026. | Inicio la muestra como "Atrasada". | Ficha: "Mantención atrasada: el 08-12-2026.". Inicio, en primer lugar: "SIMA-03 · Toca el 08-12-2026 · Atrasada" ([captura](<../Evidencias de sistema/Aplicación/Capturas/SIM-18_CP-FUN-46_inicio.png>)). | ✅ |
| **CP-FUN-46 · 3** Por kilómetros | A SIMA-01: 09-12-2026, Preventiva, "Cambio de filtros", 125.000 km y próximos km 125.500. | Aparece como "Pronto", porque faltan 500 km. | Ficha: "Mantención próxima: a los 125.500 km (último registro: 125.000 km).". Inicio: "SIMA-01 · Toca a los 125.500 km · Pronto" ([captura](<../Evidencias de sistema/Aplicación/Capturas/SIM-18_CP-FUN-46_inicio_km.png>)). | ✅ |
| **CP-FUN-46 · 4** Nueva mantención e inactivos | A SIMA-02: 09-12-2026, "Mantención de 6 meses", próxima fecha 09-06-2027. Mirar Inicio. Al terminar, con SIMA-01 y SIMA-03 desactivados (sección 6), mirar Inicio otra vez. | SIMA-02 sale de Inicio. Los inactivos no aparecen. | Ficha de SIMA-02: "Próxima mantención: el 09-06-2027.". Inicio queda con SIMA-03 "Atrasada" y SIMA-01 "Pronto", sin SIMA-02. SIMA-04, inactivo, no aparece nunca (no tiene mantenciones). Con SIMA-01 y SIMA-03 desactivados, Inicio ya no muestra "Mantenciones por hacer" ([captura](<../Evidencias de sistema/Aplicación/Capturas/SIM-18_CP-FUN-46_inicio_inactivos.png>)). | ✅ |

### 3.5 CP-FUN-47 · Carga de conductores desde Excel (Empresa A)

En la Empresa A ya existían los RUT 11.111.111-1 y 22.222.222-2 que propone la guía de la prueba, así que las 2 filas correctas usaron 44.444.444-4 y 55.555.555-5. El teléfono es obligatorio, así que todas las filas lo tienen, menos la del teléfono corto.

| Caso | Pasos | Esperado | Obtenido | Estado |
|---|---|---|---|---|
| **CP-FUN-47 · 1** Plantilla | Conductores › Cargar desde Excel › descargar la plantilla. | Descarga la plantilla con los títulos. | Descarga `plantilla-conductores.csv` con los títulos Nombre, RUT, Teléfono y Correo. | ✅ |
| **CP-FUN-47 · 2** Filas con error | Pegar 7 filas: "Ana Soto (prueba)" 44.444.444-4 y "Luis Díaz (prueba)" 55.555.555-5 (correctas); "Pedro" sin apellido; RUT 12.345.678-4; teléfono "123"; 44.444.444-4 repetido; y 11.111.111-1, que ya existe en la Empresa A. | Cada fila con su error y su número de fila. El botón principal dice "Corrige 5 filas para registrar todo". | "5 de 7 filas tienen errores…". Fila 4: "Ingresa nombre y apellido del conductor.". Fila 5: "El RUT no es válido. Revisa el dígito verificador.". Fila 6: "El teléfono debe tener 9 dígitos, por ejemplo 9 1234 5678.". Fila 7: "El RUT 44.444.444-4 ya está en la fila 2.". Fila 8: "Ya tienes registrado al conductor con RUT 11.111.111-1.". Botones: "Corrige 5 filas para registrar todo" (desactivado) y "Registrar solo las 2 filas correctas" ([captura](<../Evidencias de sistema/Aplicación/Capturas/SIM-18_CP-FUN-47_errores.png>), [captura 2](<../Evidencias de sistema/Aplicación/Capturas/SIM-18_CP-FUN-47_errores_2.png>), [captura 3](<../Evidencias de sistema/Aplicación/Capturas/SIM-18_CP-FUN-47_errores_3.png>)). | ✅ |
| **CP-FUN-47 · 3** Registrar solo las correctas | Apretar "Registrar solo las 2 filas correctas". | El listado dice "Se registraron 2 conductores. 5 filas con error quedaron fuera…". | "Se registraron 2 conductores. 5 filas con error quedaron fuera: corrígelas y cárgalas solas." ([captura](<../Evidencias de sistema/Aplicación/Capturas/SIM-18_CP-FUN-47_registrados.png>)). | ✅ |
| **CP-FUN-47 · 4** Conductor desactivado | a) Cargar una fila con el RUT 33.333.333-3, de un conductor que ya estaba desactivado. b) Desactivar a "Luis Díaz (prueba)" y cargar una fila con su RUT. | Dice que el conductor está desactivado y que se reactiva desde su ficha. | a) "El conductor con RUT 33.333.333-3 ya existe, pero está desactivado. Reactívalo desde su ficha." ([captura](<../Evidencias de sistema/Aplicación/Capturas/SIM-18_CP-FUN-47_desactivado.png>)). b) "Conductor desactivado. Puedes verlo marcando «Incluir inactivos»." y después "El conductor con RUT 55.555.555-5 ya existe, pero está desactivado. Reactívalo desde su ficha." ([captura](<../Evidencias de sistema/Aplicación/Capturas/SIM-18_CP-FUN-47_luis_desactivado.png>)). | ✅ |

### 3.6 CP-FUN-48 · Arreglos de la tercera ronda (Empresa A)

| Caso | Pasos | Esperado | Obtenido | Estado |
|---|---|---|---|---|
| **CP-FUN-48 · 1** Correo de soporte | Cerrar sesión. | El login muestra contacto@micrologist.cl como enlace. | "¿Olvidaste tu contraseña? Escríbenos a contacto@micrologist.cl y te ayudamos a restablecerla." y "¿Necesitas una cuenta? Escríbenos a contacto@micrologist.cl…". Los dos son enlaces de correo, subrayados ([captura](<../Evidencias de sistema/Aplicación/Capturas/SIM-18_CP-FUN-48_login.png>)). | ✅ |
| **CP-FUN-48 · 2** Documentos que faltan | Entrar. SIMA-01 no tiene SOAP y "Ana Soto (prueba)" no tiene licencia. Apretar "Ver cuáles faltan". | Inicio y Documentos muestran el aviso ámbar "… sin documentos obligatorios registrados", y la lista los muestra. | Aviso ámbar "11 vehículos y 4 conductores sin documentos obligatorios registrados. Ver cuáles faltan →" ([captura](<../Evidencias de sistema/Aplicación/Capturas/SIM-18_CP-FUN-48_faltantes.png>)). En la lista, SIMA-01 tiene "+ SOAP" ([captura](<../Evidencias de sistema/Aplicación/Capturas/SIM-18_CP-FUN-48_faltantes_sima01.png>)) y "Ana Soto (prueba)", "+ Licencia de conducir" ([captura](<../Evidencias de sistema/Aplicación/Capturas/SIM-18_CP-FUN-48_faltantes_conductores.png>)). Al terminar, con SIMA-01, 04, 07 y 08 y los dos conductores de prueba desactivados, el aviso dice "9 vehículos y 2 conductores…": los inactivos no cuentan ([captura](<../Evidencias de sistema/Aplicación/Capturas/SIM-18_CP-FUN-46_inicio_inactivos.png>)). | ✅ |
| **CP-FUN-48 · 3** "+ SOAP" | Apretar "+ SOAP" en SIMA-01. | Abre el formulario con SIMA-01 y SOAP ya elegidos. | Abre `/documentos/nuevo?vehiculo=…&tipo=soap` con "Del vehículo SIMA-01", el tipo SOAP y el vehículo SIMA-01 ya elegidos. No se guardó ([captura](<../Evidencias de sistema/Aplicación/Capturas/SIM-18_CP-FUN-48_mas_soap.png>)). | ✅ |
| **CP-FUN-48 · 4** Aviso del turno | Turnos: para el 10-12-2026 (mañana), Mañana, elegir SIMA-03, que tiene la revisión técnica vencida el 30-11-2026. | El aviso dice "… tendrá documentos vencidos el día del turno (fecha). Puedes asignarlo, pero revisa…". | La opción dice "SIMA-03 · Documentos vencidos" y el aviso: "Este vehículo tendrá documentos vencidos el día del turno (10-12-2026). Puedes asignarlo, pero revisa sus documentos antes de que salga." No se asignó ([captura](<../Evidencias de sistema/Aplicación/Capturas/SIM-18_CP-FUN-48_turno.png>)). Si se elige el vehículo antes que la jornada, el aviso muestra la fecha anterior hasta elegirla (observación 4). | ✅ |
| **CP-FUN-48 · 5** Ayuda del estado | En "Registrar vehículo", cambiar el estado. El plan dice elegir "Inactivo". | La ayuda cambia con el estado elegido. | El campo Estado solo ofrece "Activo" y "En mantención": un vehículo queda inactivo con el botón "Desactivar vehículo", y en la ficha de uno inactivo el campo no se muestra. Por eso la ayuda "Inactivo: …" no se puede ver (sección 4). Al elegir "En mantención", la ayuda cambia a "En mantención: En el taller o en panne: no se puede asignar a turnos hasta que vuelva a estar activo." ([captura](<../Evidencias de sistema/Aplicación/Capturas/SIM-18_CP-FUN-48_estado.png>)). | ✅ |
| **CP-FUN-48 · 6** Carga con 1 fila con error | Cargar SIMA07 Bus Mercedes-Benz O500 2020 20, SIMA08 Van Hyundai H1 2021 12 y SIMA09 con tipo "Barco". Apretar "Registrar solo las 2 filas correctas". | "Se registraron 2 vehículos. 1 fila con error quedó fuera…". | "1 de 3 filas tienen errores". Fila 4: "Tipo «Barco» no reconocido…". Al registrar: "Se registraron 2 vehículos. 1 fila con error quedó fuera: corrígelas y cárgalas solas." ([captura](<../Evidencias de sistema/Aplicación/Capturas/SIM-18_CP-FUN-48_carga.png>)). | ✅ |

### 3.7 CP-SEG-17 · Separación entre empresas en el reporte y la carga (Empresas A y B)

| Caso | Pasos | Esperado | Obtenido | Estado |
|---|---|---|---|---|
| **CP-SEG-17 · 1 y 2** Reporte de otra empresa | Con la Empresa A, copiar la dirección del reporte de SIMA-01. Cerrar sesión, entrar con la Empresa B y abrir esa dirección. | "No encontrado". | Responde 404 con "No encontrado. No encontramos lo que buscas.", sin datos del vehículo ([captura](<../Evidencias de sistema/Aplicación/Capturas/SIM-18_CP-SEG-17_reporte_B.png>)). | ✅ |
| **CP-SEG-17 · 3** Misma patente en la Empresa B | Con la Empresa B, cargar una planilla con SIMA01 (Bus Mercedes-Benz O500 2020 20). | No dice que esté repetida y se registra en la Empresa B. | "1 vehículo listo para registrar.", fila 2 "SIMA-01" "Bien", sin aviso de repetida ([captura](<../Evidencias de sistema/Aplicación/Capturas/SIM-18_CP-SEG-17_carga_B.png>)). Al registrar: "Se registró 1 vehículo.". El listado de la B muestra AB-1234, BBCD-12, KLPR-56 y SIMA-01 ([captura](<../Evidencias de sistema/Aplicación/Capturas/SIM-18_CP-SEG-17_registrado_B.png>)). | ✅ |
| **CP-SEG-17 · 4** La Empresa A no cambia | Volver a la Empresa A y ver el listado con "Incluir inactivos". | Su SIMA-01 sigue igual y no aparece un vehículo nuevo. | Hay un solo SIMA-01, el mismo de antes (Mercedes-Benz O500 · 2020, Bus, Activo), y ningún vehículo nuevo ([captura](<../Evidencias de sistema/Aplicación/Capturas/SIM-18_CP-SEG-17_A.png>)). | ✅ |

### 3.8 CP-SEG-18 · Separación entre empresas en mantenciones (Empresas A y B)

| Caso | Pasos | Esperado | Obtenido | Estado |
|---|---|---|---|---|
| **CP-SEG-18 · 1 y 2** Registrar en un vehículo de otra empresa | Con la Empresa B, abrir `/vehiculos/<id de SIMA-01 de la Empresa A>/mantenciones/nueva`. | "No encontrado" y no deja registrar nada. | Responde 404 con "No encontrado", sin el formulario ([captura](<../Evidencias de sistema/Aplicación/Capturas/SIM-18_CP-SEG-18_B.png>)). | ✅ |
| **CP-SEG-18 · 3** Inicio de la Empresa B | Mirar el Inicio de la Empresa B. | No aparece ninguna mantención de la Empresa A (SIMA-02 ni SIMA-03). | No tiene la sección "Mantenciones por hacer" y no aparecen SIMA-02 ni SIMA-03 ([captura](<../Evidencias de sistema/Aplicación/Capturas/SIM-18_CP-SEG-18_inicio_B.png>)). | ✅ |
| **CP-SEG-18 · 4** Acción directa | Llamar a "registrar" y "anular" con ids de la Empresa A. | No se guarda ni se anula nada. | Acción directa: cubierta por la prueba de integración `tests/integracion/mantenciones.integration.test.ts`. | ✅ |

---

## 4. Errores y observaciones

**Error encontrado:** ERR-07, registrado en [SIM-04](SIM-04_Plan_de_Pruebas.md), sección 9.

| ID | Caso | Descripción | Cómo reproducirlo | Severidad | Estado |
|---|---|---|---|---|---|
| ERR-07 | CP-FUN-43 y CP-FUN-47 | En "Cargar desde Excel", de vehículos y de conductores, la página mide 360 px hasta apretar "Revisar planilla". Cuando aparece la tabla de revisión, la página queda más ancha que la pantalla y hay que moverla hacia el lado. A 360 px de ancho, en vehículos mide 387 px con una fila correcta y 411 px con una fila con error; en conductores, 422 px y 462 px. A 452 px también pasa en conductores (462 px). La tabla tiene su propio desplazamiento, pero igual empuja la página. No cumple RNF-COM-01 ("sin desplazamiento horizontal"). | Con un ancho de 360 px (F12 > modo celular), abrir Conductores › Cargar desde Excel, pegar una planilla con una fila y apretar "Revisar planilla" ([captura](<../Evidencias de sistema/Aplicación/Capturas/SIM-18_CP-FUN-47_ancho_360.png>)). | Menor: es de presentación; se puede revisar y registrar moviendo la página | Abierto |

**Observaciones menores** (presentación y texto; no cambian el resultado de los casos):

| # | Observación | Cómo verla | Propuesta | Estado |
|---|---|---|---|---|
| 1 | En "Registrar mantención", los errores salen en dos tandas: primero los de fecha, tipo y descripción, y solo cuando esos están bien, los de próxima fecha y próximos km. | CP-FUN-45 · 3. | Mostrar todos los errores en el primer intento. Prioridad baja. | Abierta |
| 2 | Si un vehículo tiene dos mantenciones con la misma fecha y las dos tienen próxima, Inicio y la ficha podrían tomar una distinta como la última. La ficha las ordena por fecha y hora de registro (`mantencionesDelVehiculo`), pero la consulta de Inicio (`mantencionesPendientes`) no las ordena, y `proximaMantencion` solo compara la fecha. En la prueba no pasó. Se vio en el código. | `src/lib/mantenciones-datos.ts` y `src/lib/mantenciones.ts`. | Ordenar la consulta de Inicio igual que la de la ficha. Prioridad baja. | Abierta |
| 3 | Con una fila, los textos siguen en plural: "1 de 1 filas tienen errores. Corrígelas…" y "1 fila con error quedó fuera: corrígelas y cárgalas solas.". | CP-FUN-47 · 4 y CP-FUN-48 · 6. | Usar singular cuando es una fila. Prioridad baja. | Abierta |
| 4 | En el formulario de turno, si se elige el vehículo antes que la jornada después de cambiar la fecha, el aviso de documentos vencidos muestra la fecha anterior (09-12-2026 en vez de 10-12-2026) hasta elegir la jornada. | CP-FUN-48 · 4: cambiar la fecha, elegir SIMA-03 y después la jornada. | Que el aviso use la fecha escrita en el formulario. Prioridad baja. | Abierta |
| 5 | En la ficha de un vehículo inactivo, la sección Mantenciones dice "Anota cada una para tener el historial…", pero no hay botón para anotarlas. | CP-FUN-45 · 5: ficha de SIMA-04. | Decir que se reactive el vehículo para registrar mantenciones, como hace Documentos ("No puedes agregar documentos a un vehículo inactivo. Reactívalo primero."). Prioridad baja. | Abierta |
| 6 | Las páginas "No encontrado" del reporte y de "Registrar mantención" empiezan con el título "No encontrado · MicroLogist", pero al terminar de cargar la pestaña cambia a "Reporte de documentos · MicroLogist" y "Registrar mantención · MicroLogist". La ficha del vehículo sí mantiene "No encontrado" (observación 1 de SIM-03). | Abrir `/vehiculos/<id que no existe>/reporte` y mirar el título de la pestaña. | Calcular el título según si encuentra el vehículo, como la ficha. Prioridad baja. | Abierta |

**Diferencias entre el plan y la aplicación** (el plan describe algo que la aplicación hace de otra forma; no son errores):

- **CP-FUN-48 · 5 y JOA-59, criterio 5:** piden elegir "Inactivo" en el formulario del vehículo, pero esa opción no existe. Desde la primera entrega, un vehículo queda inactivo con "Desactivar vehículo" (JOA-01 y SIM-03, caso 7.10). La ayuda sí cambia con el estado elegido ("Activo" y "En mantención"), que es el problema que arregló JOA-59. Hay que corregir el texto del criterio 5 en JOA-59 (Joaquín).
- **CP-FUN-45 · 4:** el plan dice "Cancelar" y "Aceptar"; el diálogo dice "Volver" y "Anular mantención".
- **CP-FUN-47:** los RUT de la guía ya existían en la Empresa A, y el teléfono es obligatorio (sección 3.5).

---

## 5. Evidencias

39 capturas en [`Evidencias de sistema/Aplicación/Capturas`](<../Evidencias de sistema/Aplicación/Capturas>), con el prefijo `SIM-18_`:

| Caso | Capturas |
|---|---|
| CP-FUN-43 | `registrados`, `csv`, `errores`, `errores_2`, `sin_titulos` |
| CP-FUN-44 | `al_dia`, `vencido`, `sin_soap`, `impresion` |
| CP-FUN-45 | `ficha`, `errores`, `errores_2`, `anular`, `anulada`, `inactivo` |
| CP-FUN-46 | `inicio`, `inicio_km`, `inicio_inactivos` |
| CP-FUN-47 | `errores`, `errores_2`, `errores_3`, `registrados`, `desactivado`, `luis_desactivado`, `ancho_360` |
| CP-FUN-48 | `login`, `faltantes`, `faltantes_sima01`, `faltantes_conductores`, `mas_soap`, `turno`, `estado`, `carga` |
| CP-SEG-17 | `reporte_B`, `carga_B`, `registrado_B`, `A` |
| CP-SEG-18 | `B`, `inicio_B` |

En las capturas de conductores no sale el conductor de la Empresa A que podría tener datos de una persona real. Ninguna captura muestra contraseñas.

---

## 6. Limpieza

Al terminar se desactivaron todos los datos de prueba, con los botones de la aplicación:

- **Empresa A:** los vehículos SIMA-01, SIMA-02, SIMA-03, SIMA-04, SIMA-07 y SIMA-08, y los conductores "Ana Soto (prueba)" y "Luis Díaz (prueba)". El listado con "Incluir inactivos" los muestra a todos como "Inactivo".
- **Empresa B:** el vehículo SIMA-01.

Los documentos y las mantenciones quedan en los vehículos desactivados, porque la aplicación no los borra.

---

## 7. Checklist de SIM-18

- [x] CP-FUN-43 a CP-FUN-48, CP-SEG-17 y CP-SEG-18 ejecutados en la versión publicada con las Empresas A y B (sección 3).
- [x] Cada caso con pasos, resultado esperado, resultado obtenido y estado (DoD, sección 3.3).
- [x] ERR-07 registrado en SIM-04 con los pasos para reproducirlo; observaciones y diferencias con el plan anotadas (sección 4).
- [x] Capturas sin contraseñas ni datos de personas reales (sección 5).
- [x] Vehículos SIMA y conductores "(prueba)" desactivados en las dos empresas (sección 6).
- [x] Estados de los 8 casos y conteo de la sección 9 al día en SIM-04.
- [ ] Revisión de José y Joaquín en el PR.
