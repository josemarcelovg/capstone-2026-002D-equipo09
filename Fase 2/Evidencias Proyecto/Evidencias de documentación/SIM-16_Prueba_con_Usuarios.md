# SIM-16 · Prueba con usuarios

| | |
|---|---|
| **Tarea** | [SIM-16] Prueba con usuarios (CP-USA-01 y CP-USA-02) |
| **Responsable** | Simón Jofré (Scrum Master), con Joaquín Orellana |
| **Revisión** | José Vargas y Joaquín Orellana |
| **Estado** | Cuatro rondas hechas: recorrido libre y opinión (06-12-2026), tarea cronometrada de CP-USA-01 con la pregunta de CP-USA-02 (segunda ronda), opinión después de JOA-57 (tercera ronda) y pregunta de CP-USA-02 con todas las mejoras publicadas (cuarta ronda, 09-12-2026). CP-USA-01 y CP-USA-02 aprobados, con observaciones |
| **Fecha** | 03-12-2026 · actualizado el 06-12-2026 (primera ronda), el 07-12-2026 (segunda ronda) y el 09-12-2026 (tercera y cuarta ronda) |

Este documento registra la prueba con usuarios del [plan de pruebas](SIM-04_Plan_de_Pruebas.md) (sección 6.4): si una persona que no conoce MicroLogist registra un vehículo sin ayuda en menos de 2 minutos (CP-USA-01, RNF-USA-01) y si lo usaría (CP-USA-02, RNF-USA-02). Los requisitos están en [JOA-05](JOA-05_Requisitos_No_Funcionales.md).

---

## 1. Cómo se hace

| | |
|---|---|
| **Personas** | 4 que no conozcan la aplicación, idealmente del rubro del transporte. Se anotan como "Usuario 1" a "Usuario 4", sin nombre ni otros datos personales. |
| **Dónde** | `https://micrologist-equipo09.vercel.app`, con la cuenta de la Empresa A. Quien dirige la prueba inicia sesión antes, sin que la persona vea la contraseña, y deja abierta la pantalla "Inicio". |
| **Dispositivo** | El mismo para las 4 personas, de preferencia un computador con Chrome. Se anota cuál fue. |
| **Tarea** | La hoja de la sección 2, igual para todas. Solo cambia la patente, porque la aplicación no acepta dos vehículos con la misma patente en una empresa. |

**Pasos de cada sesión:**

1. Explicar en una frase: "Vamos a probar una aplicación, no a ti. Haz la tarea como te parezca; no te puedo ayudar".
2. Entregar la hoja de la tarea. El cronómetro parte cuando la persona termina de leerla y toca el mouse o la pantalla.
3. No dar indicaciones. Si pregunta algo, responder "haz lo que te parezca" y anotar la pregunta.
4. El cronómetro se detiene cuando aparece "Vehículo registrado correctamente.". Si pasan 5 minutos o la persona se rinde, se detiene y se anota "No lo logró".
5. Al terminar, preguntar: **"¿Usarías esta aplicación en tu trabajo?"** (sí, no o tal vez) y anotar sus comentarios, en pocas palabras.

---

## 2. Hoja de la tarea

> Estás en el sistema de una empresa de transporte. **Registra este vehículo:**
>
> | Dato | Valor |
> |---|---|
> | Patente | La de tu número de usuario (abajo) |
> | Tipo | Minibús |
> | Marca | Mercedes-Benz |
> | Modelo | Sprinter 515 |
> | Año | 2022 |
> | Capacidad | 19 pasajeros |
>
> Usuario 1: **SIMU-01** · Usuario 2: **SIMU-02** · Usuario 3: **SIMU-03** · Usuario 4: **SIMU-04**

Las patentes empiezan con `SIM`, como pide la sección 4 de SIM-04 para los datos de prueba.

---

## 3. Registro

