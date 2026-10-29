
const Database = require('better-sqlite3');
const path = require('path');

const db = new Database(path.join(__dirname, 'siget.db'));

try {
    const corregir = db.transaction(() => {
        const total = db.prepare(
            'SELECT COUNT(*) AS total FROM reservas'
        ).get().total;

        if (total > 0) {
            throw new Error(
                'Hay reservas registradas. No se modificó la base de datos.'
            );
        }

        db.prepare('DELETE FROM profesionales').run();

        db.prepare(
            "DELETE FROM sqlite_sequence WHERE name = 'profesionales'"
        ).run();

        const insertar = db.prepare(`
            INSERT INTO profesionales (nombre, especialidad)
            VALUES (?, ?)
        `);

        insertar.run('Dra. Laura Gómez', 'Clínica médica');
        insertar.run('Dr. Martín Pérez', 'Cardiología');
        insertar.run('Dra. Sofía Ruiz', 'Pediatría');

        db.exec(`
            CREATE UNIQUE INDEX IF NOT EXISTS
            idx_profesionales_nombre
            ON profesionales(nombre)
        `);
    });

    corregir();

    console.log('Corrección completada.');
    console.table(
        db.prepare(
            'SELECT id, nombre, especialidad FROM profesionales ORDER BY id'
        ).all()
    );
} catch (error) {
    console.error('Error:', error.message);
    process.exitCode = 1;
} finally {
    db.close();
}
