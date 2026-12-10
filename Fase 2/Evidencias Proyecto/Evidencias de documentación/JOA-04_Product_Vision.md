# JOA-04 · Product Vision de MicroLogist

| | |
|---|---|
| **Tarea** | [JOA-04] Redactar Product Vision |
| **Responsable** | Joaquín Orellana (Product Owner) |
| **Validación** | José Vargas y Simón Jofré |
| **Estado** | Aprobado por el equipo. Al 10-12-2026 los módulos están terminados, la prueba con usuarios está hecha y los 5 indicadores se cumplen; los ingresos se retiraron el 09-12-2026 |
| **Fecha** | 24-09-2026 · actualizado el 16-11-2026 (objetivo ajustado, resultado de los indicadores, fecha de la entrega final y lo que se entrega para la defensa de título) el 21-11-2026 (resumen de la flota en el plan de la defensa) el 06-12-2026 (turnos, resumen de la flota e ingresos terminados) y el 10-12-2026 (prueba con usuarios, indicadores 1 y 5, y ingresos retirados) |

Este documento explica qué queremos lograr con MicroLogist, para quién es y por qué vale la pena. Sirve de base para el Product Backlog (JOA-08), los requisitos no funcionales (JOA-05) y la sección de innovación (JOA-07). Las reglas detalladas del primer módulo están en [JOA-01_Reglas_Modulo_Vehiculos.md](JOA-01_Reglas_Modulo_Vehiculos.md).

---

## 1. Visión

> **Que cualquier empresa pequeña de transporte de pasajeros sepa, en un solo lugar y desde el celular, el estado de sus vehículos, conductores y documentos, sin que se le pase ningún vencimiento.**

### En una frase

**Para** dueños y responsables de pequeñas y medianas empresas de transporte de pasajeros,
**que** hoy manejan su flota con planillas, papeles, calendarios y conversaciones de WhatsApp,
**MicroLogist** es una plataforma web
**que** centraliza vehículos, conductores, turnos y documentación, y avisa por correo antes de que un documento venza.
**A diferencia de** las planillas y los sistemas de gestión de flotas pensados para empresas grandes,
**nuestro producto** es simple, funciona en computador, tablet o teléfono y no necesita GPS ni equipos instalados en los vehículos.

---

## 2. El problema

En una empresa chica de transporte, la información de la flota está repartida: la revisión técnica en una carpeta, el SOAP en el correo, los turnos en un cuaderno o en un grupo de WhatsApp, los datos de los conductores en una planilla que actualiza una sola persona.

Esto trae problemas concretos:

- **Vencimientos que se pasan.** Nadie avisa cuando vence la revisión técnica, el SOAP, el permiso de circulación o la licencia de un conductor. Un documento vencido puede significar multas o un vehículo detenido.
- **No se sabe el estado real de la flota.** Para saber qué vehículos están operativos, en taller o con documentos al día, hay que preguntar o revisar varias fuentes.
- **Asignaciones informales.** Quién maneja qué vehículo y en qué turno se coordina de palabra, sin registro.
- **Todo depende de una persona.** Si quien lleva el control se enferma o se va, la información se pierde.
- **No escala.** Con cada vehículo nuevo el desorden crece.

---

## 3. Para quién es

### 3.1 Segmento

Pequeñas y medianas empresas de **transporte de pasajeros** de distintos rubros:

- Transporte urbano (micros, colectivos, taxibuses).
- Transporte escolar.
- Traslado de trabajadores.
- Traslado de estudiantes universitarios.
- Viajes particulares y servicios privados.
- Servicios turísticos.

El producto partió pensando en micros y colectivos, pero el problema administrativo es el mismo en todos estos rubros, así que la solución apunta a todos ellos.

### 3.2 Usuarios

| Usuario | Qué necesita | ¿Usa el sistema? |
|---|---|---|
| **Dueño o responsable de la empresa** | Ver el estado de la flota, registrar vehículos y conductores, organizar turnos y enterarse a tiempo de los vencimientos. | Sí, es el usuario principal (rol `admin`). |
| **Administrativo o encargado de operaciones** | Mantener los datos al día y coordinar turnos. | En una etapa posterior, cuando una empresa pueda tener varios usuarios. |
| **Conductor** | Que su información y su licencia estén en orden. | No en el MVP: es un registro dentro del sistema, no una cuenta. |