| Usuario | Fecha y hora | Dispositivo y navegador | Perfil (sin datos personales) | Tiempo | ¿Lo logró? | Dudas o errores observados | ¿Lo usaría? | Comentarios |
|---|---|---|---|---|---|---|---|---|
| Usuario 1 | 06-12-2026 | Por anotar | Dueño de una empresa de buses urbanos diésel (18 buses) | No medido | No se hizo la tarea | No entendió qué significa "Inactivo"; el ingreso no se cruza con nada; turnos por jornada y no por hora de salida; ¿qué pasa sin internet?; "olvidé mi contraseña" lo manda al administrador, que es él; datos de ejemplo poco serios | Sí, con condiciones | Solo para los documentos, y si alguien le carga los buses. Le sirve el aviso por correo antes del vencimiento |
| Usuario 2 | 06-12-2026 | Por anotar | Jefa de operaciones de una empresa con 65 buses licitados, GPS y ERP | No medido | No se hizo la tarea | Asignó un turno con un vehículo y un conductor con documentos vencidos y no hubo aviso; sin exportar ni carga masiva; sin adjuntos en los documentos; sin kilómetros, combustible ni costos | Tal vez | Solo como módulo de documentos, si exporta a Excel |
| Usuario 3 | 06-12-2026 | Por anotar | Dueño de 30 minibuses con problemas de mantención | No medido | No se hizo la tarea | "En mantención" es solo un estado; el conductor no reporta fallas; sin historial por patente ni mantención por kilómetro | No | Valora que un vehículo en mantención no se pueda asignar y que la revisión técnica vencida se vea en rojo |
| Usuario 4 | 06-12-2026 | Por anotar | Dueño de 12 vans ejecutivas para empresas | No medido | No se hizo la tarea | Buscó un mapa; necesita servicios con cliente y hora, no jornadas; sin reportes en PDF o Excel; datos de ejemplo poco serios | Tal vez | La probaría una semana; le serviría exportar los documentos para acreditarlos ante sus clientes |

**Segunda ronda: tarea cronometrada (CP-USA-01) y pregunta de CP-USA-02**

Las mismas 4 personas, con la hoja de la sección 2, en la versión publicada. Se usa el tiempo medido con cronómetro; el que cada persona estimó se anota aparte, porque todos creyeron haberse demorado más.

| Usuario | Hora | Dispositivo | Cómo llegó al formulario | Tiempo medido | Tiempo que estimó | ¿Lo logró? | Dudas o errores observados | ¿Lo usaría? | Comentarios |
|---|---|---|---|---|---|---|---|---|---|
| Usuario 1 | 23:03:10 | Computador | Botón de Inicio | 25,6 s | ~1 min 25 s | Sí | Preguntó si la patente va con guion o sin guion (la hoja dice SIMU-01 y el ejemplo del campo, BBCD12). La escribió con guion y se aceptó | Tal vez | "Registrar un bus es fácil, pero eso lo hago una vez. Lo que me importa es la plata y los papeles." |
| Usuario 2 | 23:04:33 | Computador | Menú lateral | 19,5 s | ~40 s | Sí | Ninguna. Guardó con Enter; escribió SIMU02 y quedó como SIMU-02 | Tal vez | "Rápido, pero 65 buses uno por uno, no. Necesito cargarlos desde Excel." |
| Usuario 3 | 23:05:00 | Celular | Botón de Inicio | 28,1 s | ~50 s | Sí | Preguntó "¿Dónde se guarda?": en el celular el botón quedaba abajo, después de cinco campos opcionales. La patente en minúsculas pasó sola a mayúsculas | No | "Fácil, pero no me resuelve las mantenciones." |
| Usuario 4 | 23:05:38 | Celular | Botón "Menú" | 36,9 s | ~55 s | Sí, al segundo intento | Guardó sin elegir el tipo (quien dirigía la prueba le pidió hacerlo, para ver la validación). La pantalla subió al campo, mostró "Selecciona el tipo de vehículo." y no se perdió lo escrito. El mensaje rojo siguió visible después de elegir el tipo, hasta volver a guardar | Tal vez | "Se ve bien. Pero sin seguimiento en tiempo real ni reportes, no se la puedo ofrecer a mis clientes." |

**Tercera ronda: opinión después de la carga desde Excel y el reporte para clientes**

