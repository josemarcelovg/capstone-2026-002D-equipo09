# SIM-16 · Prueba con usuarios

| | |
|---|---|
| **Tarea** | [SIM-16] Prueba con usuarios (CP-USA-01 y CP-USA-02) |
| **Responsable** | Simón Jofré (Scrum Master), con Joaquín Orellana |
| **Revisión** | José Vargas y Joaquín Orellana |
| **Estado** | Primera ronda hecha el 06-12-2026 (recorrido libre y opinión). Falta la tarea cronometrada de CP-USA-01 |
| **Fecha** | 03-12-2026 · actualizado el 06-12-2026 (primera ronda) |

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

---

## 4. Resultado

| Caso | Meta | Resultado | Estado |
|---|---|---|---|
| CP-USA-01 | Registrar el vehículo sin ayuda en menos de 2 minutos | No medido: en la primera ronda las personas recorrieron la aplicación libremente, sin la hoja de la tarea ni cronómetro | ⏳ Pendiente: se hace en una segunda sesión con las mismas personas |
| CP-USA-02 | Al menos 3 de 4 dicen que sí | 1 sí con condiciones, 2 tal vez y 1 no (primera ronda, 06-12-2026). Ninguno la pagaría hoy | ❌ No aprobado en la primera ronda. Se vuelve a preguntar al terminar la tarea de CP-USA-01, después de las mejoras de la sección 5 |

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

**Quedan como evolución futura:** adjuntar el PDF o la foto de cada documento, carga masiva por CSV, conductor con acceso desde el celular (chequeo de salida, marca de inicio y término), historial de mantención por patente y por kilómetro, GPS, servicios con cliente y hora, costos y combustible, y control de recaudación contra boletos.

---

## 6. Datos que deja la prueba

Los vehículos SIMU-01 a SIMU-04 quedan en la Empresa A de producción. Como la aplicación no elimina vehículos, al terminar se desactivan desde su ficha, para que no se mezclen con los datos de la demostración.

---

## 7. Checklist de SIM-16

- [x] Pasos de la prueba y hoja de la tarea (secciones 1 y 2).
- [x] Primera ronda con los 4 usuarios: recorrido libre y opinión (sección 3), 06-12-2026.
- [ ] Segunda sesión con la tarea cronometrada de CP-USA-01 y la pregunta de CP-USA-02.
- [ ] Resultado de CP-USA-01 y CP-USA-02 (sección 4), también en SIM-04 (secciones 6.4 y 9).
- [ ] Vehículos SIMU-01 a SIMU-04 desactivados (sección 6).
- [ ] Revisión de José y Joaquín en el PR.
