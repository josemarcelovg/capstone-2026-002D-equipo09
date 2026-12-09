# JOA-57 · Carga masiva de vehículos y reporte para clientes

| | |
|---|---|
| **Tarea** | [JOA-57] Carga masiva de vehículos desde Excel y reporte de documentos por vehículo |
| **Responsable** | Joaquín Orellana (Product Owner) |
| **Revisión** | José Vargas (código) y Simón Jofré (pruebas) |
| **Estado** | Construido en un PR aparte, sin cambios en la base de datos. Casos CP-FUN-43, CP-FUN-44 y CP-SEG-17 pendientes |
| **Fecha** | 09-12-2026 |

Estas dos funciones salen de la [prueba con usuarios](SIM-16_Prueba_con_Usuarios.md). En las dos rondas, ninguno de los cuatro dijo que sí a "¿la usarías?" (CP-USA-02), y lo que más se repitió fue cargar la flota sin escribir vehículo por vehículo (Usuarios 1 y 2) y poder mostrarle a un cliente que los documentos están al día (Usuarios 2 y 4). Ninguna necesita tablas ni columnas nuevas.

---

## 1. Carga masiva de vehículos

**Dónde:** Vehículos › "Cargar desde Excel" (`/vehiculos/importar`).

| Regla | Decisión |
|---|---|
| Cómo entra la planilla | Se copian las filas en Excel y se pegan, o se elige un archivo CSV. Se reconocen tabulaciones (lo copiado), punto y coma y coma. Un CSV guardado por Excel en Windows-1252 también se lee bien. |
| Columnas | La primera fila trae los títulos. Obligatorias: Patente, Tipo, Marca, Modelo, Año y Capacidad de pasajeros. Opcionales: Número interno, Color y Observaciones. El orden no importa, ni las mayúsculas o tildes, y se aceptan nombres comunes ("PPU", "Asientos", "N° interno"). Hay una plantilla para descargar. |
| Validación | Cada fila se valida con las mismas reglas del formulario (JOS-37). El tipo acepta el nombre que se ve en pantalla (Bus, Minibús, Van, Furgón, Automóvil, Otro) y "Bus urbano" o "interurbano" como bus. "19 pasajeros" o "2.022" se leen como número. |
| Repetidas | Una patente repetida dentro de la planilla o que la empresa ya tiene registrada es un error de esa fila. |
| Todo o nada | Se muestra cada fila con "Bien" o con sus errores y su número de fila en la planilla. Por defecto solo se registra si todas están bien, y entonces se guardan todas juntas. Si algo falla, no se guarda ninguna. Desde la tercera ronda ([JOA-59](JOA-59_Arreglos_Tercera_Ronda.md)), con errores el botón dice "Corrige N filas para registrar todo" y se puede elegir "Registrar solo las N filas correctas"; el listado avisa cuántas quedaron fuera. |
| Límite | Hasta 500 vehículos por carga. |
| Lo que no carga | Los vehículos entran como activos y sin conductor. Conductores y documentos se agregan después en la ficha. |
| Empresa | Los vehículos quedan en la empresa de la sesión. La revisión de patentes repetidas solo mira esa empresa. |

## 2. Reporte de documentos para clientes

**Dónde:** ficha del vehículo › "Reporte para clientes" (`/vehiculos/[id]/reporte`).

| Regla | Decisión |
|---|---|
| Contenido | Nombre y RUT de la empresa, fecha, datos del vehículo, sus documentos, el conductor asignado y sus documentos, cada uno con su estado a la fecha (vigente, por vencer o vencido). |
| Obligatorios | Para el vehículo se esperan la revisión técnica, el SOAP y el permiso de circulación, y para el conductor la licencia. Si falta uno, aparece como "No registrado". |
| Resumen | Arriba, en verde, "Documentación al día" si no hay vencidos ni faltantes. Si no, en rojo, cuántos están vencidos y cuántos faltan. Los por vencer se mencionan, pero no lo dejan en rojo. |
| PDF | Botón "Imprimir". En el diálogo se elige "Guardar como PDF". Al imprimir no salen el menú ni los botones. |
| Aclaración | El pie dice que el reporte se generó con los datos que registró la empresa y que no reemplaza los documentos originales. |
| Empresa | Solo se abre el reporte de un vehículo de la empresa de la sesión. Uno de otra empresa responde "No encontrado". |

## 3. Criterios de aceptación

1. Pegar 4 filas correctas copiadas desde Excel muestra "4 vehículos listos" y, al registrar, "Se registraron 4 vehículos." en el listado.
2. Una fila con un tipo desconocido, una patente repetida en la planilla y una ya registrada muestran cada una su error y su número de fila. El botón queda desactivado y no se guarda nada.
3. Un CSV con punto y coma guardado desde Excel, con tildes, se lee igual que lo pegado.
4. Una planilla sin los títulos obligatorios dice cuáles faltan.
5. El reporte de un vehículo con todo vigente dice "Documentación al día". Con un documento vencido o un obligatorio sin registrar, lo dice en rojo.
6. El reporte se imprime o guarda en PDF sin el menú ni los botones.
7. El reporte de un vehículo de otra empresa responde "No encontrado". La carga masiva no ve las patentes de otra empresa.
