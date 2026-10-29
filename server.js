
const express = require('express');
const Database = require('better-sqlite3');
const path = require('path');

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.static(__dirname));

const db = new Database(path.join(__dirname, 'siget.db'));

db.pragma('journal_mode = WAL');
db.pragma('foreign_keys = ON');

db.exec(`
    CREATE TABLE IF NOT EXISTS profesionales (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        nombre TEXT NOT NULL UNIQUE,
        especialidad TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS reservas (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        profesional_id INTEGER NOT NULL,
        fecha TEXT NOT NULL,
        hora TEXT NOT NULL,
        paciente TEXT NOT NULL,
        documento TEXT NOT NULL,
        email TEXT NOT NULL,
        telefono TEXT NOT NULL,
        creado_en TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (profesional_id)
            REFERENCES profesionales(id),
        UNIQUE (profesional_id, fecha, hora)
    );
`);

const profesionalesIniciales = [
    ['Dra. Laura Gómez', 'Clínica médica'],
    ['Dr. Martín Pérez', 'Cardiología'],
    ['Dra. Sofía Ruiz', 'Pediatría']
];

const insertarProfesional = db.prepare(`
    INSERT OR IGNORE INTO profesionales (nombre, especialidad)
    VALUES (?, ?)
`);

const cargarProfesionales = db.transaction(() => {
    for (const profesional of profesionalesIniciales) {
        insertarProfesional.run(...profesional);
    }
});

cargarProfesionales();

const obtenerProfesionales = db.prepare(`
    SELECT id, nombre, especialidad
    FROM profesionales
    ORDER BY id
`);

const buscarProfesional = db.prepare(`
    SELECT id, nombre, especialidad
    FROM profesionales
    WHERE id = ?
`);

const buscarReservasFecha = db.prepare(`
    SELECT hora
    FROM reservas
    WHERE profesional_id = ? AND fecha = ?
`);

const crearReserva = db.prepare(`
    INSERT INTO reservas (
        profesional_id, fecha, hora,
        paciente, documento, email, telefono
    )
    VALUES (?, ?, ?, ?, ?, ?, ?)
`);

const buscarReservaPorId = db.prepare(`
    SELECT r.id, r.fecha, r.hora, r.paciente,
           r.documento, r.email, r.telefono,
           p.nombre AS profesional,
           p.especialidad
    FROM reservas r
    JOIN profesionales p ON p.id = r.profesional_id
    WHERE r.id = ?
`);

function generarHorarios() {
    const horarios = [];

    // Turnos cada 30 minutos entre las 09:00 y las 16:00.
    for (let minutos = 9 * 60; minutos < 16 * 60; minutos += 30) {
        const hora = String(Math.floor(minutos / 60)).padStart(2, '0');
        const minuto = String(minutos % 60).padStart(2, '0');

        horarios.push(`${hora}:${minuto}`);
    }

    return horarios;
}

function fechaValida(fecha) {
    if (typeof fecha !== 'string' ||
        !/^\d{4}-\d{2}-\d{2}$/.test(fecha)) {
        return false;
    }

    const [anio, mes, dia] = fecha.split('-').map(Number);
    const fechaUTC = new Date(Date.UTC(anio, mes - 1, dia));

    return fechaUTC.getUTCFullYear() === anio &&
        fechaUTC.getUTCMonth() === mes - 1 &&
        fechaUTC.getUTCDate() === dia;
}

function fechaNoPasada(fecha) {
    const hoy = new Date();
    const hoyLocal = [
        hoy.getFullYear(),
        String(hoy.getMonth() + 1).padStart(2, '0'),
        String(hoy.getDate()).padStart(2, '0')
    ].join('-');

    return fecha >= hoyLocal;
}

app.get('/api/estado', (req, res) => {
    res.json({
        mensaje: 'Servidor SIGET funcionando correctamente',
        baseDatos: 'SQLite conectada'
    });
});

app.get('/api/profesionales', (req, res) => {
    res.json(obtenerProfesionales.all());
});

app.get('/api/turnos', (req, res) => {
    const profesionalId = Number(req.query.profesionalId);
    const fecha = req.query.fecha;

    if (!Number.isInteger(profesionalId) ||
        profesionalId <= 0 ||
        !fechaValida(fecha)) {
        return res.status(400).json({
            error: 'Indicá un profesional y una fecha válida.'
        });
    }

    if (!buscarProfesional.get(profesionalId)) {
        return res.status(404).json({
            error: 'El profesional no existe.'
        });
    }

    if (!fechaNoPasada(fecha)) {
        return res.status(400).json({
            error: 'No se pueden consultar turnos de fechas pasadas.'
        });
    }

    const ocupados = new Set(
        buscarReservasFecha.all(profesionalId, fecha)
            .map(reserva => reserva.hora)
    );

    const turnos = generarHorarios().map(hora => ({
        hora,
        disponible: !ocupados.has(hora)
    }));

    res.json({ profesionalId, fecha, turnos });
});

app.post('/api/reservas', (req, res) => {
    const {
        profesionalId,
        fecha,
        hora,
        paciente,
        documento,
        email,
        telefono
    } = req.body;

    const idProfesional = Number(profesionalId);

    if (!Number.isInteger(idProfesional) ||
        idProfesional <= 0 ||
        !buscarProfesional.get(idProfesional)) {
        return res.status(400).json({
            error: 'Seleccioná un profesional válido.'
        });
    }

    if (!fechaValida(fecha) || !fechaNoPasada(fecha)) {
        return res.status(400).json({
            error: 'La fecha indicada no es válida o ya pasó.'
        });
    }

    if (!generarHorarios().includes(hora)) {
        return res.status(400).json({
            error: 'El horario seleccionado no es válido.'
        });
    }

    const datos = [paciente, documento, email, telefono];

    if (datos.some(dato =>
        typeof dato !== 'string' || !dato.trim()
    )) {
        return res.status(400).json({
            error: 'Completá todos los datos del paciente.'
        });
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        return res.status(400).json({
            error: 'El correo electrónico no es válido.'
        });
    }

    try {
        const resultado = crearReserva.run(
            idProfesional,
            fecha,
            hora,
            paciente.trim(),
            documento.trim(),
            email.trim(),
            telefono.trim()
        );

        const reserva = buscarReservaPorId.get(resultado.lastInsertRowid);

        return res.status(201).json({
            mensaje: 'Turno reservado correctamente.',
            reserva
        });
    } catch (error) {
        if (error.code === 'SQLITE_CONSTRAINT_UNIQUE') {
            return res.status(409).json({
                error: 'Ese horario acaba de ser reservado. Elegí otro.'
            });
        }

        console.error('Error al crear la reserva:', error);

        return res.status(500).json({
            error: 'No se pudo registrar la reserva.'
        });
    }
});

app.get('/api/reservas/:id', (req, res) => {
    const id = Number(req.params.id);

    if (!Number.isSafeInteger(id) || id <= 0) {
        return res.status(400).json({
            error: 'El código de reserva no es válido.'
        });
    }

    const reserva = buscarReservaPorId.get(id);

    if (!reserva) {
        return res.status(404).json({
            error: 'No se encontró esa reserva.'
        });
    }

    res.json({ reserva });
});

app.listen(PORT, () => {
    console.log(`SIGET disponible en http://localhost:${PORT}`);
});
