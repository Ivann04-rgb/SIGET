# SIGET — Sistema de Gestión de Turnos Médicos

SIGET es un prototipo web académico desarrollado para gestionar turnos médicos en un centro médico integral.

El sistema permite consultar profesionales, verificar la disponibilidad de horarios, registrar reservas y consultar turnos existentes mediante una interfaz web conectada a una API REST. Los datos se almacenan en una base de datos SQLite.

## Tecnologías utilizadas

- **Frontend:** HTML5, CSS3 y JavaScript.
- **Backend:** Node.js y Express.
- **Base de datos:** SQLite.
- **Acceso a datos:** better-sqlite3.
- **Control de versiones:** Git y GitHub.

## Funcionalidades

- Consulta de profesionales y especialidades.
- Selección de fechas para solicitar turnos.
- Generación de horarios en intervalos de 30 minutos, desde las 09:00 hasta las 15:30.
- Consulta de disponibilidad por profesional y fecha.
- Validación de fechas y datos ingresados por el paciente.
- Registro y persistencia de reservas en SQLite.
- Prevención de reservas duplicadas para un mismo profesional, fecha y horario.
- Generación de un identificador único para cada reserva.
- Consulta de reservas mediante su identificador.
- Visualización de los datos de la reserva y manejo de errores.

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
│   ├── caso-de-uso.md
│   ├── diagramas.md
│   ├── pruebas.md
│   └── requisitos.md
├── js/
│   └── app.js
├── .gitignore
├── index.html
├── package.json
├── package-lock.json
├── reparar-db.js
├── server.js
└── README.md
```

## Estado del proyecto

Prototipo académico funcional en desarrollo. Cuenta con registro y consulta de reservas, persistencia de datos y validaciones básicas.

## Consideraciones

SIGET no es un sistema médico listo para producción. No cuenta con garantías de seguridad, privacidad ni disponibilidad propias de un servicio médico real.

Durante las pruebas deben utilizarse exclusivamente datos ficticios. No ingresar información personal o médica real.

## Autoría

Proyecto académico desarrollado en el marco de la Tecnicatura en Programación.

**Autor:** Ivann04-rgb
