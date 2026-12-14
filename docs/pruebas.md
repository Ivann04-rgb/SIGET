
# Pruebas del sistema SIGET

## 1. Introducción

Este documento registra las pruebas manuales y verificaciones técnicas realizadas durante el desarrollo del prototipo SIGET.

El objetivo es comprobar el funcionamiento de las operaciones principales y verificar que el sistema responda correctamente ante determinadas situaciones.

## 2. Entorno de pruebas

- **Sistema operativo:** Debian GNU/Linux.
- **Entorno de ejecución:** Node.js 20.19.2.
- **Servidor:** Express 5.3.0.
- **Base de datos:** SQLite.
- **Acceso a datos:** better-sqlite3 12.11.1.
- **Navegador:** navegador web local.
- **Dirección de ejecución:** http://localhost:3000.

## 3. Pruebas realizadas

| Código | Prueba | Resultado esperado | Resultado obtenido |
|---|---|---|---|
| PR-01 | Verificar la sintaxis de `server.js`. | No deben aparecer errores de sintaxis. | Correcto. |
| PR-02 | Verificar la sintaxis de `js/app.js`. | No deben aparecer errores de sintaxis. | Correcto. |
| PR-03 | Iniciar el servidor mediante `npm start`. | El servidor debe iniciar y quedar disponible en el puerto 3000. | Correcto. |
| PR-04 | Consultar una reserva con un identificador inexistente mediante la API. | El servidor debe responder con código HTTP 404. | Correcto. |
| PR-05 | Consultar desde la interfaz una reserva inexistente. | El sistema debe informar que no se encontró la reserva. | Correcto. |
| PR-06 | Registrar una reserva de prueba desde la interfaz. | La reserva debe almacenarse y mostrarse una confirmación. | Correcto. |
| PR-07 | Consultar una reserva previamente registrada mediante su identificador. | El sistema debe mostrar los datos principales de la reserva. | Correcto. |

## 4. Comandos de verificación utilizados

Verificación sintáctica del servidor:

```bash
node --check server.js
```

Verificación sintáctica del JavaScript del cliente:

```bash
node --check js/app.js
```

Inicio del servidor:

```bash
npm start
```

Consulta de una reserva inexistente:

```bash
curl -i http://localhost:3000/api/reservas/99999999
```

La consulta de la reserva inexistente devolvió una respuesta HTTP 404 con el mensaje correspondiente.

## 5. Pruebas pendientes

Las siguientes situaciones todavía requieren pruebas específicas:

- Intentar registrar dos reservas para el mismo profesional, fecha y horario.
- Registrar una reserva con una dirección de correo electrónico inválida.
- Intentar registrar una reserva con una fecha anterior a la actual.
- Enviar datos incompletos directamente a la API.
- Consultar una reserva utilizando un identificador con formato inválido.

## 6. Conclusión

Las pruebas realizadas permitieron verificar el inicio del servidor, la validación sintáctica del código, el registro de reservas y su posterior consulta.

Las pruebas pendientes permitirán ampliar la cobertura y comprobar el comportamiento del sistema ante situaciones adicionales.
