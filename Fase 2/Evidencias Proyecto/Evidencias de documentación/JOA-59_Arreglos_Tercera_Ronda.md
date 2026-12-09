# JOA-59 · Arreglos de la tercera ronda de la prueba con usuarios

| | |
|---|---|
| **Tarea** | [JOA-59] Arreglos pedidos en la tercera ronda de SIM-16 |
| **Responsable** | Joaquín Orellana (Product Owner) |
| **Revisión** | José Vargas (código) y Simón Jofré (pruebas) |
| **Estado** | Construido en un PR aparte, sin migración. Casos CP-FUN-47 y CP-FUN-48 pendientes |
| **Fecha** | 09-12-2026 |

Sale de la tercera ronda de la [prueba con usuarios](SIM-16_Prueba_con_Usuarios.md) (sección 3). Los arreglos se hicieron en el orden de prioridad que acordó el equipo. Ninguno necesita tablas ni columnas nuevas.

---

## 1. Qué cambia

| # | Observación | Cambio |
|---|---|---|
| 1 | Usuario 1: no hay a quién escribir; "olvidé mi contraseña" lo manda al administrador | El inicio de sesión muestra el correo de soporte, **contacto@micrologist.cl**, para pedir una cuenta o restablecer la contraseña. También aparece en el mensaje de una cuenta sin empresa. |
| 2 | Usuario 2: no se ve qué documentos faltan (un vehículo sin revisión técnica no aparecía en ninguna parte) | Nueva pantalla **Documentos que faltan** (`/documentos/faltantes`): vehículos que no están inactivos sin revisión técnica, SOAP o permiso de circulación, y conductores activos sin licencia. Un aviso ámbar en Inicio y en Documentos dice cuántos son y lleva a la lista. Cada faltante tiene un botón que abre el formulario con el vehículo o conductor y el tipo ya elegidos. |
| 3 | El aviso del turno con documentos vencidos parecía un error | Ahora dice "<quién> tendrá documentos vencidos el día del turno (09-12-2026). Puedes asignarlo, pero revisa sus documentos antes de que salga." |
| 4 | Usuario 2: con errores en la planilla, el botón desactivado no decía qué hacer, y no se podían cargar las filas buenas | El botón dice "Corrige N filas para registrar todo". Al lado aparece "Registrar solo las N filas correctas", que registra las buenas y avisa cuántas quedaron fuera. |
| 5 | Usuario 3: la ayuda del estado del vehículo siempre hablaba de "En mantención" | La ayuda cambia con el estado elegido: "Activo: …", "En mantención: …" o "Inactivo: …". |
| 6 | Usuarios 1 y 4: datos de ejemplo poco serios en producción | No es código: José o Joaquín los limpian en la Empresa A de producción y desactivan SIMU-01 a SIMU-04 (SIM-16, sección 6). |
| 7 | Usuario 2: 130 conductores uno por uno | **Cargar desde Excel** en Conductores, igual que la de vehículos (`/conductores/importar`). |

## 2. Reglas de la carga de conductores

| Regla | Decisión |
|---|---|
| Columnas | Obligatorias: Nombre, RUT y Teléfono. Opcional: Correo. Se aceptan nombres comunes ("RUN", "Celular", "Nombre completo", "E-mail"). Hay una plantilla para descargar. |
| Validación | Cada fila se valida con las reglas del formulario del conductor (JOA-09): nombre y apellido, RUT con dígito verificador, teléfono de 9 dígitos y correo válido si viene. |
| Repetidos | Un RUT repetido en la planilla o que la empresa ya tiene es un error de esa fila. Si el conductor existente está desactivado, se avisa que se reactive desde su ficha. |
| Registro | Igual que los vehículos (JOA-57): todos juntos si todas las filas están bien, o solo las correctas si el usuario lo elige. Entran activos. |
| Límite y empresa | Hasta 500 por carga, en la empresa de la sesión. |

## 3. Criterios de aceptación

1. El inicio de sesión muestra contacto@micrologist.cl como enlace de correo.
2. Con un vehículo activo sin SOAP y un conductor activo sin licencia, Inicio y Documentos muestran el aviso "1 vehículo y 1 conductor sin documentos obligatorios registrados", y la lista ofrece "+ SOAP" y "+ Licencia de conducir". Un vehículo inactivo o un conductor desactivado no aparecen.
3. "+ SOAP" abre el formulario con el vehículo y el tipo ya elegidos.
4. Una planilla de conductores correcta registra todos; una con 1 fila con error muestra "Corrige 1 fila para registrar todo" y "Registrar solo las N filas correctas", y al elegir esta última el listado dice cuántos se registraron y cuántas filas quedaron fuera.
5. Elegir "Inactivo" en el formulario del vehículo cambia la ayuda a "Inactivo: …".

Pruebas automáticas: `tests/importar-conductores.test.ts` y `tests/integracion/faltantes.integration.test.ts`.
