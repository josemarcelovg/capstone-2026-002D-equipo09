# JOS-35 · Manual de usuario de MicroLogist

| | |
|---|---|
| **Tarea** | [JOS-35] Redactar el manual de usuario |
| **Responsable** | José Vargas (Developer) |
| **Revisión** | Joaquín Orellana (Product Owner) y Simón Jofré |
| **Versión** | 1.1 |
| **Fecha** | 06-12-2026 |

Este manual explica **cómo usar MicroLogist**, pantalla por pantalla. Está pensado para la persona responsable de la flota en una empresa de transporte de pasajeros, que no necesita saber nada de programación. Cómo está construido el sistema y cómo se instala está en el [manual técnico](JOS-06_Manual_Tecnico.md).

Es una de las evidencias finales que el equipo comprometió en la guía de la Fase 1 (sección 6): informe técnico, resultados de pruebas, **manual de usuario**, instrucciones de despliegue y presentación final.

---

## 1. Qué es MicroLogist

MicroLogist ordena en un solo lugar los vehículos, los conductores, los turnos y los documentos con vencimiento de una empresa de transporte. Avisa por correo antes de que venza un documento, para que no se pase una revisión técnica, un SOAP o una licencia de conducir.

**Qué necesitas:**

- Un computador o un celular con un navegador actualizado (Chrome, Edge, Firefox o Safari).
- Conexión a internet.
- La dirección de la aplicación: `https://micrologist-equipo09.vercel.app`.
- Tu correo y tu contraseña. Las cuentas no se crean desde la aplicación: te las entrega el administrador.

Cada empresa ve **solo sus propios datos**. Nadie de otra empresa puede ver ni cambiar tus vehículos, conductores, documentos, turnos o ingresos.

---

## 2. Entrar y salir

### 2.1 Iniciar sesión

1. Abre `https://micrologist-equipo09.vercel.app`. Si no has iniciado sesión, aparece la pantalla **Iniciar sesión**.
2. Escribe tu **correo** y tu **contraseña**. Con el ícono del ojo puedes **mostrar** u **ocultar** la contraseña.
3. Aprieta **Ingresar**.

Si el correo o la contraseña están mal, aparece **"Correo o contraseña incorrectos."**. El mensaje no dice cuál de los dos está mal, para proteger las cuentas. Si te equivocas muchas veces seguidas, la aplicación pide esperar unos minutos antes de intentarlo otra vez.

**¿No tienes cuenta o no recuerdas la contraseña?** Escribe a **contacto@micrologist.cl**, el correo que aparece en la misma pantalla: el equipo crea la cuenta de tu empresa o te ayuda a restablecer la contraseña.

### 2.2 Cerrar sesión

Abre el menú y aprieta **Cerrar sesión**. Hazlo siempre que uses un computador compartido.

### 2.3 Cierre por no usar la aplicación

Si pasan **40 minutos sin usar la aplicación**, la sesión se cierra sola y vuelves a la pantalla de inicio de sesión con este aviso: **"Tu sesión se cerró porque pasaron 40 minutos sin usar la aplicación. Inicia sesión de nuevo."**. Es una medida de seguridad para que nadie use tu cuenta si dejas el computador abierto. Mientras trabajas, la sesión no se cierra.

---

## 3. Moverse por la aplicación

En el computador, el menú está a la izquierda:

| Grupo | Opción | Para qué sirve |
|---|---|---|
| — | **Inicio** | Ver cómo está la flota hoy (sección 4). |
| Flota | **Vehículos** | Registrar y controlar los vehículos (sección 5). |
| Flota | **Conductores** | Registrar y controlar a los conductores (sección 6). |
| Flota | **Turnos** | Ver quién sale cada día y asignar vehículo y conductor (sección 9). |
| Flota | **Documentos** | Controlar los vencimientos (sección 7). |
| Flota | **Ingresos** | Solo si la empresa activó este módulo (sección 11). |
| Cuenta | **Mi empresa** | Datos de contacto de la empresa y módulos (sección 10). |