Las mismas 4 personas volvieron a usar la versión publicada, que ya tenía la carga de vehículos desde Excel y el reporte para clientes ([JOA-57](JOA-57_Carga_Masiva_y_Reporte_para_Clientes.md)). El historial de mantenciones ([JOA-58](JOA-58_Historial_de_Mantenciones.md)) todavía no estaba publicado, así que el Usuario 3 no lo vio.

| Usuario | ¿Lo usaría? | Qué pidió u observó |
|---|---|---|
| Usuario 1 | La probaría | Quiere controlar los ingresos; no encontró un correo de contacto; siguen los datos de ejemplo poco serios. |
| Usuario 2 | La probaría en serio | Cargar sus 130 conductores desde Excel; poder registrar solo las filas buenas de la planilla; el botón desactivado no decía qué corregir; el aviso del turno con documentos vencidos debería ser opcional y más claro; no veía qué documentos faltan (un vehículo sin revisión técnica no aparecía); faltan datos de la operación. |
| Usuario 3 | No | El estado de mantención se sigue cambiando a mano; sin historial, taller ni aviso por kilómetros (lo trae JOA-58, que no vio); el conductor no puede reportar fallas; la ayuda del estado siempre hablaba de "En mantención". |
| Usuario 4 | La probaría | Un reporte de toda la flota con su logo y envío automático; los datos de ejemplo salen en el reporte; puntualidad de los servicios. |

**Cuarta ronda: pregunta de CP-USA-02 con todas las mejoras publicadas (09-12-2026)**

Las mismas 4 personas usaron la versión publicada con la carga de vehículos y conductores desde Excel, el reporte para clientes, el historial de mantenciones ([JOA-58](JOA-58_Historial_de_Mantenciones.md)), los documentos que faltan y el correo de soporte ([JOA-59](JOA-59_Arreglos_Tercera_Ronda.md)). Al final se les preguntó directamente "¿la usarías?". Las respuestas se anotan textuales.

| Usuario | ¿La usaría? | Respuesta textual |
|---|---|---|
| Usuario 1 | Sí | "Sí, la ocuparía para los papeles y las mantenciones de mis micros. Me avisa qué le falta a cada una y me imprime la planilla." |
| Usuario 2 | Sí, para una prueba en serio | "Visto bueno para una prueba en serio. La carga de conductores y vehículos desde Excel y el control de documentos ya me ahorran trabajo real." |
| Usuario 3 | Sí, la prueba | "La pruebo. Con el historial de mantenciones por patente por fin tengo dónde anotar lo del taller." |
| Usuario 4 | Sí | "Sí, para acreditar documentos ante mis clientes. El reporte por vehículo ya lo puedo mandar." |

---

## 4. Resultado

| Caso | Meta | Resultado | Estado |
|---|---|---|---|
| CP-USA-01 | Registrar el vehículo sin ayuda en menos de 2 minutos | Los 4 lo lograron sin ayuda: 19,5 s, 25,6 s, 28,1 s y 36,9 s (promedio 27,5 s; el más lento, un tercio del límite) | ✅ Aprobado, con las observaciones de abajo |
| CP-USA-02 | Al menos 3 de 4 dicen que sí | Primera ronda: 1 sí con condiciones, 2 tal vez y 1 no. Segunda ronda, después de las mejoras: 0 sí, 3 tal vez y 1 no. Ninguno la pagaría hoy | ✅ Aprobado en la cuarta ronda (09-12-2026): los 4 dicen que sí (2 la usarían y 2 la adoptan a prueba), con las observaciones de abajo. Antes: 1 sí con condiciones, 2 tal vez y 1 no (primera ronda); 0 sí, 3 tal vez y 1 no (segunda); 3 "la probaría" y 1 no (tercera) |

**Observaciones de CP-USA-01, para no sobrevender el resultado:**

