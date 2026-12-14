# SIGET — Sistema de Gestión de Turnos Médicos

SIGET es un prototipo web académico orientado a la gestión de turnos médicos para un centro médico integral.

Permite consultar profesionales, verificar la disponibilidad de horarios y registrar reservas mediante una interfaz web conectada a una API REST desarrollada con Node.js y Express. La persistencia de los datos se realiza mediante SQLite.

## Tecnologías utilizadas

- HTML5
- CSS3
- JavaScript
- Node.js
- Express
- SQLite
- better-sqlite3

## Funcionalidades implementadas

- Consulta de profesionales y especialidades.
- Selección de fechas para solicitar turnos.
- Generación de horarios en intervalos de 30 minutos, entre las 09:00 y las 16:00.
- Consulta de disponibilidad por profesional y fecha.
- Validación de fechas y datos del paciente.
- Registro de reservas en SQLite.
- Prevención de reservas duplicadas para un mismo profesional, fecha y horario.
- Generación de un identificador único para cada reserva.
- Endpoint para consultar reservas mediante su identificador.

## Requisitos

- Node.js 20 o compatible.
- npm.

## Instalación y ejecución

1. Clonar el repositorio:

   ```bash
   git clone https://github.com/Ivann04-rgb/SIGEGT.git
   ```

2. Ingresar al directorio:

   ```bash
   cd SIGEGT
   ```

3. Instalar las dependencias:

   ```bash
   npm install
   ```

4. Iniciar el servidor:

   ```bash
   npm start
   ```

5. Abrir en el navegador:

   http://localhost:3000

La base de datos SQLite se crea automáticamente al iniciar el servidor, si todavía no existe.

## API REST

| Método | Endpoint | Descripción |
|---|---|---|
| GET | `/api/estado` | Consultar el estado del servidor. |
| GET | `/api/profesionales` | Obtener profesionales médicos. |
| GET | `/api/turnos` | Consultar disponibilidad de horarios. |
| POST | `/api/reservas` | Registrar una reserva. |
| GET | `/api/reservas/:id` | Consultar una reserva por identificador. |

## Estructura del proyecto

```text
SIGET/
├── css/
│   └── estilos.css
├── docs/
├── js/
│   └── app.js
├── .gitignore
├── index.html
├── package.json
├── package-lock.json
├── reparar-db.js
└── server.js
```

## Estado del proyecto

Prototipo académico en desarrollo. Algunas funcionalidades disponibles en la API todavía no están integradas en la interfaz web.

## Consideraciones

SIGET no es un sistema médico listo para producción. Durante las pruebas deben utilizarse datos ficticios. No ingresar información personal o médica real.

## Autoría

Proyecto académico desarrollado en el marco de la Tecnicatura en Programación.

**Autor:** Ivann04-rgb# SIGEGT
Sistema de gestión web desarrollado con Node.js, Express y SQLite.
