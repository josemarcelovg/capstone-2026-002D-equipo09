# JOA-56 · Campos y reglas del módulo de ingresos

| | |
|---|---|
| **Tarea** | [JOA-56] Definir campos y reglas del módulo de ingresos y construirlo |
| **Responsable** | Joaquín Orellana (Product Owner) |
| **Revisión** | José Vargas (modelo de datos) y Simón Jofré (implementación y pruebas) |
| **Estado** | **Retirado el 09-12-2026 (JOA-60, PR #161):** el equipo decidió quitar el módulo de la aplicación (pantallas, menú, opción en Mi empresa y pruebas). La tabla `ingreso` y la columna `empresa.modulo_ingresos` quedan en la base, sin uso, para no perder datos ni sumar una migración. Antes: terminado, en producción desde el 06-12-2026 (PR #142). Aprobó sus 8 criterios en [JOS-29](JOS-29_Pruebas_Modulo_Ingresos.md) y sus dos observaciones se corrigieron en JOS-31 (PR #147) |
| **Fecha** | 06-12-2026 |

Este documento fija las reglas de los ítems opcionales **PB-21**, **PB-22** y **PB-23** del [Product Backlog](JOA-08_Product_Backlog.md) y cierra sus **[POR CONFIRMAR]** y los de la tabla `ingreso` del [modelo de datos](JOS-04_Modelo_de_Datos.md) (secciones 3.8 y 6), con las propuestas que ya estaban en JOS-04. Sigue el mismo formato que [JOA-14](JOA-14_Reglas_Modulo_Turnos.md).

---

## 1. Alcance

> Registrar lo que recauda la operación, corregirlo o anularlo, y ver el total de un período, solo en las empresas que activen el módulo.

Incluye:

- Activar y desactivar el módulo desde "Mi empresa".
- Registrar, editar y anular un ingreso.
- Ver los ingresos de un período con su total y un filtro por vehículo.
- Separación de datos entre empresas, con las mismas reglas de JOA-01 (sección 2.4).

Fuera de este módulo (JOA-08, PB-23 criterio 3): pagos, facturación, gastos, márgenes, gráficos y reportes avanzados.

---

## 2. Decisiones

| Tema | Decisión | Por qué |
|---|---|---|
| Módulo por defecto | **Desactivado.** Columna `empresa.modulo_ingresos`, `false` por defecto. | Es opcional: una empresa que no lo usa no ve nada nuevo. |
| Módulo desactivado | "Ingresos" no aparece en el menú y `/ingresos`, `/ingresos/nuevo` y la ficha de un ingreso responden "No encontrado" (404). Las acciones no guardan nada. | PB-21, criterio 2. |
| Desactivar | No borra ni anula los ingresos. Al activarlo de nuevo vuelven a verse. Se pide confirmación. | PB-21, criterio 3. |
| A qué se asocia | **Vehículo opcional y descripción libre** (hasta 200 caracteres). | Sirve para la recaudación diaria de un vehículo (transporte urbano) y para el ingreso de un servicio sin vehículo fijo (turismo y viajes particulares), sin una tabla de servicios (PB-22, criterio 2). |
| Vehículos que se pueden elegir | Todos los de la empresa, también los inactivos o en mantención, marcados en la lista. | Un ingreso puede ser de antes de que el vehículo saliera de la flota. |
| Monto | Pesos chilenos, entero, mayor que cero y hasta $999.999.999. Se acepta con o sin puntos y con signo peso (`150000`, `150.000`, `$150.000`). La base lo revisa con `CHECK (monto > 0)`. | PB-22, criterio 3. |
| Fecha | Obligatoria; hoy o una fecha pasada, nunca futura. | Se registra lo que ya se recaudó. |
| Corregir y anular | Un ingreso no anulado se edita (también si es de una fecha pasada) o se anula. **Anular en vez de borrar**, como los turnos. Un ingreso anulado no se edita ni se vuelve a anular. | PB-22, criterio 4. |
| Período | Por defecto, el mes en curso hasta hoy. Se elige "Desde" y "Hasta", de hasta 366 días. | PB-23, criterio 1, sin que la lista crezca sin límite. |
| Total | Suma los ingresos no anulados del período. Los anulados se muestran tachados y no suman. | PB-23, criterio 1. |

---

## 3. Pantallas

### 3.1 "Mi empresa"

Una sección "Módulo de ingresos" con su estado ("Activado" o "Desactivado") y el botón "Activar" o "Desactivar".

### 3.2 "Ingresos" (`/ingresos`)

Filtros "Desde", "Hasta" y "Filtrar por vehículo"; el total del período con la cantidad de ingresos; y la lista, con los más recientes primero: fecha, patente si tiene, descripción, monto y "Editar".

### 3.3 Registrar, editar y anular

Formulario con fecha, monto, vehículo (opcional) y descripción (opcional). En la ficha de un ingreso, "Anular ingreso" pide confirmación: "¿Anular el ingreso de $150.000 del 05-12-2026 (BBCD-12)? No se borra y deja de sumar en el total."

---

## 4. Mensajes

| Cuándo | Mensaje |
|---|---|
| Registrar | "Ingreso registrado correctamente." |
| Editar | "Los cambios del ingreso se guardaron." |
| Anular | "Ingreso anulado." |
| Abrir o modificar un ingreso anulado | "Este ingreso está anulado y ya no se puede modificar." |
| Monto vacío | "Ingresa el monto." |
| Monto no válido | "El monto debe ser un número entero mayor que cero, sin decimales." |
| Monto muy alto | "El monto puede ser de hasta $999.999.999." |
| Fecha vacía o que no existe | "Selecciona la fecha del ingreso." |
| Fecha futura | "La fecha no puede ser posterior a hoy." |
| Vehículo que no es de la empresa | "Selecciona un vehículo de la lista." |
| Período no válido | "Revisa las fechas del período.", "La fecha "Desde" no puede ser posterior a "Hasta"." o "El período puede abarcar hasta un año.", y se muestra el mes en curso. |
| Período sin ingresos | "No hay ingresos en este período" y el botón "Registrar ingreso". |
| Activar y desactivar | "Módulo de ingresos activado. Lo encuentras en el menú, en "Ingresos"." y "Módulo de ingresos desactivado. Los ingresos registrados se mantienen." |

---

## 5. Criterios de aceptación

1. Una empresa nueva tiene el módulo desactivado, y se activa y desactiva desde "Mi empresa" (PB-21).
2. Con el módulo desactivado, "Ingresos" no está en el menú y sus pantallas responden "No encontrado" (PB-21).
3. Desactivarlo y activarlo de nuevo no borra ni cambia los ingresos (PB-21).
4. Se registra un ingreso con fecha y monto, con o sin vehículo y descripción (PB-22).
5. Un monto vacío, cero, negativo, con decimales o mayor que $999.999.999, y una fecha futura, se rechazan con su mensaje y no se guarda nada (PB-22).
6. Un ingreso se corrige o se anula; anulado, no se borra, no suma y ya no se modifica (PB-22).
7. El listado muestra los ingresos del período elegido con su total y se filtra por vehículo (PB-23).
8. Una empresa no ve, no edita ni anula los ingresos de otra, ni usa sus vehículos; un `empresa_id` distinto en la solicitud no cambia la empresa (RNF-SEG-02 y 03).

---

## 6. Implementación

- Migración `20261206120000_ingresos`: tabla `ingreso` con `empresa_id`, FK compuesta al vehículo, `CHECK (monto > 0)`, índice `(empresa_id, fecha)` y RLS; columna `empresa.modulo_ingresos`.
- `src/lib/ingresos.ts` (reglas y validación con Zod), `src/lib/ingresos-datos.ts` (acceso a datos, siempre filtrado por empresa) y `src/lib/ingresos-sesion.ts` (empresa de la sesión y módulo activo).
- Pantallas en `src/app/ingresos` y la sección del módulo en `src/app/empresa`.
- Pruebas: `tests/ingresos.test.ts` (16 unitarias) y `tests/integracion/ingresos.integration.test.ts` (7 con la base de datos, una por criterio y una de separación entre empresas).
- Casos manuales: CP-FUN-40 a 42 y CP-SEG-16 en [SIM-04](SIM-04_Plan_de_Pruebas.md).