- Las personas ya habían visto la aplicación en la primera ronda; la sección 1 pide personas que no la conozcan. Aun así, ninguna había registrado un vehículo antes.
- Se usaron dos dispositivos (2 en computador y 2 en celular), no uno solo. A cambio, la tarea se probó en los dos.
- El error del Usuario 4 lo pidió quien dirigía la prueba, así que su tiempo incluye un intento fallido a propósito. Igual quedó bajo el límite.

**Por qué CP-USA-02 no se aprobó en las primeras rondas:** la tarea les pareció fácil a los cuatro, pero la respuesta a "¿lo usarías?" depende de lo que le falta a cada negocio (carga desde Excel, mantenciones, seguimiento en tiempo real y reportes, la plata), no de lo fácil que es usarla. Coincide con lo de la primera ronda (sección 5) y con la evolución futura.

**Observaciones de CP-USA-02, para no sobrevender el resultado:**

- Son las mismas 4 personas de las rondas anteriores, no personas nuevas, y vieron cómo la aplicación cambió con sus propias sugerencias.
- Los Usuarios 2 y 3 dicen que sí a probarla en serio ("visto bueno para una prueba en serio", "la pruebo"), no a contratarla. Los Usuarios 1 y 4 dicen que sí a usarla para algo concreto: documentos y mantenciones, y acreditar documentos ante clientes.
- El sí llegó cuando la aplicación resolvió lo que cada uno pidió: carga desde Excel, mantenciones por patente, documentos que faltan y el reporte por vehículo. Lo demás de la evolución futura sigue pendiente.

---

## 5. Qué dejó la primera ronda

**Lo que se repite en los cuatro:**

- Entienden en segundos que es un registro de flota con vencimientos.
- Lo que todos valoran son los documentos con avisos de vencimiento. Confirma el núcleo del MVP.
- Ninguno la pagaría hoy: a cada uno le falta lo que le hace ganar o perder plata (recaudación verificable, kilómetros y costos, mantención con el reporte del conductor, servicios en tiempo real con reportes para el cliente). Todo eso está fuera del alcance del capstone (JOA-01, sección 1.4) o en la evolución futura (JOA-08, sección 7).
- Tres de cuatro necesitan que el conductor aporte algo desde el celular; hoy el conductor no inicia sesión.

**Cambios hechos por esta ronda** (PR de mejoras del 07-12-2026, sin cambios en la base de datos):

| Observación | Cambio |
|---|---|
| Usuario 2: se puede asignar un turno con documentos vencidos sin aviso | En la vista del día, el filtro, la ficha y la planilla, cada turno avisa "Vehículo con documentos vencidos" o "Conductor con documentos vencidos" según la fecha del turno. En el formulario, la lista marca "Documentos vencidos" y aparece un aviso bajo lo elegido. Es un aviso, no un bloqueo (JOA-14, sección 2). |
| Usuarios 2 y 4: exportar | "Exportar a Excel" en Documentos (con los filtros de la pantalla) y en Ingresos (el período, con el total). |
| Usuario 1: ¿qué pasa sin internet? | "Planilla para imprimir" en Turnos: los turnos del día con el teléfono del conductor, los avisos y una columna para anotar la salida a mano. También se guarda como PDF. |
| Usuario 1: no se entiende "Inactivo" | En Inicio, "¿Qué significa cada estado?", y en el formulario del vehículo, qué implica "En mantención". |
| Usuario 1: "olvidé mi contraseña" manda al administrador, que es él | El inicio de sesión ahora dice que se escriba al equipo de MicroLogist. |
| Usuarios 1 y 4: datos de ejemplo poco serios | Hay que revisar y corregir los datos de la Empresa A en producción antes de la defensa (José). |
| Usuario 3: un vehículo en mantención no debe poder asignarse | Ya funciona así: los turnos solo permiten vehículos activos (JOA-14, criterio 2). |

**Cambios hechos por la segunda ronda** (formulario del vehículo):

| Observación | Cambio |
|---|---|
| Usuario 3: "¿Dónde se guarda?" en el celular | En el celular, "Registrar vehículo" y "Cancelar" quedan pegados abajo de la pantalla mientras se llena el formulario. |
| Usuario 4: el mensaje de error sigue después de corregir | El mensaje de un campo se quita apenas se corrige, sin volver a guardar. |
| Usuario 1: ¿la patente va con guion? | Bajo la patente dice "Con o sin guion, se guarda igual." |

