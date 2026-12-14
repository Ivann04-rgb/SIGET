
# Requisitos del sistema SIGET

## 1. Introducción

SIGET es un prototipo web académico destinado a la gestión de turnos médicos. Permite consultar profesionales, verificar horarios disponibles, registrar reservas y consultar reservas existentes mediante un identificador.

El sistema utiliza una interfaz web, una API REST desarrollada con Node.js y Express, y una base de datos SQLite para almacenar la información.

## 2. Requisitos funcionales

Los requisitos funcionales describen las operaciones que el sistema permite realizar.

| Código | Requisito |
|---|---|
| RF-01 | El sistema debe permitir consultar los profesionales médicos registrados. |
| RF-02 | El sistema debe mostrar la especialidad correspondiente a cada profesional. |
| RF-03 | El sistema debe permitir seleccionar un profesional y una fecha para consultar turnos disponibles. |
| RF-04 | El sistema debe generar horarios disponibles en intervalos de 30 minutos, entre las 09:00 y las 15:30. |
| RF-05 | El sistema debe permitir registrar una reserva ingresando los datos del paciente y el horario seleccionado. |
| RF-06 | El sistema debe validar que los campos obligatorios estén completos. |
| RF-07 | El sistema debe validar el formato de correo electrónico ingresado. |
| RF-08 | El sistema debe impedir la reserva de fechas anteriores a la fecha actual. |
| RF-09 | El sistema debe impedir reservas duplicadas para un mismo profesional, fecha y horario. |
| RF-10 | El sistema debe almacenar las reservas en una base de datos SQLite. |
| RF-11 | El sistema debe generar un identificador para cada reserva registrada. |
| RF-12 | El sistema debe permitir consultar una reserva mediante su identificador. |
| RF-13 | El sistema debe mostrar los datos principales de la reserva consultada. |
| RF-14 | El sistema debe informar al usuario cuando ocurre un error durante una operación. |

## 3. Requisitos no funcionales

Los requisitos no funcionales describen características técnicas y condiciones de funcionamiento.

| Código | Requisito |
|---|---|
| RNF-01 | La aplicación debe poder utilizarse desde un navegador web. |
| RNF-02 | El servidor debe desarrollarse utilizando Node.js y Express. |
| RNF-03 | La persistencia de datos debe implementarse mediante SQLite. |
| RNF-04 | La comunicación entre la interfaz web y el servidor debe realizarse mediante solicitudes HTTP a una API REST. |
| RNF-05 | El sistema debe validar los datos recibidos antes de registrar una reserva. |
| RNF-06 | La interfaz debe proporcionar mensajes que permitan identificar el resultado de las operaciones. |
| RNF-07 | El código debe organizarse en archivos diferenciados para la interfaz, los estilos y la lógica del servidor. |

## 4. Alcance y limitaciones

SIGET es un prototipo académico y no constituye un sistema médico listo para producción.

La versión actual permite registrar y consultar reservas, pero presenta las siguientes limitaciones:

- No dispone de autenticación ni gestión de usuarios.
- No permite cancelar ni modificar reservas.
- No integra servicios de centros médicos reales.
- No dispone de notificaciones por correo electrónico o SMS.
- No implementa mecanismos de seguridad y privacidad suficientes para almacenar información médica real.

Por tratarse de un entorno de demostración, deben utilizarse exclusivamente datos ficticios durante las pruebas.