---

## 4. Necesidades que resolvemos

1. **Tener todo en un solo lugar:** vehículos, conductores, turnos y documentos.
2. **Enterarse antes de que algo venza:** un correo con anticipación, sin tener que revisar fechas a mano.
3. **Ver el estado de la flota de un vistazo:** qué está operativo, qué está en taller y qué documentos están por vencer.
4. **Usarlo desde cualquier parte:** computador en la oficina o celular en el terminal.
5. **Que sea simple:** sin capacitación larga, sin instalar nada en los vehículos y sin costos de hardware.
6. **Que los datos estén seguros:** cada empresa ve solo su información.

---

## 5. El producto

### 5.1 Módulos

| Módulo | Qué hace | Cuándo |
|---|---|---|
| **Acceso** | Inicio y cierre de sesión; cada empresa ve solo sus datos. | Primera entrega |
| **Vehículos** | Registrar, listar, editar y desactivar vehículos. | Primera entrega |
| **Conductores** | Datos de los conductores y sus licencias. | MVP |
| **Documentos** | Revisión técnica, SOAP, permiso de circulación, licencias y otros, con su fecha de vencimiento. | MVP |
| **Avisos por correo** | Correo automático antes de que venza un documento. | MVP |
| **Turnos** | Asignar vehículo y conductor por fecha y jornada. | MVP; terminado para la defensa de título (sección 6.1) |
| **Resumen de la flota** | Pantalla de inicio con los vehículos por estado y los documentos vencidos y por vencer ([JOA-50](JOA-50_Reglas_Resumen_Flota.md)). | Defensa de título; terminado |
| **Ingresos** | Registro de ingresos, activable según el tipo de empresa. | Retirado el 09-12-2026 por decisión del equipo; estuvo terminado como módulo opcional ([JOA-56](JOA-56_Reglas_Modulo_Ingresos.md)) |

### 5.2 Lo que lo hace distinto

- **Pensado para empresas chicas:** hace pocas cosas y las hace bien, en vez de copiar un sistema de flotas grande.
- **Sirve para varios rubros** de transporte de pasajeros, no solo para uno.
- **Sin hardware:** no requiere GPS, sensores ni equipos en los vehículos, así que empezar a usarlo cuesta poco.
- **Web adaptable:** se usa desde el navegador en computador, tablet o celular, sin instalar una app.
- **Avisos por correo:** un canal formal, que deja registro y que cualquier empresa ya tiene.

---

## 6. Objetivos y cómo mediremos el éxito

### 6.1 Objetivo general

Desarrollar y validar una plataforma web simple que centralice la gestión de vehículos, conductores, turnos, documentación e ingresos opcionales de pequeñas y medianas empresas de transporte de pasajeros, sin requerir GPS ni equipamiento adicional.

