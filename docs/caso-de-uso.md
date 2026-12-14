
# Casos de uso del sistema SIGET

## 1. Introducción

Este documento describe las interacciones entre los usuarios y el sistema SIGET para la consulta, registro y recuperación de reservas de turnos médicos.

## 2. Actores

- **Paciente:** persona que utiliza el sistema para consultar disponibilidad, registrar una reserva y consultar una reserva existente.
- **Sistema SIGET:** aplicación web encargada de procesar las solicitudes, validar los datos y almacenar la información.

## 3. Casos de uso principales

| Código | Caso de uso | Actor |
|---|---|---|
| CU-01 | Consultar profesionales | Paciente |
| CU-02 | Consultar disponibilidad de turnos | Paciente |
| CU-03 | Registrar una reserva | Paciente |
| CU-04 | Consultar una reserva existente | Paciente |

## 4. Descripción de los casos de uso

### CU-01: Consultar profesionales

**Objetivo:** permitir que el paciente conozca los profesionales disponibles y sus especialidades.

**Precondición:** el servidor debe estar funcionando.

**Flujo principal:**

1. El paciente ingresa a la aplicación.
2. El sistema solicita los profesionales registrados.
3. El servidor consulta la base de datos.
4. El sistema muestra los profesionales y sus especialidades.

**Flujo alternativo:**

- Si ocurre un error al obtener los profesionales, el sistema informa que no fue posible completar la operación.

### CU-02: Consultar disponibilidad de turnos

**Objetivo:** permitir que el paciente consulte los horarios disponibles para un profesional en una fecha determinada.

**Precondición:** debe existir al menos un profesional registrado.

**Flujo principal:**

1. El paciente selecciona un profesional.
2. El paciente selecciona una fecha.
3. El sistema solicita los horarios disponibles.
4. El servidor consulta las reservas existentes.
5. El sistema muestra los horarios que todavía pueden reservarse.

**Flujos alternativos:**

- Si la fecha seleccionada no es válida, el sistema informa el error.
- Si no existen horarios disponibles, el sistema informa que no hay turnos para esa selección.
- Si ocurre un error de comunicación con el servidor, el sistema muestra un mensaje de error.

### CU-03: Registrar una reserva

**Objetivo:** registrar un turno para un paciente.

**Precondición:** debe existir un profesional, una fecha válida y un horario disponible.

**Flujo principal:**

1. El paciente selecciona un profesional.
2. El paciente selecciona una fecha y un horario disponible.
3. El paciente completa los datos solicitados.
4. El sistema valida los campos ingresados.
5. El sistema envía la solicitud al servidor.
6. El servidor verifica los datos y la disponibilidad.
7. El servidor registra la reserva en SQLite.
8. El sistema muestra una confirmación con el identificador de la reserva.

**Flujos alternativos:**

- Si faltan datos obligatorios, el sistema solicita completarlos.
- Si el correo electrónico tiene un formato incorrecto, el sistema informa el error.
- Si la fecha no es válida o corresponde a un día anterior, la reserva es rechazada.
- Si el horario ya fue reservado, el sistema informa que no está disponible.
- Si ocurre un error durante el registro, el sistema informa que la operación no pudo completarse.

### CU-04: Consultar una reserva existente

**Objetivo:** permitir que el paciente recupere los datos principales de una reserva mediante su identificador.

**Precondición:** debe existir una reserva previamente registrada.

**Flujo principal:**

1. El paciente ingresa el identificador de la reserva.
2. El sistema valida que el identificador tenga un formato válido.
3. El sistema solicita la información al servidor.
4. El servidor busca la reserva en la base de datos.
5. El sistema muestra los datos principales de la reserva.

**Flujos alternativos:**

- Si el identificador no tiene un formato válido, el sistema informa el error.
- Si no existe una reserva con ese identificador, el sistema informa que no se encontró.
- Si ocurre un error de comunicación, el sistema muestra un mensaje correspondiente.

## 5. Consideraciones

Los casos de uso corresponden al alcance actual del prototipo académico SIGET.

El sistema no contempla autenticación de pacientes, modificación o cancelación de reservas ni integración con instituciones médicas reales.