Abajo del menú aparece el nombre de tu empresa.

En el **celular**, el menú se pliega en un botón **Menú** arriba a la derecha. Todas las pantallas se pueden usar en un celular sin moverse hacia los lados.

Si abres una dirección que no existe, o un registro de otra empresa, aparece **"No encontrado"**, con un enlace para volver.

---

## 4. Inicio: tu flota hoy

![Inicio con el resumen de la flota](<../Evidencias de sistema/Aplicación/Capturas/28-inicio-diseno-nuevo.png>)

Es la primera pantalla después de iniciar sesión. Muestra:

- **El nombre de la empresa, la fecha de hoy y cuántos vehículos tiene.**
- **Dos atajos:** **Registrar vehículo** y **Registrar documento**.
- **Vehículos:** cuántos hay **Activos**, **En mantención** e **Inactivos**, con una barra de colores.
- **Documentos:** cuántos están **Vencidos** y cuántos **Por vencer**, y si alguno vence hoy.

Cada fila se puede apretar: abre la lista correspondiente ya filtrada. Por ejemplo, **Vencidos** abre Documentos mostrando solo los vencidos.

Bajo los vehículos, **¿Qué significa cada estado?** lo explica: **Activo** está en operación y se asigna a turnos; **En mantención** está en el taller o en panne y no se asigna hasta que vuelva a estar activo; **Inactivo** ya no opera (vendido o dado de baja), no recibe avisos y se guarda su historial.

---

## 5. Vehículos

![Listado de vehículos](<../Evidencias de sistema/Aplicación/Capturas/12-vehiculos-diseno-nuevo.png>)

### 5.1 Registrar un vehículo

1. Entra a **Vehículos** y aprieta **Registrar vehículo** (también está en Inicio).
2. Completa los datos:

| Campo | Cómo se llena |
|---|---|
| **Patente** | 4 letras y 2 números (`BBCD12`) o 2 letras y 4 números (`AB1234`). Ojo con la letra O y el número 0. Se escribe en mayúsculas sola, y puedes escribirla con o sin guion. No se puede repetir dentro de la empresa. |
| **Tipo** | Bus, Minibús, Van, Furgón, Automóvil u Otro. |
| **Marca** y **Modelo** | Por ejemplo, Hyundai y County. El texto en gris que dice "Ej.:" es solo un ejemplo: hay que escribir la marca y el modelo. |
| **Año** | Desde 1980 hasta el año próximo. |
| **Capacidad de pasajeros** | Un número entero. |
| **Número interno** (opcional) | El número con que la empresa identifica el vehículo. |
| **Color** (opcional) | |
| **Estado** | **Activo** o **En mantención**. |
| **Conductor asignado** (opcional) | El conductor habitual. Solo aparecen los conductores activos. |
| **Observaciones** (opcional) | Cualquier nota. |

3. Aprieta **Registrar vehículo**. Aparece **"Vehículo registrado correctamente."**.

Si falta un dato o está mal escrito, el campo se marca en rojo con un mensaje que explica qué corregir. Lo que ya escribiste no se pierde.

### 5.1.1 Cargar varios vehículos desde Excel

En Vehículos, aprieta **Cargar desde Excel**. Puedes descargar la plantilla o usar tu propia planilla, siempre que la primera fila tenga los títulos Patente, Tipo, Marca, Modelo, Año y Capacidad de pasajeros (Número interno, Color y Observaciones son opcionales). Selecciona las filas en Excel con sus títulos, cópialas y pégalas en el cuadro, o elige el archivo CSV. La aplicación revisa cada fila y te dice cuáles tienen errores y por qué. Cuando todas están bien, aprieta **Registrar** y se guardan todas juntas. Si alguna tiene un error, el botón dice **Corrige N filas para registrar todo**: puedes corregirlas en tu planilla y volver a pegarla, o apretar **Registrar solo las N filas correctas** y cargar las otras después. El listado te dice cuántas quedaron fuera. Después asigna el conductor y los documentos desde la ficha de cada vehículo.

### 5.2 Buscar y filtrar

