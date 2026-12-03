# SIM-16 · Prueba con usuarios

| | |
|---|---|
| **Tarea** | [SIM-16] Prueba con usuarios (CP-USA-01 y CP-USA-02) |
| **Responsable** | Simón Jofré (Scrum Master), con Joaquín Orellana |
| **Revisión** | José Vargas y Joaquín Orellana |
| **Estado** | Preparada: faltan las 4 sesiones |
| **Fecha** | 03-12-2026 |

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
| Usuario 1 | — | — | — | — | — | — | — | — |
| Usuario 2 | — | — | — | — | — | — | — | — |
| Usuario 3 | — | — | — | — | — | — | — | — |
| Usuario 4 | — | — | — | — | — | — | — | — |

---

## 4. Resultado

| Caso | Meta | Resultado | Estado |
|---|---|---|---|
| CP-USA-01 | Registrar el vehículo sin ayuda en menos de 2 minutos **[POR CONFIRMAR]** | — | ⏳ Pendiente |
| CP-USA-02 | Al menos 3 de 4 dicen que sí **[POR CONFIRMAR]** | — | ⏳ Pendiente |

---

## 5. Datos que deja la prueba

Los vehículos SIMU-01 a SIMU-04 quedan en la Empresa A de producción. Como la aplicación no elimina vehículos, al terminar se desactivan desde su ficha, para que no se mezclen con los datos de la demostración.

---

## 6. Checklist de SIM-16

- [x] Pasos de la prueba y hoja de la tarea (secciones 1 y 2).
- [ ] Sesiones con los 4 usuarios (sección 3).
- [ ] Resultado de CP-USA-01 y CP-USA-02 (sección 4), también en SIM-04 (secciones 6.4 y 9).
- [ ] Vehículos SIMU-01 a SIMU-04 desactivados (sección 5).
- [ ] Revisión de José y Joaquín en el PR.
