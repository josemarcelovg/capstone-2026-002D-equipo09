# SIM-06 · Sprint Backlog y retrospectivas

| | |
|---|---|
| **Tarea** | [SIM-06] Mantener Sprint Backlog y retrospectivas |
| **Responsable** | Simón Jofré (Scrum Master) |
| **Revisión** | Joaquín Orellana (Product Owner) y José Vargas |
| **Estado** | En curso: se actualiza al inicio y al cierre de cada iteración |
| **Fecha** | 21-10-2026 (actualizado el 06-12-2026) |

Este documento registra qué tareas entraron en cada iteración (Sprint Backlog), cómo terminaron y qué aprendió el equipo en cada retrospectiva. Los datos salen del tablero del Project del equipo ("@josemarcelovg's Micrologist"), del historial de pull requests de GitHub y de los documentos [JOA-03](JOA-03_Validacion_Primera_Entrega.md) y [JOA-08](JOA-08_Product_Backlog.md). Los ítems del backlog se citan con su identificador `PB-xx`.

Las retrospectivas no se inventan: cada una trae los datos medibles de la iteración y temas propuestos a partir de esos datos, y lo que el equipo concluye se completa en la reunión, donde dice **[POR COMPLETAR EN LA RETROSPECTIVA]**. Lo marcado como **[POR CONFIRMAR]** todavía no es una decisión del equipo.

---

## 1. Cómo se trabaja por iteración

**Iteraciones del tablero** (campo *Iteration* del Project):

| Iteración | Fechas | Duración | Estado al 03-12-2026 |
|---|---|---|---|
| 1 | 21-09 al 04-10 | 2 semanas | Completada |
| 2 | 05-10 al 18-10 | 2 semanas | Completada |
| 3 | 19-10 al 01-11 | 2 semanas | Completada; retrospectiva hecha el 27-10 |
| 4 | 02-11 al 15-11 | 2 semanas | Completada; retrospectiva hecha el 16-11 (sección 6) |
| 5 | 16-11 al 29-11 | 2 semanas | Completada; datos y propuesta de retrospectiva en la sección 4.5 (sección 7) |
| 6 | 30-11 al 13-12 | 2 semanas | En curso (sección 8) |

Los sprints duran 2 semanas, igual que estas iteraciones (acordado en la retrospectiva del 27-10-2026).

**Ciclo de cada iteración:**

1. **Planificación** (primer día): el Product Owner prioriza y el equipo elige las tarjetas que entran. Se registran en la sección 3 de este documento.
2. **Seguimiento** (reunión semanal): se revisa el tablero y los bloqueos.
3. **Cierre** (último día): se revisa lo terminado según la [Definition of Done](SIM-05_Definition_of_Done.md) y se hace la retrospectiva (sección 4).

**Estados del tablero:** *Todo*, *In progress* y *Done*. Una tarjeta pasa a *Done* cuando cumple sus criterios de aceptación y la Definition of Done, lo que incluye que su PR se una a `main` con un *Approve*. Desde la Iteración 4, cada tarjeta se estima con una talla de XS a XL (campo *Size*) al planificar la iteración (acordado el 27-10-2026). Las tarjetas de las iteraciones 1 a 3 no tienen estimación.

---

## 2. Resumen de las iteraciones