En la lista puedes **buscar por patente**, filtrar por **estado** y marcar **Incluir inactivos** para ver también los vehículos desactivados. La tabla muestra patente, tipo, marca y modelo, año, número interno y estado.

### 5.3 Ver y editar un vehículo

Aprieta la patente en la lista. La ficha del vehículo muestra sus datos, sus **documentos** con su estado y el **conductor asignado** con sus propios documentos. Para cambiar algo, modifica el campo y aprieta **Guardar cambios**. Aparece **"Los cambios del vehículo se guardaron."**.

![Ficha de un vehículo con sus documentos y su conductor](<../Evidencias de sistema/Aplicación/Capturas/15-ficha-vehiculo-con-conductor.png>)

*Esta captura es de antes del menú actual: los campos y botones de la ficha son los mismos.*

### 5.3.1 Reporte para clientes

En la ficha del vehículo, **Reporte para clientes** muestra sus documentos y los de su conductor, con el estado de cada uno a la fecha. Arriba dice si la documentación está al día. Para enviarlo, aprieta **Imprimir** y elige «Guardar como PDF».

### 5.3.2 Mantenciones

En la ficha del vehículo, la sección **Mantenciones** guarda el historial. Con **Registrar mantención** anotas la fecha, si fue preventiva o correctiva, qué se hizo y, si quieres, los kilómetros, el costo y el taller. Si anotas cuándo toca la próxima (por fecha, por kilómetros o ambas), MicroLogist la muestra arriba de la sección y en **Inicio**, en "Mantenciones por hacer", cuando falten 15 días o 1.000 km, o si ya pasó. Si te equivocaste, **anula** la mantención y regístrala de nuevo: no se borra, queda tachada.

### 5.4 Desactivar y reactivar

Si un vehículo se vendió o dejó de usarse, abre su ficha y aprieta **Desactivar vehículo**. La aplicación pide confirmar. **No se borra:** deja de aparecer en la lista y en los formularios, pero se conserva con su historial. Para verlo, marca **Incluir inactivos**; desde su ficha puedes apretar **Reactivar vehículo** cuando quieras.

---

## 6. Conductores

![Listado de conductores](<../Evidencias de sistema/Aplicación/Capturas/13-conductores-diseno-nuevo.png>)

### 6.1 Registrar un conductor

1. Entra a **Conductores** y aprieta **Registrar conductor**.
2. Completa:
   - **Nombre y apellido**.
   - **RUT**, con o sin puntos, por ejemplo `12.345.678-9`. No se puede repetir dentro de la empresa.
   - **Teléfono**, de 9 dígitos, por ejemplo `9 1234 5678`.
   - **Correo** (opcional).
3. Aprieta **Registrar conductor**. Aparece **"Conductor registrado correctamente."**.

### 6.1.1 Cargar varios conductores desde Excel

En Conductores, aprieta **Cargar desde Excel**. Funciona igual que la de vehículos (sección 5.1.1): la primera fila lleva los títulos Nombre, RUT y Teléfono (Correo es opcional), cada fila se revisa con las mismas reglas del formulario y puedes registrar todas o solo las correctas. Un RUT que ya tienes registrado se marca como error; si ese conductor está desactivado, reactívalo desde su ficha.

### 6.2 Buscar, editar, desactivar y reactivar

- **Buscar:** por nombre o por RUT (por ejemplo, `Juan` o `12.345.678-9`).
- **Editar:** aprieta el nombre, cambia los datos y aprieta **Guardar cambios**.
- La ficha del conductor muestra sus **documentos** (por ejemplo, la licencia de conducir) y los **vehículos que tiene asignados**.
- **Desactivar:** funciona igual que en los vehículos. Al desactivar a un conductor, **sus vehículos quedan sin conductor asignado**, y la aplicación lo avisa antes de confirmar. Si lo reactivas, no se le vuelven a asignar solos.

---

## 7. Documentos y vencimientos

![Listado de documentos](<../Evidencias de sistema/Aplicación/Capturas/14-documentos-diseno-nuevo.png>)

