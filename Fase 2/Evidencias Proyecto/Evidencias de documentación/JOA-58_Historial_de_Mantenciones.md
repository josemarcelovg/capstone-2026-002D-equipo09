# JOA-58 · Historial de mantenciones por vehículo

| | |
|---|---|
| **Tarea** | [JOA-58] Historial de mantenciones con próxima mantención por fecha o kilómetros |
| **Responsable** | Joaquín Orellana (Product Owner) |
| **Revisión** | José Vargas (modelo de datos y migración) y Simón Jofré (pruebas) |
| **Estado** | Construido en un PR aparte con la migración `20261209032000_mantenciones`. Casos CP-FUN-45, CP-FUN-46 y CP-SEG-18 pendientes |
| **Fecha** | 09-12-2026 |

Sale de la [prueba con usuarios](SIM-16_Prueba_con_Usuarios.md). El Usuario 3, dueño de 30 minibuses, dijo que no las dos veces: "Fácil, pero no me resuelve las mantenciones". Hasta ahora "En mantención" era solo un estado. No había historial por patente ni aviso de la próxima mantención por kilómetro. El Usuario 1 también pidió ver "la plata": aquí queda lo gastado en mantenciones por vehículo. El modelo está en [JOS-04](JOS-04_Modelo_de_Datos.md), sección 3.8.1.

---

## 1. Qué hace

- En la ficha de cada vehículo hay una sección **Mantenciones**: la próxima mantención, lo gastado y el historial, de la más reciente a la más antigua.
- **Registrar mantención** abre un formulario con fecha, tipo (preventiva o correctiva), qué se hizo, kilómetros, costo y taller. Opcionalmente se anota la **próxima mantención** por fecha, por kilómetros o por ambas.
- En **Inicio** aparece "Mantenciones por hacer" con los vehículos cuya próxima mantención está **atrasada** o toca **pronto**. Cada uno lleva a su ficha.

## 2. Reglas

| Regla | Decisión |
|---|---|
| Obligatorios | Fecha, tipo y qué se hizo (3 a 300 caracteres). |
| Fecha | No puede ser posterior a hoy ni de más de 10 años atrás. |
| Kilómetros y costo | Opcionales. Se aceptan "125.000", "125000 km" o "$180.000". Son enteros de 0 o más. |
| Próxima fecha | Opcional. Debe ser posterior a la fecha de la mantención y como máximo 5 años después. |
| Próximos kilómetros | Opcional. Si se anotaron los kilómetros de esta, deben ser más que esos. |
| Cuál es la próxima | La que se anotó en la última mantención (por fecha) que no está anulada y que tiene próxima fecha o kilómetros. Una mantención nueva reprograma la anterior. |
| Kilómetros actuales | No hay odómetro en línea: se usan los kilómetros más altos anotados en las mantenciones del vehículo. |
| Atrasada | Pasó la fecha, o los kilómetros anotados ya alcanzaron los de la próxima. |
| Pronto | Faltan 15 días o menos, o 1.000 km o menos. |
| Inicio | Solo vehículos que no están inactivos. Primero las atrasadas y después por fecha. |
| Corregir | No se edita ni se borra: se **anula** con confirmación y se registra de nuevo. Una anulada se ve tachada y no cuenta para la próxima ni para lo gastado. |
| Vehículo inactivo | Se ve su historial, pero no se registran mantenciones nuevas. |
| Empresa | Todo se filtra por la empresa de la sesión. La base exige que el vehículo sea de la misma empresa (FK compuesta). |

## 3. Criterios de aceptación

1. Registrar una mantención con solo lo obligatorio la muestra en la ficha con "Mantención registrada."
2. Fecha futura, sin tipo, descripción corta, próxima fecha anterior y próximos kilómetros menores muestran el error en su campo y no guardan.
3. Con una próxima fecha a 15 días o menos o a 1.000 km o menos, la ficha dice "Mantención próxima" y el vehículo aparece en Inicio como "Pronto". Si ya pasó, dice "Atrasada".
4. Una mantención nueva con una próxima fecha lejana saca al vehículo de Inicio.
5. Anular pide confirmación. La mantención queda tachada y deja de contar en lo gastado y en la próxima.
6. Un vehículo inactivo no aparece en Inicio y su ficha no ofrece registrar mantenciones.
7. Con la Empresa B no se puede registrar, ver ni anular una mantención de un vehículo de la Empresa A (por dirección o llamando la acción).

## 4. Antes de unir el PR

La migración agrega la tabla `mantencion` y el tipo `tipo_mantencion`. Por ERR-05, se aplica en producción con `npm run db:deploy` **antes** de unir el PR, y se anota en el PR.

## 5. Fuera de alcance

Que el conductor reporte fallas desde el celular, un odómetro por GPS, los repuestos y el combustible. Quedan como evolución futura.