| Iteración | Tarjetas en el tablero | Terminadas | PR unidos a `main` | PR con *Approve* |
|---|---|---|---|---|
| 1 | 4 | 4 | 4 (#1 a #4) | 3 |
| 2 | 8 | 8 | 16 (#5 a #20) | 6 |
| 3 (al 21-10) | 6, más 2 sin iteración | 3 | 3 (#21 a #23) | 3 |
| 4 (al 15-11) | 8, más 11 sin iteración | 17 (SIM-06 y SIM-10 siguen en curso) | 50 (#45 a #95, salvo el #59) | 45 |
| 5 (al 29-11) | 9, más 3 adelantadas de la Iteración 6 y JOA-55 | 5 del plan, más las 3 adelantadas y JOA-55; SIM-14, SIM-16 y SIM-17 pasan a la Iteración 6 | 29 (#96 a #125, salvo el #108); 16 de ellos (#96 a #112) para la Evaluación Final | 22 |

En la Iteración 4, unas 21 tareas con su PR unido no tenían tarjeta en el tablero al 11-11 (sección 4.4). El 16-11 se crearon las 9 que tienen identificador en los documentos (JOS-13 a JOS-17, JOA-19, JOA-32, SIM-12 y SIM-13), y JOA-15 y SIM-11 pasaron a *Done*.

---

## 3. Sprint Backlog por iteración

### 3.1 Iteración 1 · 21-09 al 04-10

**Objetivo:** el tablero no registra un objetivo por iteración. A partir de las tareas: *definir el producto y dejar listo el proyecto base* **[POR CONFIRMAR]**.

| Tarea | Responsable | Ítems del backlog | PR (fecha de unión) | Estado al cierre |
|---|---|---|---|---|
| [JOA-01] Definir alcance, campos y reglas del módulo de vehículos | Joaquín | Reglas de PB-01 a PB-07 | #1 (24-09) | Terminada |
| [JOA-04] Redactar Product Vision | Joaquín | — | #2 (28-09) | Terminada |
| [JOS-01] Preparar proyecto Next.js y entorno compartido | José | — | #3 (28-09) | Terminada |
| [SIM-05] Definir y aprobar la Definition of Done | Simón | — | #4 (29-09) | Terminada |

En el tablero, la primera iteración se llama solo "Iteration" (sin número); estas cuatro tarjetas la tienen asignada.

### 3.2 Iteración 2 · 05-10 al 18-10

**Objetivo:** a partir de las tareas, *diseñar la solución y construir el módulo de vehículos con datos persistentes* **[POR CONFIRMAR]**.

| Tarea | Responsable | Ítems del backlog | PR (fecha de unión) | Estado al cierre |
|---|---|---|---|---|
| [JOA-05] Definir requisitos no funcionales verificables | Joaquín | — | #8 (13-10) | Terminada |
| [JOA-06] Elaborar diagramas UML | Joaquín | — | #9 (13-10) y #10 (16-10) | Terminada |
| [JOA-07] Documentar la innovación del proyecto | Joaquín | — | #7 (13-10) | Terminada |
| [JOA-08] Construir y priorizar el Product Backlog | Joaquín | PB-01 a PB-23 | #6 (13-10) y #18 (18-10) | Terminada |
| [JOS-02] Configurar Supabase, Prisma y modelo inicial de datos | José | PB-03 | #11 (16-10) | Terminada |
| [JOS-04] Documentar modelo de datos: DER y diccionario | José | — | #13 (16-10) | Terminada |
| [JOS-05] Configurar entorno Docker | José | — | #15 (16-10) | Terminada |
| [JOS-06] Redactar manual técnico | José | — | #16 (16-10) | Terminada |

**También avanzaron en esta iteración**, aunque en el tablero quedaron en la Iteración 3:

| Tarea | Responsable | Ítems del backlog | PR (fecha de unión) | Qué faltó |
|---|---|---|---|---|
| [JOA-02] Construir e integrar interfaz de vehículos | Joaquín | PB-04 a PB-07 | #5 (13-10) | Integrarla con el inicio de sesión |
| [JOS-03] Implementar registro, consulta y edición de vehículos | José | PB-04 a PB-07 | #12 (16-10) | Tomar la empresa desde la sesión |
| [JOA-03] Validar primera entrega y preparar demostración | Joaquín | — | #17 (18-10) | Ejecutar el guion completo |

**PR sin tarjeta en el tablero:** #14 (16-10) y #19 (18-10), que ordenaron el repositorio según la estructura de evidencias, y #20 (18-10), con la guía 2.4 de la Fase 2.

**Estado del backlog al cierre** (JOA-08, actualización del 18-10): PB-03 a PB-07 en curso; PB-01 y PB-02 pendientes, a la espera del inicio de sesión.

### 3.3 Iteración 3 · 19-10 al 01-11

**Objetivo** (JOA-03, secciones 6.4 y 7.2): *terminar la primera entrega*, es decir, inicio de sesión, vehículos con datos separados por empresa, pruebas con dos empresas ficticias y demostración.

| Tarea | Responsable | Ítems del backlog | PR (fecha de unión) | Estado en el tablero (21-10) | Estado real (21-10) |
|---|---|---|---|---|---|
| [SIM-01] Organizar y mantener tablero y seguimiento de la primera entrega | Simón | — | — | In progress | En curso |
| [SIM-02] Implementar inicio de sesión y control de acceso | Simón | PB-01, PB-02 y PB-03 | #21 (19-10) | Todo | Terminada |
| [SIM-03] Probar autenticación, vehículos y separación entre empresas | Simón | PB-01 a PB-07 | #22 (21-10) | Todo | Terminada: 14 de 14 criterios aprobados |
| [JOA-02] Construir e integrar interfaz de vehículos | Joaquín | PB-04 a PB-07 | #5 | In progress | En curso. La interfaz ya funciona con el inicio de sesión (probado en SIM-03); falta que el responsable confirme sus criterios |
| [JOS-03] Implementar registro, consulta y edición de vehículos | José | PB-04 a PB-07 | #12 | In progress | En curso. La empresa ya se toma de la sesión desde SIM-02; falta que el responsable confirme sus criterios |
| [JOA-03] Validar primera entrega y preparar demostración | Joaquín | — | #17 | In progress | En curso: falta ejecutar el guion completo |
| [SIM-04] Elaborar plan de pruebas y trazabilidad | Simón | — | #23 (21-10) | Todo, sin iteración | Terminada |
| [SIM-06] Mantener Sprint Backlog y retrospectivas | Simón | — | Este documento | Todo, sin iteración | En curso |

---

## 4. Retrospectivas

Cada retrospectiva responde tres preguntas: **qué funcionó**, **qué no funcionó** y **qué vamos a cambiar**. Las acciones que salgan pasan a la sección 5 con responsable y fecha.

### 4.1 Iteración 1

**Datos:**

- 4 de 4 tarjetas terminadas.
- 3 de 4 PR con *Approve*. El PR #1 se unió el 24-09, antes de que existiera la Definition of Done (aprobada el 29-09 con el PR #4).
- En el tablero, esta iteración se llama solo "Iteration", sin número, lo que se confunde con una tarjeta sin iteración.

**Temas propuestos a partir de los datos:**

- La Definition of Done se acordó al final de la iteración. ¿Conviene definir las reglas de trabajo antes de empezar a entregar?

| Qué funcionó | Qué no funcionó | Qué vamos a cambiar |
|---|---|---|
| El reparto de tareas quedó bien y se terminaron las 4 tarjetas. | La Definition of Done llegó tarde y el PR #1 se unió antes de que existieran las reglas de trabajo. Faltó organizar mejor los tiempos, porque el proyecto se cruza con la práctica profesional de los tres. | Acordar la Definition of Done y las reglas de trabajo antes de empezar cada módulo. Planificar cada iteración según la carga de la práctica profesional de cada uno. |

### 4.2 Iteración 2

**Datos:**

- 8 de 8 tarjetas de la iteración terminadas. JOA-02, JOS-03 y JOA-03 avanzaron (sus PR se unieron), pero pasaron a la Iteración 3.
- 16 PR unidos: 6 con *Approve* y 10 sin él (#5 a #9, #14 y #17 a #20), aunque la Definition of Done lo exige (sección 2).
- Los PR #5 a #9 se unieron en dos minutos, el 13-10 entre las 23:25 y las 23:26.
- La estructura de carpetas del repositorio cambió dos veces (PR #14 el 16-10 y PR #19 el 18-10), y las ramas que estaban en curso tuvieron que adaptarse (JOS-05 y SIM-02).
- El inicio de sesión (SIM-02) quedó para la Iteración 3 y era lo que impedía cerrar la primera entrega (JOA-03, sección 2).

**Temas propuestos a partir de los datos:**

- Cómo asegurar que todo PR tenga una revisión antes de unirse; por ejemplo, con una regla en la rama `main` que exija una aprobación.
- Avisar y coordinar antes de mover carpetas del repositorio, para no romper las ramas abiertas.
- Partir antes con las tareas que bloquean a otras, como el inicio de sesión.

| Qué funcionó | Qué no funcionó | Qué vamos a cambiar |
|---|---|---|
| Se terminaron las 8 tarjetas y avanzó harto la documentación. | Por apuro, se unieron PR sin revisión (10 de 16). El inicio de sesión partió tarde y frenó el cierre de la primera entrega. | Activar en `main` la regla que exige una aprobación antes de unir un PR. Al planificar, partir por las tareas que bloquean a otras. |

### 4.3 Iteración 3

**Datos** (retrospectiva del 27-10-2026):

- SIM-02, SIM-03 y SIM-04 unidas, las tres con *Approve* (PR #21 a #23).
- Primera entrega: 14 de 14 criterios de JOA-01 aprobados en las pruebas de SIM-03.
- Primera entrega cerrada: demo ensayada con inicio de sesión y README probado por José en su notebook (12 minutos, sin problemas).
- Los 16 PR unidos en la iteración (#21 a #36) tienen *Approve*.
- Un error abierto: ERR-01, con 3 vulnerabilidades altas en las dependencias ([SIM-04](SIM-04_Plan_de_Pruebas.md), sección 9).
- El tablero no refleja el avance: el 21-10, SIM-02, SIM-03 y SIM-04 seguían en *Todo*, y SIM-04 y SIM-06 no tenían iteración asignada.

**Temas propuestos a partir de los datos:**

- Mover cada tarjeta a *Done* cuando se une su PR, vinculando el PR a la tarjeta o usando las automatizaciones del Project.

| Qué funcionó | Qué no funcionó | Qué vamos a cambiar |
|---|---|---|
| Se cerró la primera entrega (14 de 14 criterios, demo ensayada) y todos los PR pasaron por revisión. | El tablero se atrasó: había tarjetas terminadas que seguían en *Todo*. ERR-01 sigue abierto y bloquea el inicio de conductores. | Quien aprieta *Merge* mueve la tarjeta a *Done* en ese mismo momento. Cerrar ERR-01 (JOS-07) el 02-11. |

### 4.4 Iteración 4

**Datos** (al 11-11-2026, con el cierre al 15-11 al final de la lista; retrospectiva del 16-11-2026):

- **Objetivo de la iteración:** ERR-01 cerrado (PR #51, el 02-11) y módulo de conductores terminado y probado (SIM-08, 14 de 14 criterios). La aplicación está publicada en Vercel y pasa las comprobaciones sin sesión; faltan las que necesitan iniciar sesión (SIM-10).
- **Alcance de la entrega final**, aprobado el 03-11: documentos, datos de la empresa y conductor asignado quedaron terminados en JOA-08 (PB-11 a PB-14 y PB-24, PR #85), con sus casos aprobados en SIM-12. Los avisos por correo están implementados y probados con la base de datos, pero falta un envío real con Resend (SIM-11).
- **40 PR unidos a `main`** (#45 a #85, salvo el #59), todos con *Merge commit*. **37 con *Approve***; los otros 3 (#68, #69 y #78) se unieron sin aprobación. En la Iteración 3, los 16 PR tuvieron *Approve*.
- **82 commits** sin contar los merges: Joaquín 34, Simón 33 y José 15. En la Iteración 3 fueron 51: Simón 29, Joaquín 20 y José 2.
- **Tablero:** 8 tarjetas con la Iteración 4: 6 en *Done*, SIM-10 en *In progress* y SIM-06 en *Todo*, aunque está en curso. SIM-11 y JOA-15 siguen en *In progress* sin iteración, aunque PB-14 (JOA-15) ya está terminado. Unas 21 tareas con su PR unido no tienen tarjeta: JOA-16 a JOA-33, JOS-12, JOS-13 y SIM-12.
- **Pruebas:** en SIM-04, 62 de 94 casos aprobados y ninguno no aprobado; el 27-10 eran 35 de 53. Además hay pruebas de rendimiento en el código (PR #80), y la GitHub Action corre las de integración con PostgreSQL en cada PR (PR #71).
- **Revisión de la profesora de Fase 1 y 2:** sus dos recomendaciones se resolvieron (PR #66). Las dos observaciones de SIM-12 se corrigieron en el PR #86.

- **Cierre al 15-11:** 50 PR unidos en la iteración (#45 a #95, salvo el #59), 45 con *Approve*; los 5 sin aprobación son #68, #69, #78, #88 y #89. 101 commits sin contar los merges: Simón 46, Joaquín 37 y José 18. El alcance de la entrega final quedó terminado (17 de 24 ítems en JOA-08) y los avisos se probaron con un envío real en producción (SIM-11). En SIM-04, 70 de 94 casos aprobados y ninguno rechazado. SIM-10 sigue en curso: faltan las comprobaciones con sesión en producción y Lighthouse.

**Temas propuestos a partir de los datos:**

- **El tablero no refleja el trabajo.** La acción 5 movió a *Done* las tarjetas que existían, pero la mayoría de las tareas nuevas no tienen tarjeta. Por ejemplo, crear la tarjeta antes de abrir el PR y vincular el PR a la tarjeta (*Development*), para que pase a *Done* al unirlo.
- **Tres PR sin *Approve*.** La acción 1 pedía activar en `main` la regla que exige una aprobación. Revisar si está activa, o si quien une puede saltársela.
- **Muchos PR el mismo día:** el 10-11 se unieron 20 (#66 a #85). Conversar si la revisión alcanza a ser real con ese ritmo.
- **Lo que depende de cuentas o accesos externos se atrasa:** la cuenta de Resend, iniciar sesión en la versión publicada y los secretos de Vercel. Asignarles responsable y fecha al planificar.

| Qué funcionó | Qué no funcionó | Qué vamos a cambiar |
|---|---|---|
| Se terminó todo el alcance de la entrega final, incluido el conductor asignado que pidió la profesora, y los avisos llegaron en un envío real. Los casos aprobados pasaron de 35 a 70, sin ninguno rechazado, y las pruebas automáticas de cada PR detectaron errores antes de llegar a producción. Cuando una tarea se atrasó, como los avisos, los tres la tomaron. | Lo que dependía de servicios externos (la cuenta de Resend, los secretos de Vercel e iniciar sesión en producción) se atrasó hasta el final, y SIM-10 todavía tiene comprobaciones pendientes. Se acumularon muchos PR el mismo día (16 el 10-11) y 5 de 50 se unieron sin *Approve*. El tablero no reflejó el trabajo: unas 20 tareas no tuvieron tarjeta hasta el 16-11. | Crear la tarjeta antes de abrir el PR y vincularla. Configurar las cuentas y los servicios externos en la primera semana de cada iteración, con responsable. Revisar los PR cada día en vez de acumularlos, y comprobar que la regla de aprobación de `main` esté activa. |

### 4.5 Iteración 5

**Datos** (16-11 al 29-11-2026, tomados de GitHub y del historial de `main` el 03-12-2026):

- **Evaluación Final de la Fase 2 (17-11):** 16 PR (#96 a #112, salvo el #108) fueron para esa entrega: informe final, presentación, guion de la demostración (JOA-19) y documentos al día. 13 de ellos se unieron el mismo 16-11.
- **Tarjetas del plan (sección 7):** de las 9, se terminaron 5: JOS-19 (#119), JOA-50 (#117), JOA-51 (#118), JOS-20 (#121) y JOS-21 (#122). SIM-18 avanzó con la planificación de las iteraciones 5 y 6 (#113). SIM-14, SIM-16 y SIM-17 no se terminaron y pasan a la Iteración 6. De las 5 tarjetas P0, se terminaron 3; faltaron SIM-14 y SIM-16.
- **Se adelantaron 3 tarjetas de la Iteración 6:** JOA-52, pantallas de turnos (#123, 22-11); JOS-22, documentación técnica (#124, 23-11), y JOA-53, producto al día (#120 y #125). Con eso, turnos y el resumen de la flota quedaron construidos el 23-11, una iteración antes de lo planificado.
- **Fuera del plan:** JOA-55 cerró ERR-03 el mismo 20-11 en que apareció (#114), porque la GitHub Action fallaba en todos los PR ([SIM-04](SIM-04_Plan_de_Pruebas.md), sección 9).
- **29 PR unidos** (#96 a #125, salvo el #108), todos con *Merge commit*. **22 con *Approve***; los 7 sin aprobación son #101, #110, #111, #112, #116, #118 y #125. En la Iteración 4 fueron 45 de 50.
- **Ritmo:** el código de turnos y del resumen se unió en tres días, del 21 al 23-11 (#117 a #125). Del 24-11 al 01-12 no se unió ningún PR.
- **46 commits** sin contar los merges: Joaquín 38, José 7 y Simón 1. En la Iteración 4 fueron 101: Simón 46, Joaquín 37 y José 18.
- **Pruebas automáticas:** las unitarias pasaron de 130 a 148 (14 de turnos y 4 del resumen) y se agregaron 17 de integración (11 de turnos y 6 del resumen). Los casos manuales de turnos y del resumen se detallaron recién el 03-12, en la Iteración 6 (SIM-14).

**Temas propuestos a partir de los datos:**

- **Las pruebas quedaron atrás del desarrollo.** El código de turnos se terminó antes de lo planificado, pero las tres tarjetas de pruebas (SIM-14, SIM-16 y SIM-17) no avanzaron. Por ejemplo, escribir los casos de una tarea antes de unir su PR.
- **La prueba con usuarios depende de personas externas**, igual que lo externo de la Iteración 4 (acción 9). Agendarla con fecha y personas confirmadas.
- **La carga quedó desigual:** 38 de los 46 commits son de una persona. Revisar en la reunión semanal quién tiene tarjetas sin avance.
- **7 PR sin *Approve***, entre ellos el #118, con la validación de turnos. La acción 10 pedía comprobar la regla de aprobación de `main`.

La tabla es una propuesta hecha con los datos; el equipo la confirma o la corrige en la reunión de retrospectiva y en la revisión del PR **[POR CONFIRMAR]**.

| Qué funcionó | Qué no funcionó | Qué vamos a cambiar |
|---|---|---|
| Turnos y el resumen de la flota quedaron construidos el 23-11, una iteración antes de lo planificado, con sus pruebas unitarias y de integración. La Evaluación Final de la Fase 2 se entregó el 17-11. ERR-03 se cerró el mismo día en que frenó la GitHub Action. | Las tarjetas de pruebas (SIM-14, SIM-16 y SIM-17), dos de ellas P0, no avanzaron y pasan a la Iteración 6. La carga quedó desigual: Joaquín hizo 38 de los 46 commits. 7 de 29 PR se unieron sin *Approve*. Después del 23-11 no se unió nada en nueve días. | Escribir los casos de prueba de cada tarea antes de unir su PR. Agendar la prueba con usuarios con fecha y personas confirmadas. Revisar en la reunión semanal las tarjetas P0 sin avance y repartir la carga. |

---

## 5. Acciones de mejora

Las acciones nacen de los temas de la sección 4. Las acciones 1 a 7 se acordaron en la retrospectiva del 27-10-2026, y las 8 a 10 en la del 16-11-2026. Las 11 a 13 salen de los datos de la Iteración 5 (sección 4.5) y quedan como propuestas hasta que el equipo las acepte. Las acciones propuestas "regularizar los PR unidos sin *Approve*" y "avisar antes de mover carpetas" se descartaron.

| # | Acción | Origen | Responsable | Fecha | Estado |
|---|---|---|---|---|---|
| 1 | Activar en `main` la regla que exige una aprobación antes de unir un PR. | Iteración 2 | José, como dueño del repositorio | 02-11 | Aceptada |
| 2 | Acordar la Definition of Done y las reglas de trabajo antes de empezar cada módulo. | Iteración 1 | Todos | Al inicio de cada módulo | Aceptada |
| 3 | Planificar cada iteración según la carga de la práctica profesional de cada uno. | Iteración 1 | Todos | En cada planificación | Aceptada |
| 4 | Al planificar, partir por las tareas que bloquean a otras. | Iteración 2 | Joaquín (Product Owner) | En cada planificación | Aceptada |
| 5 | Quien aprieta *Merge* mueve la tarjeta a *Done* en ese mismo momento. | Iteración 3 | Quien hace el *Merge* | Desde el 27-10 | Aceptada |
| 6 | Cerrar ERR-01 actualizando Next.js (JOS-07). | Iteración 3 | José | 02-11 | Aceptada |
| 7 | Sprints de 2 semanas, igual que las iteraciones del tablero. | Iteraciones 1 a 3 | Todos | Desde la Iteración 4 | Aceptada |
| 8 | Crear la tarjeta antes de abrir el PR y vincular el PR a la tarjeta, para que pase a *Done* al unirlo. | Iteración 4 | Quien abre el PR | Desde la siguiente iteración | Aceptada |
| 9 | Configurar las cuentas y los servicios externos que necesite una tarea en la primera semana de la iteración, con responsable. | Iteración 4 | Joaquín (Product Owner), al planificar | En cada planificación | Aceptada |
| 10 | Revisar los PR cada día y comprobar que la regla de aprobación de `main` (acción 1) esté activa. | Iteración 4 | Simón (Scrum Master) y José, como dueño del repositorio | Desde la siguiente iteración | Aceptada |
| 11 | Escribir en SIM-04 los casos de prueba de cada tarea antes de unir su PR, para que las pruebas no queden atrás del desarrollo. | Iteración 5 | Simón (Scrum Master), con quien construye la tarea | Desde la Iteración 6 | Propuesta |
| 12 | Agendar la prueba con usuarios (SIM-16) con fecha y las 4 personas confirmadas. | Iteración 5 | Simón, con Joaquín | 10-12 **[POR CONFIRMAR]** | Propuesta |
| 13 | En la reunión semanal, revisar las tarjetas P0 sin avance y repartir la carga si alguien no alcanza. | Iteración 5 | Simón (Scrum Master) | Desde la Iteración 6 | Propuesta |

---

## 6. Iteración 4 · 02-11 al 15-11

Planificada en la reunión del 27-10-2026.

**Objetivo:** cerrar ERR-01, desplegar en Vercel y terminar el módulo de conductores (registrar, listar, editar y desactivar), probado con dos empresas ficticias.

| Orden | Tarea | Responsable | Talla | Depende de |
|---|---|---|---|---|
| 1 | [JOS-07] Cerrar ERR-01 (actualizar Next.js), el 02-11 | José | S | — |
| 2 | [JOS-09] Tabla de conductores, migración con RLS y datos de prueba | Simón | M | JOS-07 |
| 3 | [JOS-10] Validación y acceso a datos de conductores | Joaquín | M | JOS-09 |
| 4 | [JOA-11] y [JOA-12] Pantallas de conductores | Joaquín | M | JOS-10 |
| 5 | [SIM-08] Pruebas de conductores (y CP-INT-17 a 20 en SIM-04) | Simón | M | JOA-12 |
| 6 | [SIM-10] Desplegar la aplicación en Vercel | Simón, con apoyo de José | M | JOS-07 |
| — | [SIM-06] Registrar esta retrospectiva | Simón | XS | — |

Las reglas de los módulos de conductores (JOA-09, PR #33) y documentos (JOA-10, PR #35) y el cierre de la primera entrega (JOA-03, PR #36) ya se unieron a `main` en la Iteración 3. [SIM-09] (fechas en hora de Chile) pasa a la Iteración 5, porque recién se necesita para el módulo de documentos.

**Reunión de seguimiento:** jueves 06-11 en la noche, unos 20 minutos.

### Avance al 02-11-2026

| Tarea | Estado |
|---|---|
| [JOS-07] Cerrar ERR-01 | En curso. La rama `jos-07-actualizar-next` deja Next.js en 16.4.3 y Zod en 4.6.7, y `npm audit --omit=dev` queda sin vulnerabilidades; falta abrir el PR. |
| [JOS-09] Tabla de conductores | ✅ PR #41, unido el 28-10. La migración se aplicó en Supabase el mismo día. |
| [JOS-10] Validación y acceso a datos | ✅ PR #42, unido el 28-10. |
| [JOA-11] y [JOA-12] Pantallas de conductores | ✅ PR #43, unido el 28-10. |
| [SIM-08] Pruebas de conductores | ✅ Ejecutadas el 02-11: 14 de 14 criterios aprobados ([SIM-08](SIM-08_Pruebas_Conductores.md)). Falta abrir el PR. |
| [SIM-10] Desplegar en Vercel | Sin empezar: depende de JOS-07. |

El módulo de conductores, que era el objetivo principal de la iteración, quedó terminado y probado. Además se adelantaron tareas que no estaban en el plan: las reglas de alertas (JOA-13, PR #39) y de turnos (JOA-14, PR #40), la pantalla Mi empresa (JOA-15, PR #44) y SIM-09 (PR #45, abierto).

**Cambio de fecha de la entrega final:** en la revisión del 28-10-2026 (semana 12), la profesora indicó que la última entrega es en la **semana 15**, no en la 18. Con eso no alcanza todo lo que quedaba para las iteraciones 5 y 6 (documentos, alertas y turnos). Además, pidió vincular el conductor al vehículo y ver sus documentos dentro de la ficha del vehículo. Qué entra en la entrega final lo decide el Product Owner con el equipo: se aprobó el 03-11-2026 (ver el avance al 09-11). La fecha exacta de la semana 15 sigue **[POR CONFIRMAR]**.

### Avance al 09-11-2026

**Alcance aprobado para la entrega final** (JOA-08, sección 2; PR #50 y #52, 03-11-2026): documentos con su sección en la ficha del vehículo y del conductor, conductor asignado al vehículo (PB-24), datos de contacto de la empresa, avisos por correo en versión mínima y despliegue en Vercel. Turnos, resumen de la flota e ingresos quedan como trabajo futuro.

| Tarea | Responsable | Estado |
|---|---|---|
| [JOS-07] Cerrar ERR-01 | José | ✅ PR #51, unido el 02-11: Next.js 16.4.4 y `npm audit --omit=dev` sin vulnerabilidades. |
| [JOS-09], [JOS-10], [JOA-11] y [JOA-12] Conductores | Simón y Joaquín | ✅ PR #41 a #43, unidos el 28-10. |
| [SIM-08] Pruebas de conductores | Simón | ✅ PR #47, unido el 02-11: 14 de 14 criterios. |
| [SIM-10] Desplegar en Vercel | Simón, con José y Joaquín | En curso. Publicada en `https://micrologist-equipo09.vercel.app` con la GitHub Action (PR #54, #60, #62 y #65). Sin sesión pasan CP-SEG-11 y 9 de 9 pruebas de `aplicacion.integration.test.ts` (09-11). Faltan las comprobaciones con sesión y Lighthouse ([SIM-10](SIM-10_Despliegue_Vercel.md), sección 5). |
| [SIM-06] Sprint Backlog | Simón | Este avance; la retrospectiva de la iteración se hace al cierre, el 15-11. |

Además se terminaron tareas del alcance aprobado que no estaban en el plan del 27-10:

| Tarea | Responsable | Estado |
|---|---|---|
| Documentos (PB-11 a PB-13): validación y estado, tabla, pantallas y pruebas de integración | Joaquín | ✅ PR #48, #53, #56 y #64. |
| [PB-24] Conductor asignado al vehículo | Joaquín | ✅ PR #57. |
| [SIM-09] Fechas en hora de Chile | Simón | ✅ PR #45, unido el 02-11. |
| [SIM-11] Avisos por correo | Simón | En curso. Implementado y probado sin base de datos (PR #55). Faltan la cuenta de Resend, sus variables en Vercel y las pruebas del proceso con la base ([SIM-11](SIM-11_Alertas_por_Correo.md)). |
| [JOA-19] Validación de la entrega final y guion de la demostración | Joaquín | ✅ PR #58. |

**Pendiente para el cierre del 15-11:** las comprobaciones con sesión de SIM-10, terminar SIM-11, la revisión del PR #66 (recomendaciones de la revisión de Fase 1 y 2) y la retrospectiva de la Iteración 4 con el equipo.

### Avance al 10-11-2026

| Tarea | Responsable | Estado |
|---|---|---|
| [SIM-10] Desplegar en Vercel | Simón, con José y Joaquín | En curso. Las comprobaciones sin sesión del 09-11 quedaron registradas en SIM-10 y SIM-04 (PR #67). Faltan las comprobaciones con sesión en la versión publicada (CP-SEG-03, CP-SEG-04 y la parte de CP-FUN-13 que requiere volver a desplegar) y Lighthouse (CP-REN-01 a CP-REN-03). |
| [SIM-11] Avisos por correo | Simón, con Joaquín | En curso. El proceso ya está probado con la base de datos: CP-INT-24 a CP-INT-28 (Simón, PR #68) y CP-INT-29 a CP-INT-33 (Joaquín, PR #70). Además, un envío que falla se reintenta una vez en la misma ejecución, para no perder el aviso de "vence hoy" (Joaquín, PR #74, con CP-INT-34). Faltan la cuenta de Resend, sus variables en Vercel y un envío real (CP-FUN-27 y CP-FUN-28). |
| Recomendaciones de la revisión de Fase 1 y 2 | Simón | ✅ PR #66: las autoevaluaciones 1.1 de Simón y José en `.docx`, y `.mailmap` para que los commits de cada integrante salgan con su nombre real. |
| [SIM-06] Sprint Backlog | Simón | Avance al 09-11 (PR #69) y este avance. La retrospectiva de la iteración se hace al cierre, el 15-11. |

Otras mejoras de Joaquín unidas el 10-11:

| Cambio | PR |
|---|---|
| Las pruebas de integración corren en cada PR con PostgreSQL 17, junto con `npm audit` | #71 |
| El seed crea solo lo que falta, sin pisar los datos editados | #72 |
| Las acciones del servidor de vehículos comprueban sus argumentos | #73 |
| Node.js 24 o superior en `engines` y `@types/node` 24 | #75 |
| JOS-06 con el estado de cada módulo al 10-11 | #76 |
| Configuración del despliegue: región `cle1`, URL pública del enlace de los correos y orígenes de desarrollo por variable | #77 |

**Datos para la retrospectiva (al 10-11):** del 02-11 al 10-11 se unieron 32 PR a `main` (#45 a #77, salvo el #59), todos con *Merge commit*.

**Pendiente para el cierre del 15-11:**

- SIM-10: las comprobaciones con sesión y Lighthouse.
- SIM-11: la cuenta de Resend y un envío real. Lo necesita el paso 19 del guion de la demostración ([JOA-19](JOA-19_Guion_Entrega_Final.md)).
- SIM-04: detallar y ejecutar los casos de documentos y de la empresa (CP-FUN-23 a CP-FUN-26) y los de PB-24, para que PB-11 a PB-14 y PB-24 pasen a *Terminado* en JOA-08 (JOA-19, sección 7.2).
- La retrospectiva de la Iteración 4 con el equipo.

### Avance al 11-11-2026

| Tarea | Responsable | Estado |
|---|---|---|
| SIM-04: casos de documentos, empresa y conductor asignado | Simón | ✅ CP-FUN-23 a CP-FUN-26 y CP-FUN-33 aprobados en [SIM-12](SIM-12_Pruebas_Documentos_Empresa_y_Conductor.md) (PR #81): 23 de 23 criterios. Con eso, Joaquín pasó PB-11 a PB-14 y PB-24 a *Terminado* en JOA-08 (PR #85). Las observaciones menores se corrigieron en el PR #86, en revisión. |
| SIM-04: pruebas de rendimiento | Simón | ✅ PR #80: `npm run test:rendimiento`, con CP-REN-03 (la parte de la base) y CP-REN-04, también en la GitHub Action. Atiende lo que pidió la revisión de Fase 1 y 2 sobre los tipos de prueba. |
| [SIM-10] Desplegar en Vercel | Simón | En curso: faltan las comprobaciones con sesión y Lighthouse. |
| [SIM-11] Avisos por correo | Simón | En curso: falta la cuenta de Resend y un envío real. |
| [JOS-13] Diseño en naranja, con menú lateral, nuevo inicio de sesión y barra de color según el estado | José | ✅ PR #82 y #84. |
| [JOS-06] Manual técnico al día | José | ✅ PR #79. |
| [JOA-32] Base legal de los tipos de documento en JOA-10 | Joaquín | ✅ PR #83. |

**Pendiente para el cierre del 15-11:**

- SIM-10: las comprobaciones con sesión y Lighthouse.
- SIM-11: la cuenta de Resend y un envío real.
- Crear en el tablero las tarjetas de las tareas que no la tienen (sección 4.4) y pasar SIM-06 a *In progress* y JOA-15 a *Done*.
- La retrospectiva de la Iteración 4 con el equipo (sección 4.4).

### Avance al 15-11-2026

| Tarea | Responsable | Estado |
|---|---|---|
| SIM-12: observaciones de documentos y de la página "No encontrado" | Simón | ✅ PR #86. |
| SIM-04: estado de los 94 casos | Simón | ✅ PR #87, y al 15-11 con CP-FUN-27 y CP-FUN-28 aprobados (PR #95): 70 aprobados. |
| SIM-13: casos pendientes de la primera entrega, ERR-02 y filtros en tablet | Simón | ✅ PR #91 y #92. |
| [SIM-11] Avisos por correo | Simón, José y Joaquín | ✅ Checklist al día (Simón, PR #93), correo con el diseño de la aplicación (José, JOS-16, PR #94) y envío real con Resend en producción el 15-11-2026 (Joaquín, PR #95). Con eso, PB-15 y PB-16 pasan a *Terminado* en JOA-08 y queda terminado el alcance de la entrega final. |
| [JOS-14] Quitar `.mailmap` de la raíz | José | ✅ PR #89, como pidió la revisión del repositorio. |
| [JOS-15] Metodología justificada en la Guía 1.5 | José | ✅ PR #90. |
| [JOA-19] Guion de la demostración | Joaquín | ✅ Al día con el diseño nuevo y el correo, con D = martes 17-11-2026 y los datos de producción preparados (PR #95). Falta ensayarlo con el equipo. |
| [SIM-10] Desplegar en Vercel | Simón | En curso: faltan las comprobaciones con sesión y Lighthouse. |

**Pendiente para la demostración del 17-11:**

- Ensayar el guion completo con el equipo ([JOA-19](JOA-19_Guion_Entrega_Final.md), sección 3.5).
- SIM-10: las comprobaciones con sesión y Lighthouse.
- La retrospectiva de la Iteración 4 con el equipo (sección 4.4).

---

## 7. Iteración 5 · 16-11 al 29-11

Planificada el 19-11-2026 con el plan de trabajo para la defensa de título. Ese día se crearon en el tablero las iteraciones 5 y 6 y sus 14 tarjetas, cada una con su responsable, prioridad (P0 lo comprometido para la defensa, P1 el resto) e iteración.

La primera semana incluye la Evaluación Final de la Fase 2 (17-11-2026): los PR #96 a #112 son de esa entrega (informe, presentación, documentos al día y retrospectiva de la Iteración 4), no de estas tarjetas.

**Objetivo:** dejar lista la base de turnos (tabla, validación y acceso a datos), el resumen de la flota y la prueba con usuarios, y avanzar las pruebas pendientes en producción.

| Orden | Tarea | Responsable | Prioridad | Talla | Depende de |
|---|---|---|---|---|---|
| 1 | [JOS-19] Tabla de turnos: migración con índices y RLS, y turnos de ejemplo en el seed | José | P0 | M | — |
| 2 | [JOA-50] Reglas del resumen de la flota (PB-20) | Joaquín | P1 | S | — |
| 3 | [SIM-14] Casos de prueba de turnos y del resumen en SIM-04 (CP-FUN-29 a 32) | Simón | P0 | S | JOA-50, para el resumen |
| 4 | [SIM-16] Prueba con usuarios (CP-USA-01 y 02) | Simón, con Joaquín | P0 | M | — |
| 5 | [JOA-51] Validación de turnos (Zod y pruebas unitarias) | Joaquín | P0 | M | — |
| 6 | [JOS-20] Acceso a datos de turnos y pruebas de integración | José | P0 | L | JOS-19 |
| 7 | [JOS-21] Resumen de la flota (pantalla de inicio) | José | P1 | L | JOA-50 |
| 8 | [SIM-17] Pruebas pendientes en producción: con sesión, Lighthouse, Outlook, otros navegadores y un teléfono real | Simón | P1 | L | — |
| — | [SIM-18] Planificación de las iteraciones 5 y 6, y sus retrospectivas | Simón | P1 | S | — |

Se aplican las acciones de mejora 8 a 10 (sección 5): crear la tarjeta antes de abrir el PR, configurar lo externo en la primera semana y revisar los PR cada día.

**Tallas.** No se estimaron al planificar, el 19-11. Se completaron el 03-12 con este criterio: **XS**, un cambio menor en un documento; **S**, hasta unas 200 líneas o un documento; **M**, hasta unas 500 líneas o un trabajo de varias sesiones; **L**, hasta unas 1.000 líneas o más de 8 archivos; **XL**, más que eso. Las tarjetas terminadas se midieron por su PR (por ejemplo, JOS-20: 8 archivos y 780 líneas; JOA-50: 167 líneas); las que siguen abiertas se estimaron con el mismo criterio. El equipo las revisa en el PR **[POR CONFIRMAR]**.

**Al cierre (29-11):** terminadas JOS-19 (#119), JOA-50 (#117), JOA-51 (#118), JOS-20 (#121) y JOS-21 (#122). SIM-18 avanzó con la planificación (#113), y la retrospectiva quedó en la sección 4.5. SIM-14, SIM-16 y SIM-17 pasan a la Iteración 6 (sección 8). Además se adelantaron JOA-52, JOS-22 y JOA-53, y JOA-55 cerró ERR-03.

---

## 8. Iteración 6 · 30-11 al 13-12

**Objetivo:** terminar turnos con sus pantallas, probar turnos y el resumen con las dos empresas ficticias, dejar la documentación al día y preparar la defensa de título.

| Orden | Tarea | Responsable | Prioridad | Talla | Depende de |
|---|---|---|---|---|---|
| 1 | [JOA-52] Pantallas de turnos: vista del día, crear, editar y anular, filtros y avisos | Joaquín | P0 | L | JOA-51 y JOS-20 |
| 2 | [SIM-15] Probar turnos y el resumen con las dos empresas ficticias | Simón | P0 | M | JOA-52, JOS-21 y SIM-14 |
| 3 | [JOS-22] Documentación técnica al día (JOS-05 y JOS-06), con Docker como entorno de desarrollo | José | P1 | S | JOS-19 a JOS-21 |
| 4 | [JOA-53] Producto al día: retroalimentación de la comisión en JOA-08, pregunta de Docker en JOA-19, y JOA-04 y JOA-08 actualizados | Joaquín | P1 | S | SIM-16 |
| 5 | [JOA-54] Guion y presentación de la defensa, con ensayo de los tres | Joaquín, con los tres | P0 | M | Todo lo anterior |
| — | [SIM-14] Casos de prueba de turnos y del resumen (viene de la Iteración 5) | Simón | P0 | S | JOA-50 |
| — | [SIM-16] Prueba con usuarios (viene de la Iteración 5) | Simón, con Joaquín | P0 | M | — |
| — | [SIM-17] Pruebas pendientes en producción (viene de la Iteración 5) | Simón | P1 | L | — |
| — | [SIM-18] Retrospectivas de las iteraciones 5 y 6 | Simón | P1 | S | — |

Las tallas siguen el criterio de la sección 7.

**Estado al 03-12-2026:**

| Tarea | Estado |
|---|---|
| [JOA-52], [JOS-22] y [JOA-53] | ✅ Adelantadas en la Iteración 5 (#123, #124, #120 y #125). JOA-53 sumó el tipo de prueba en el nombre de los archivos (#126, 02-12). |
| [JOS-23] Metodología de la Guía 1.5 (fuera del plan) | ✅ #127, 02-12. |
| [SIM-14] Casos de prueba de turnos y del resumen | Detallados el 03-12 en SIM-04: CP-FUN-29 a 32, CP-SEG-15 y CP-COM-06. En revisión. |
| [SIM-18] Retrospectiva de la Iteración 5 | Datos, temas y propuesta en la sección 4.5. Falta confirmarla con el equipo. |
| [SIM-15], [SIM-16], [SIM-17] y [JOA-54] | Pendientes. SIM-15 necesita los casos de SIM-14. |

**Estado al 06-12-2026:**

| Tarea | Estado |
|---|---|
| [SIM-14] Casos de prueba de turnos y del resumen | ✅ #128, 03-12. |
| [SIM-15] Probar turnos y el resumen | ✅ #129, 03-12: 25 de 25 criterios aprobados. |
| [SIM-17] Pruebas pendientes en producción | ✅ #132, #133, #135, #137, #141, #146, #150 y #155: CP-REN-01 a 04 y 06, CP-USA-03, CP-COM-04 (con Chrome en un Android real) y CP-COM-05 aprobados. La disponibilidad de un mes (CP-REN-05) no es parte de SIM-17: se anota en SIM-04 antes de la defensa. |
| [SIM-16] Prueba con usuarios | Preparada (#131, 03-12); faltan las 4 sesiones, que hará Joaquín. Antes, JOS-37 corrige el formulario de vehículos. |
| [SIM-18] Retrospectiva de la Iteración 5 | Datos y propuesta en la sección 4.5 (#130). Falta confirmarla con el equipo. |
| [JOA-54] Guion y presentación de la defensa | Pendiente. |
| Fuera del plan | Diario de la Fase 3 (JOS-24, #134); fallas de la base con la sesión iniciada y sesión vencida (#140); diseño nuevo de Inicio y conductores (JOS-25, #136) y panel crema (JOS-26, #138); script de 100 vehículos para CP-REN-03 (JOS-27, #139); cierre de sesión tras 40 minutos sin uso (JOS-28, #143 y #144); módulo de ingresos (JOA-56, #142), con sus pruebas (JOS-29, #145) y observaciones (JOS-31, #147); ruta de salud para el monitor (JOS-32, #148); documentos al día (JOS-33, #149, y JOS-36, #152); y manual de usuario (JOS-35, #151). |

Con esto, SIM-04 queda en 94 de 98 casos aprobados. Quedan CP-USA-01 y 02 (SIM-16), CP-REN-05 parcial y CP-REN-07, que debe hacer otro integrante.

**Si falta tiempo** (la fecha de la defensa está **[POR CONFIRMAR]** con la profesora): primero se sacan los filtros por vehículo y por conductor de turnos; después, el resumen de la flota (JOS-21). Turnos y la prueba con usuarios no se recortan, porque son lo comprometido para la defensa de título (JOA-08, sección 2). Ingresos (PB-21 a PB-23) queda fuera, salvo que la comisión lo pida.

---

## 9. Cómo se mantiene

- **Al inicio de cada iteración:** se agrega su Sprint Backlog en la sección 3, con tareas, responsables, ítems del backlog y objetivo.
- **Al cierre de cada iteración:** se completan los datos, se hace la retrospectiva con el equipo y se actualiza la sección 5.
- **Quién:** Simón, como Scrum Master; los cambios se proponen en un PR que revisa otro integrante.

### Registro de cambios

| Fecha | Cambio |
|---|---|
| 21-10-2026 | Primera versión: Sprint Backlog de las iteraciones 1, 2 y 3, y datos y temas para sus retrospectivas. |
| 28-10-2026 | Retrospectivas de las iteraciones 1 a 3 (reunión del 27-10-2026), acciones de mejora aceptadas y planificación de la Iteración 4. |
| 02-11-2026 | Cierre de la Iteración 3, avance de la Iteración 4 y entrega final en la semana 15. |
| 09-11-2026 | Avance de la Iteración 4 al 09-11 y alcance aprobado de la entrega final. |
| 10-11-2026 | Avance de la Iteración 4 al 10-11: PR #66 a #75 y datos para la retrospectiva. |
| 11-11-2026 | Avance de la Iteración 4 al 11-11 (PR #79 a #86), fila de la Iteración 4 en el resumen, y datos y temas para su retrospectiva (sección 4.4). |
| 15-11-2026 | Avance de la Iteración 4 al 15-11 (PR #86 a #95): avisos por correo terminados con un envío real y guion de la demostración del 17-11. |
| 16-11-2026 | Cierre de la Iteración 4: datos al 15-11, retrospectiva (sección 4.4) y acciones de mejora 8 a 10. |
| 20-11-2026 | Planificación de las iteraciones 5 (16-11 al 29-11) y 6 (30-11 al 13-12) para la defensa de título, con las 14 tarjetas del tablero (secciones 7 y 8); iteraciones 5 y 6 en el resumen y en la sección 1. |
| 03-12-2026 | Cierre de la Iteración 5: datos, temas y propuesta de retrospectiva (sección 4.5), acciones 11 a 13 propuestas (sección 5), tallas de las iteraciones 5 y 6, y SIM-14, SIM-16 y SIM-17 pasan a la Iteración 6 (secciones 7 y 8). |
| 06-12-2026 | Estado de la Iteración 6 al 06-12 (sección 8): SIM-14 y SIM-15 terminadas, SIM-17 casi terminada, SIM-16 y JOA-54 pendientes, y lo hecho fuera del plan (PR #128 a #152). |

---

## 10. Checklist de SIM-06

- [x] Iteraciones y fechas tomadas del tablero (sección 1).
- [x] Sprint Backlog de las iteraciones 1, 2 y 3, con tareas, responsables, ítems del backlog y PR (sección 3).
- [x] Datos medibles y temas propuestos para cada retrospectiva (sección 4).
- [x] Retrospectivas de las iteraciones 1 y 2 completadas con el equipo (sección 4).
- [x] Acciones de mejora aceptadas, con responsable y fecha (sección 5).
- [x] Retrospectiva de la Iteración 3 al cierre, hecha el 27-10.
- [x] Planificación de la Iteración 4 (sección 6).
- [x] Avance de la Iteración 4 al 02-11-2026 (sección 6).
- [x] Avance de la Iteración 4 al 09-11, al 10-11 y al 11-11-2026 (sección 6).
- [x] Datos medibles y temas propuestos para la retrospectiva de la Iteración 4 (sección 4.4).
- [x] Retrospectiva de la Iteración 4 al cierre, hecha el 16-11.
- [x] Planificación de las iteraciones 5 y 6 (secciones 7 y 8), con sus tarjetas en el tablero.
- [x] Tallas de las tarjetas de las iteraciones 5 y 6 (secciones 7 y 8).
- [x] Datos, temas y propuesta de retrospectiva de la Iteración 5 (sección 4.5).
- [ ] Tallas y retrospectiva de la Iteración 5 confirmadas por el equipo.
- [ ] Retrospectiva de la Iteración 6 al cierre, el 13-12.
- [x] Revisión de Joaquín y José en el PR.