### 7.1 Estados de un documento

| Estado | Qué significa |
|---|---|
| **Vigente** | Faltan más de 30 días para que venza. |
| **Por vencer** | Faltan 30 días o menos, contando el día del vencimiento. También dice cuántos días quedan, o "Vence hoy". |
| **Vencido** | La fecha de vencimiento ya pasó. |

El estado se calcula solo cada día: no hay que cambiarlo a mano.

### 7.2 Registrar un documento

1. Entra a **Documentos** y aprieta **Registrar documento**. También puedes hacerlo desde la ficha de un vehículo o de un conductor, con **Agregar documento**: así queda asociado a ese vehículo o conductor sin elegirlo.
2. En **¿De quién es el documento?**, elige **De un vehículo** o **De un conductor**, y después cuál.
3. Elige el **Tipo de documento**:
   - De un vehículo: **Revisión técnica**, **SOAP**, **Permiso de circulación** u **Otro**.
   - De un conductor: **Licencia de conducir** u **Otro**.
4. **Descripción:** opcional, por ejemplo `Clase A3` para una licencia. Si el tipo es **Otro**, es obligatoria, para saber qué documento es.
5. **Fecha de vencimiento:** el último día válido, en formato `DD-MM-AAAA`.
6. **Observaciones** (opcional).
7. Aprieta **Registrar documento**. Aparece **"Documento registrado correctamente."**.

**Documentos que faltan:** si un vehículo que no está inactivo no tiene revisión técnica, SOAP o permiso de circulación, o un conductor activo no tiene licencia, Inicio y Documentos muestran un aviso ámbar. **Ver cuáles faltan** abre la lista, y cada botón (por ejemplo **+ SOAP**) abre este formulario con el vehículo y el tipo ya elegidos.

Cada vehículo o conductor tiene **uno solo de cada tipo**, salvo "Otro". Si intentas registrar otra revisión técnica para el mismo vehículo, la aplicación te lo impide: en ese caso hay que **renovar** la que ya existe.

### 7.3 Renovar o corregir un documento

Cuando renuevas un documento (por ejemplo, la nueva revisión técnica), **no registres uno nuevo**: aprieta **Editar** en el documento, cambia la **Fecha de vencimiento** y aprieta **Guardar cambios**. El estado se actualiza al instante y los avisos vuelven a partir con la fecha nueva.

### 7.4 Buscar y filtrar

La lista se puede filtrar por **estado** (Vigentes, Por vencer, Vencidos o Todos), por **tipo de documento** y por **a quién pertenece** (vehículo o conductor).

**Exportar a Excel** descarga la lista con los mismos filtros, con el estado y los días que faltan o que pasaron. Sirve para acreditar los documentos ante un cliente o en una fiscalización.

---

## 8. Avisos por correo

MicroLogist revisa los documentos **una vez al día** y envía un correo al **correo de contacto de la empresa** (se configura en **Mi empresa**, sección 10) cuando a un documento le faltan **30, 7 y 1 días** para vencer, y **el día en que vence**.

![Correo de aviso](<../Evidencias de sistema/Aplicación/Capturas/10-correo-aviso-gmail.png>)

- Un mismo correo junta todos los documentos que tocan ese día, con su tipo, a quién pertenece (la patente o el nombre del conductor), la fecha de vencimiento y cuánto falta. Trae un enlace a la lista de documentos de la aplicación.
- **No llegan correos repetidos:** cada aviso se envía una sola vez.
- Si un documento se registra cuando ya le quedan, por ejemplo, 5 días, solo llega el aviso que corresponde ese día, con los días que faltan de verdad.
- Si no te llegan los correos, revisa que el **correo de contacto** esté bien escrito y mira la carpeta de spam.

---

## 9. Turnos

![Turnos de un día, con un conductor inactivo marcado](<../Evidencias de sistema/Aplicación/Capturas/16-turnos-dia-con-avisos.png>)

Un turno dice **qué vehículo sale, con qué conductor, qué día y en qué jornada** (**Mañana**, **Tarde** o **Noche**).