**Después de la segunda ronda** ([JOA-57](JOA-57_Carga_Masiva_y_Reporte_para_Clientes.md), 09-12-2026, sin cambios en la base de datos):

| Observación | Cambio |
|---|---|
| Usuarios 1 y 2: "65 buses uno por uno, no", "si alguien me carga los buses" | "Cargar desde Excel" en Vehículos: se pegan las filas copiadas de Excel o se elige un CSV, se revisa cada fila y se registran todas juntas. |
| Usuarios 2 y 4: acreditar los documentos ante los clientes | "Reporte para clientes" en la ficha del vehículo: sus documentos y los del conductor, con el estado a la fecha, para imprimir o guardar como PDF. |
| Usuario 3: "no me resuelve las mantenciones"; sin historial por patente ni mantención por kilómetro | Historial de mantenciones en la ficha del vehículo, con próxima mantención por fecha o kilómetros, aviso en Inicio y lo gastado ([JOA-58](JOA-58_Historial_de_Mantenciones.md), con migración). |

Si se vuelve a preguntar CP-USA-02 después de estos cambios, se anota como una tercera ronda, sin borrar las dos anteriores.

**Después de la tercera ronda** ([JOA-59](JOA-59_Arreglos_Tercera_Ronda.md), 09-12-2026, sin cambios en la base de datos):

| Observación | Cambio |
|---|---|
| Usuario 1: sin correo de contacto | Correo de soporte contacto@micrologist.cl en el inicio de sesión. |
| Usuario 2: no se ve qué documentos faltan | Aviso en Inicio y en Documentos, y la lista "Documentos que faltan" con un botón para registrar cada uno. |
| Usuario 2: el aviso del turno parecía un error | El aviso dice la fecha del turno y que se puede asignar igual. |
| Usuario 2: con errores en la planilla no se podía avanzar | "Corrige N filas para registrar todo" y la opción "Registrar solo las N filas correctas". |
| Usuario 2: 130 conductores | "Cargar desde Excel" también en Conductores. |
| Usuario 3: la ayuda del estado | La ayuda cambia con el estado elegido. |
| Usuarios 1 y 4: datos de ejemplo | Limpieza en producción, a cargo del equipo (sección 6). |
| Usuario 1: controlar los ingresos | No se aborda: el 09-12-2026 el equipo decidió quitar el módulo de ingresos de la aplicación (JOA-56). |

**Quedan como evolución futura:** adjuntar el PDF o la foto de cada documento, conductor con acceso desde el celular (chequeo de salida, marca de inicio y término), reporte de fallas del conductor, GPS, servicios con cliente y hora, costos y combustible, y control de recaudación contra boletos.

---

## 6. Datos que deja la prueba

Los vehículos SIMU-01 a SIMU-04 quedan en la Empresa A de producción. Como la aplicación no elimina vehículos, al terminar se desactivan desde su ficha, para que no se mezclen con los datos de la demostración.

---

## 7. Checklist de SIM-16

- [x] Pasos de la prueba y hoja de la tarea (secciones 1 y 2).
- [x] Primera ronda con los 4 usuarios: recorrido libre y opinión (sección 3), 06-12-2026.
- [x] Segunda sesión con la tarea cronometrada de CP-USA-01 y la pregunta de CP-USA-02 (sección 3).
- [x] Resultado de CP-USA-01 y CP-USA-02 (sección 4), también en SIM-04 (secciones 6.4 y 9).
- [x] Arreglos del formulario del vehículo por la segunda ronda (sección 5).
- [x] Tercera ronda registrada (sección 3) y sus arreglos en JOA-59 (sección 5).
- [x] Cuarta ronda (09-12-2026): CP-USA-02 aprobado, con las respuestas textuales (secciones 3 y 4).
- [ ] Vehículos SIMU-01 a SIMU-04 desactivados (sección 6).
- [ ] Revisión de José y Joaquín en el PR.