**Objetivo ajustado para la entrega final (03-11-2026).** En la revisión del 28-10-2026 la entrega final se adelantó de la semana 18 a la 15, y la profesora pidió vincular el conductor al vehículo. Con ese plazo no alcanzaba todo, así que el equipo aprobó un alcance menor ([JOA-08](JOA-08_Product_Backlog.md), sección 2, PR #50). El objetivo de la entrega final queda así:

> Desarrollar una plataforma web simple que centralice los vehículos, los conductores y la documentación obligatoria de pequeñas y medianas empresas de transporte de pasajeros, y que avise por correo antes de que venza cada documento, con los datos de cada empresa separados y sin requerir GPS ni equipamiento adicional.

- **Turnos** queda para la defensa de título (confirmado por el equipo el 16-11-2026). Sus reglas ya están escritas ([JOA-14](JOA-14_Reglas_Modulo_Turnos.md)).
- **El resumen de la flota** se suma al plan de la defensa de título si alcanza el tiempo, con sus reglas en [JOA-50](JOA-50_Reglas_Resumen_Flota.md). **Los ingresos** se evalúan según el tiempo ([JOA-08](JOA-08_Product_Backlog.md), sección 2).
- **El conductor asignado al vehículo** (PB-24) se agrega, a pedido de la profesora.
- **La validación con usuarios** queda pendiente: el sistema se probó con dos empresas ficticias, pero todavía no con responsables de empresas reales (indicadores 1 y 5 de la sección 6.2). Se hará para la defensa de título.

**Cómo quedó al 10-12-2026:**

- **Desarrollar:** turnos y el resumen de la flota están en producción desde el 22-11-2026 y el 03-12-2026 aprobaron sus 25 criterios ([SIM-15](SIM-15_Pruebas_Turnos_y_Resumen.md)).
- **Validar:** la prueba con usuarios se hizo en cuatro rondas, del 06-12 al 09-12-2026, con las mismas 4 personas ([SIM-16](SIM-16_Prueba_con_Usuarios.md)). Los 4 registraron un vehículo sin ayuda en menos de 2 minutos y, en la cuarta ronda, los 4 dijeron que sí la usarían, 2 de ellos a prueba (indicadores 1 y 5 de la sección 6.2).
- **Lo que se agregó por la prueba con usuarios:** la carga de vehículos desde Excel y el reporte para clientes ([JOA-57](JOA-57_Carga_Masiva_y_Reporte_para_Clientes.md)), y el historial de mantenciones ([JOA-58](JOA-58_Historial_de_Mantenciones.md)).
- **Ingresos:** se terminaron como módulo opcional y estuvieron en producción desde el 06-12-2026 ([JOS-29](JOS-29_Pruebas_Modulo_Ingresos.md)), pero el 09-12-2026 el equipo decidió quitarlos de la aplicación porque se complicaba mantenerlos para la defensa ([JOA-56](JOA-56_Reglas_Modulo_Ingresos.md), JOA-60). Es la única parte del objetivo general que no queda en la aplicación.

### 6.2 Indicadores propuestos

Las metas las acordó el equipo; las que dependen de personas se miden en la prueba con usuarios (SIM-04, CP-USA-01 y 02). La última columna dice cómo está cada una al 10-12-2026: las 5 cumplidas. Al 16-11-2026 y al 06-12-2026 eran 3 de 5, porque faltaba la prueba con usuarios.

| Indicador | Meta propuesta | Resultado al 10-12-2026 |
|---|---|---|
| Tiempo para registrar un vehículo | Menos de 2 minutos para un usuario nuevo. | ✅ Los 4 usuarios lo registraron sin ayuda, entre 19,5 s y 36,9 s (CP-USA-01, [SIM-04](SIM-04_Plan_de_Pruebas.md); segunda ronda de [SIM-16](SIM-16_Prueba_con_Usuarios.md)). Observación: eran las mismas personas de la primera ronda. |
| Documentos que vencen sin aviso previo | Cero, en las pruebas del módulo de avisos. | ✅ Cero: CP-INT-24 a CP-INT-34 con la base de datos, y CP-FUN-27 y CP-FUN-28 con un envío real ([SIM-11](SIM-11_Alertas_por_Correo.md)). |
| Separación de datos entre empresas | Ningún acceso cruzado en las pruebas (SIM-03). | ✅ Ninguno, con dos empresas y también con solicitudes alteradas ([SIM-03](SIM-03_Pruebas_Primera_Entrega.md) y [SIM-12](SIM-12_Pruebas_Documentos_Empresa_y_Conductor.md)). |
| Uso en celular | Los flujos principales funcionan en una pantalla de 360 px de ancho. | ✅ Sin desplazamiento horizontal a 360 px (SIM-03 y SIM-12, criterio 15 de JOA-10). |
| Opinión de usuarios en la validación | Al menos 3 de 4 usuarios de prueba dicen que lo usarían. | ✅ 4 de 4 en la cuarta ronda (09-12-2026), con las mejoras publicadas: 2 la usarían y 2 la adoptan a prueba (CP-USA-02, [SIM-16](SIM-16_Prueba_con_Usuarios.md)). En las rondas anteriores no se había cumplido. |

---

## 7. Alcance y hoja de ruta

### 7.1 Etapas

| Etapa | Contenido |
|---|---|
| **Primera entrega** | Inicio de sesión y registro, listado y edición de vehículos, con datos separados por empresa. |
| **MVP completo** | Conductores, documentos, avisos por correo y turnos. Para la entrega final se ajustó (03-11-2026, sección 6.1): conductores con su vehículo asignado, documentos y avisos por correo; turnos se entrega para la defensa de título. |
| **Defensa de título** | Turnos y la prueba con usuarios (confirmado por el equipo el 16-11-2026; [JOA-08](JOA-08_Product_Backlog.md), sección 2). También el resumen de la flota, si alcanza el tiempo ([JOA-50](JOA-50_Reglas_Resumen_Flota.md)). Los ingresos se evalúan según el tiempo. **Al 06-12-2026:** turnos, el resumen de la flota y los ingresos están terminados; falta la prueba con usuarios. |
| **Opcional** | Ingresos, según el avance y el tipo de empresa. Se terminó, pero el 09-12-2026 el equipo decidió quitarlo de la aplicación ([JOA-56](JOA-56_Reglas_Modulo_Ingresos.md)). |
| **Evolución futura** | Varios usuarios por empresa con roles, reportes, analítica y otras mejoras. Fuera del plazo del capstone. |

### 7.2 Hitos del cronograma (18 semanas)

| Semana | Hito |
|---|---|
| 3 | Idea validada |
| 6 | Stack tecnológico definido |
| 14 | MVP integrado |
| 18 | Entrega final |

Las fechas de cada iteración están en [SIM-06](SIM-06_Sprint_Backlog_y_Retrospectivas.md), sección 3.

**Cambio de fecha:** en la revisión del 28-10-2026 la entrega final se adelantó de la semana 18 a la **semana 15**. La presentación ante la comisión es el martes 17-11-2026 ([JOA-19](JOA-19_Guion_Entrega_Final.md)).

### 7.3 Fuera de alcance

- GPS, seguimiento de rutas en tiempo real y equipos instalados en los vehículos.
- Aplicación móvil nativa.
- Avisos por WhatsApp, SMS o notificaciones push: el único canal es el correo.
- Pagos, facturación y suscripciones.
- Integraciones con organismos externos.
- Inteligencia artificial y analítica avanzada.

El detalle está en la sección 1.4 de [JOA-01](JOA-01_Reglas_Modulo_Vehiculos.md).

---

## 8. Supuestos y riesgos

| Tipo | Descripción | Cómo lo manejamos |
|---|---|---|
| Supuesto | Los responsables de las empresas usan correo y tienen un celular o computador con internet. | Validarlo en las entrevistas o pruebas con usuarios. |
| Supuesto | Las empresas están dispuestas a ingresar sus datos al sistema. | Hacer el registro lo más rápido posible y validarlo con usuarios. |
| Riesgo | El plazo de 18 semanas no alcanza para todos los módulos. | Priorizar en el backlog y dejar ingresos como opcional. |
| Riesgo | Dependemos de servicios externos (Supabase, Vercel, proveedor de correo) y de sus planes gratuitos. | Documentar la configuración y revisar los límites de cada plan. |
| Riesgo | Los correos de aviso llegan a spam o no se envían. | Registrar cada envío y probar con distintos proveedores de correo. |
| Riesgo | Acceso cruzado entre empresas por un error de programación. | Validar siempre en el servidor y probarlo con dos empresas ficticias. |

---

## 9. Equipo

| Integrante | Rol en el equipo |
|---|---|
| Joaquín Orellana | Product Owner |
| Simón Jofré | Scrum Master |
| José Vargas | Developer |

Los tres participan en análisis, diseño, desarrollo, pruebas y documentación.

---

## 10. Checklist de JOA-04

- [x] Usuarios objetivo de todos los rubros de transporte de pasajeros (sección 3).
- [x] Problema, objetivo del producto y valor que entrega (secciones 2, 4, 5 y 6).
- [x] Alcance, limitaciones y lo que queda fuera (sección 7 y JOA-01).
- [x] Validación de José y Simón en el PR.