### 9.1 Ver los turnos de un día

Entra a **Turnos**. Se muestra el día de hoy, separado por jornada. Con **Cambiar de día** eliges otra fecha. Una jornada sin turnos dice **"Sin turnos en esta jornada."**.

Si el vehículo o el conductor de un turno ya no está activo, la tarjeta lo marca en rojo (por ejemplo, **Conductor inactivo**), para que reemplaces el turno a tiempo. También avisa **Vehículo con documentos vencidos** o **Conductor con documentos vencidos** si en la fecha del turno alguno de sus documentos ya venció.

**Planilla para imprimir** muestra los turnos del día con el teléfono de cada conductor, los avisos y una columna en blanco para anotar la salida. Con **Imprimir** la sacas en papel o la guardas en PDF, para tenerla aunque se corte internet.

### 9.2 Asignar un turno

1. Aprieta **Asignar turno**.
2. Elige la **fecha**, la **Jornada**, el **Vehículo** y el **Conductor**. Solo aparecen los vehículos y conductores activos, y se marcan los que ya tienen un turno en esa fecha y jornada y los que tienen **documentos vencidos** en esa fecha. Si eliges uno con documentos vencidos aparece un aviso en amarillo: puedes asignarlo igual, pero revisa sus documentos antes de que salga.
3. Aprieta **Asignar turno**. Aparece **"Turno asignado correctamente."**.

Un mismo vehículo, o un mismo conductor, no puede tener dos turnos en la misma fecha y jornada: si lo intentas, el campo se marca en rojo y no se guarda.

### 9.3 Editar o anular un turno

- **Editar:** aprieta **Editar** en la tarjeta del turno, cambia lo necesario y aprieta **Guardar cambios**.
- **Anular:** dentro del turno, aprieta **Anular turno**. Puedes escribir el **motivo** (opcional, hasta 200 caracteres) y confirmar. Aparece **"Turno anulado."**. El turno **no se borra**: sigue a la vista en su día, marcado como anulado y con su motivo, y ya no se puede editar.

---

## 10. Mi empresa

Aquí están los datos de contacto de la empresa:

| Campo | Notas |
|---|---|
| **Nombre de la empresa** | |
| **RUT de la empresa** | Con o sin puntos. **Una vez guardado no se puede cambiar.** Si está mal, hay que pedirle al administrador que lo corrija. |
| **Correo de contacto** | **Aquí llegan las alertas de vencimiento** (sección 8). |
| **Teléfono** (opcional) | |

Aprieta **Guardar cambios** para guardar.

En esta misma pantalla se **activa o desactiva el módulo de ingresos** (sección 11).

---

## 11. Ingresos (módulo opcional)

Sirve para llevar un control simple de lo que recauda la operación: la recaudación diaria de un vehículo o el ingreso de un servicio. **Viene desactivado**: solo lo ven las empresas que lo activan. No incluye pagos, facturación ni reportes avanzados.

### 11.1 Activar o desactivar el módulo

En **Mi empresa**, en la sección **Ingresos**, aprieta **Activar**. Desde ese momento aparece **Ingresos** en el menú.

![Módulo de ingresos activado en Mi empresa](<../Evidencias de sistema/Aplicación/Capturas/34-ingresos-modulo-activado.png>)

Para quitarlo, aprieta **Desactivar** y confirma. **Desactivarlo no borra los ingresos**: si lo activas de nuevo, vuelven a verse.

### 11.2 Registrar un ingreso

1. Entra a **Ingresos** y aprieta **Registrar ingreso**.
2. Completa:
   - **Fecha:** hoy o una fecha pasada, nunca futura.
   - **Monto en pesos:** sin decimales, por ejemplo `150.000`. Puedes escribirlo con o sin puntos y con o sin signo `$`. Debe ser mayor que cero y hasta $999.999.999.
   - **Vehículo** (opcional): para la recaudación de un vehículo. Déjalo en **Sin vehículo** si el ingreso es de la empresa.
   - **Descripción** (opcional): por ejemplo, el servicio realizado o el recorrido.
