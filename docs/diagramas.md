
# Diagramas del sistema SIGET

## 1. Arquitectura general

El sistema utiliza una arquitectura cliente-servidor. El navegador presenta la interfaz web, Express procesa las solicitudes HTTP y SQLite almacena la información.

```mermaid
flowchart TD
    A["Usuario"] --> B["Interfaz web<br/>HTML, CSS y JavaScript"]
    B -->|"Solicitudes HTTP / API REST"| C["Servidor Node.js y Express"]
    C -->|"Consultas SQL"| D[("Base de datos SQLite")]
    D -->|"Resultados"| C
    C -->|"Respuestas JSON"| B
    B --> A
```

## 2. Diagrama de secuencia: registro de una reserva

El siguiente diagrama representa la interacción entre el usuario, la interfaz web, el servidor y la base de datos durante el registro de una reserva.

```mermaid
sequenceDiagram
    actor Usuario
    participant Interfaz as Interfaz web
    participant Servidor as Node.js / Express
    participant BD as SQLite

    Usuario->>Interfaz: Selecciona profesional, fecha y horario
    Usuario->>Interfaz: Completa los datos personales
    Interfaz->>Interfaz: Valida los campos
    Interfaz->>Servidor: POST /api/reservas
    Servidor->>Servidor: Valida los datos recibidos
    Servidor->>BD: Verifica disponibilidad
    BD-->>Servidor: Resultado de la consulta
    Servidor->>BD: Registra la reserva
    BD-->>Servidor: Identificador de la reserva
    Servidor-->>Interfaz: Respuesta JSON
    Interfaz-->>Usuario: Muestra confirmación o error
```

## 3. Modelo entidad-relación

El modelo representa las dos entidades principales del sistema: profesionales y reservas.

Un profesional puede tener muchas reservas, mientras que cada reserva corresponde a un único profesional.

```mermaid
erDiagram
    PROFESIONALES ||--o{ RESERVAS : tiene

    PROFESIONALES {
        INTEGER id PK
        TEXT nombre UK
        TEXT especialidad
    }

    RESERVAS {
        INTEGER id PK
        INTEGER profesional_id FK
        TEXT fecha
        TEXT hora
        TEXT paciente
        TEXT documento
        TEXT email
        TEXT telefono
        TEXT creado_en
    }
```

La relación entre ambas entidades se establece mediante `profesional_id`, que referencia el campo `id` de la tabla `profesionales`.

La tabla `reservas` también posee una restricción de unicidad sobre la combinación de `profesional_id`, `fecha` y `hora`, para impedir reservas duplicadas en un mismo horario para un profesional.
