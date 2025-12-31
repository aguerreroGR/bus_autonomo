const db = require('./db');
require('dotenv').config();

async function check() {
    try {
        const [rows] = await db.query('SELECT idcita, idestado FROM gen_reservas WHERE idestado IN (3, 5, 6, 7) LIMIT 5');
        console.log('Valid citas:', rows);
        process.exit(0);
    } catch (err) {
        console.error(err);
        process.exit(1);
    }
}

check();