3. Aprieta **Registrar ingreso**. Aparece **"Ingreso registrado correctamente."**.

### 11.3 Ver los ingresos de un período

![Ingresos del mes en curso con su total](<../Evidencias de sistema/Aplicación/Capturas/41-ingresos-mes-en-curso.png>)

Por defecto se ve el **mes en curso hasta hoy**. Con **Desde** y **Hasta** eliges otro período, de hasta 366 días, y puedes filtrar por **vehículo**. Arriba se muestra el **total del período** y cuántos ingresos hay. **Exportar a Excel** descarga los ingresos del período, con el total al final.

### 11.4 Corregir o anular un ingreso

Abre el ingreso para **corregirlo** y aprieta **Guardar cambios**. Si se registró por error, aprieta **Anular ingreso** y confirma; aparece **"Ingreso anulado."**. Un ingreso anulado **no se borra**: queda tachado en la lista, **no suma en el total** y ya no se puede modificar.

---

## 12. Si algo sale mal

| Lo que ves | Qué hacer |
|---|---|
| Un campo marcado en rojo con un mensaje | Corrige ese dato y vuelve a guardar. Lo demás que escribiste se conserva. |
| "Correo o contraseña incorrectos." | Revisa que estén bien escritos. Si no recuerdas la contraseña, escríbele al equipo de MicroLogist. |
| "Tu sesión se cerró porque pasaron 40 minutos…" | Inicia sesión de nuevo. Lo que ya habías guardado está a salvo. |
| "No encontrado" | La dirección no existe, el registro es de otra empresa o el módulo está desactivado. Usa el enlace para volver. |
| Un aviso de que no se pudo conectar o guardar | Revisa tu conexión a internet y vuelve a intentarlo en unos minutos. La aplicación no muestra detalles técnicos y no pierde lo que escribiste. |
| No llegan los correos de aviso | Revisa el correo de contacto en **Mi empresa** y la carpeta de spam. |

---

## 13. Preguntas frecuentes

**¿Puedo borrar un vehículo, un conductor, un turno o un ingreso?**
No. Se **desactivan** (vehículos y conductores) o se **anulan** (turnos e ingresos), para no perder el historial. Así se puede revisar después qué pasó.

**¿Varias personas de la empresa pueden usar la aplicación?**
Sí: el administrador puede crear más de una cuenta para la empresa. Hoy todas las cuentas pueden hacer lo mismo; los usuarios con distintos permisos (por ejemplo, alguien que no pueda desactivar) están en la evolución futura del producto.

**¿Puedo usarla en el celular?**
Sí, desde el navegador del celular. No hay que instalar nada.

**¿La aplicación me avisa por WhatsApp o SMS?**
No. Los avisos llegan solo por correo.

**¿Otra empresa puede ver mis datos?**
No. Cada empresa ve solo lo suyo, y eso se comprobó en las pruebas con dos empresas de prueba.

---

## 14. Historial de cambios

| Versión | Fecha | Cambio |
|---|---|---|
| 1.0 | 06-12-2026 | Primera versión: todas las pantallas del sistema publicado, con turnos, resumen de la flota e ingresos. |
| 1.1 | 06-12-2026 | Formulario de vehículos (JOS-37): el cursor parte en Patente, los ejemplos de Marca y Modelo dicen "Ej.:" y el mensaje de la patente explica el formato. |
| 1.2 | 07-12-2026 | Mejoras de la prueba con usuarios (SIM-16): aviso de documentos vencidos en turnos, planilla para imprimir, exportar a Excel documentos e ingresos, qué significa cada estado del vehículo y a quién escribir si no tienes cuenta o contraseña. |

---

## 15. Checklist de JOS-35

- [x] Explica cada pantalla con los nombres de campos, botones y mensajes que muestra la aplicación.
- [x] Incluye capturas de las pantallas principales.
- [x] Incluye qué hacer cuando algo sale mal y preguntas frecuentes.
- [ ] Revisión de Joaquín y Simón en el PR.
