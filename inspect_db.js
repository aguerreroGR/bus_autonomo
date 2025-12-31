const db = require('./db');

async function listAllTables() {
    try {
        const [rows] = await db.query('SHOW TABLES');
        const tables = rows.map(r => Object.values(r)[0]);

        console.log('--- START TABLE LIST ---');
        tables.forEach(t => console.log(t));
        console.log('--- END TABLE LIST ---');

        process.exit(0);
    } catch (error) {
        console.error('Error:', error);
        process.exit(1);
    }
}

listAllTables();
