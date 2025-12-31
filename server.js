const express = require('express');
const cors = require('cors');
const db = require('./db');
require('dotenv').config();

const app = express();
const port = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());


// Authentication Middleware
const authenticateToken = (req, res, next) => {
    const token = req.headers['x-api-token'];

    if (token == null) return res.sendStatus(401); // Unauthorized if no token
    if (token !== process.env.API_TOKEN) return res.sendStatus(403); // Forbidden if invalid token

    next();
};

app.use(authenticateToken);

// Routes


// GET /api/vehicles
// Returns list of vehicles joined with their latest location
app.get('/api/vehicles', async (req, res) => {
    try {
        const { idempresa, idvehiculo } = req.query;

        let query = `
        SELECT 
          v.idempresa,
          v.idvehiculo,
          v.codbus,
          v.matricula,
          v.plazas,
          w.Lat,
          w.lon,
          w.velocidad,
          w.rumbo,
          w.deposito
        FROM gen_vehiculo v
        LEFT JOIN wholocations w ON v.idvehiculo = w.idvehiculo
      `;

        const params = [];
        const conditions = [];

        if (idempresa) {
            conditions.push('v.idempresa = ?');
            params.push(idempresa);
        }

        if (idvehiculo) {
            conditions.push('v.idvehiculo = ?');
            params.push(idvehiculo);
        }

        if (conditions.length > 0) {
            query += ' WHERE ' + conditions.join(' AND ');
        }

        const [rows] = await db.query(query, params);
        res.json(rows);
    } catch (error) {
        console.error('Error fetching vehicles:', error);
        res.status(500).json({ error: 'Internal Server Error' });
    }
});

// GET /api/vehicles/:id
// Returns details for a specific vehicle
app.get('/api/vehicles/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const query = `
      SELECT 
        v.idempresa,
        v.idvehiculo,
        v.codbus,
        v.matricula,
        v.plazas,
        w.Lat,
        w.lon,
        w.velocidad,
        w.rumbo,
        w.deposito
      FROM gen_vehiculo v
      LEFT JOIN wholocations w ON v.idvehiculo = w.idvehiculo
      WHERE v.idvehiculo = ?
    `;
        const [rows] = await db.query(query, [id]);

        if (rows.length === 0) {
            return res.status(404).json({ error: 'Vehicle not found' });
        }

        res.json(rows[0]);
    } catch (error) {
        console.error('Error fetching vehicle:', error);
        res.status(500).json({ error: 'Internal Server Error' });
    }
});

// GET /api/ruta/:idcita
// Returns route details for a specific appointment
app.get('/api/ruta/:idcita', async (req, res) => {
    try {
        const { idcita } = req.params;
        const query = `
            SELECT 
                v.email,
                v.demanda,
                p.stop_code as origen_stop_code,
                p.stop_name as origen_stop_name,
                p.stop_lat as origen_stop_lat,
                p.stop_lon as origen_stop_lon,
                p1.stop_code as destino_stop_code,
                p1.stop_name as destino_stop_name,
                p1.stop_lat as destino_stop_lat,
                p1.stop_lon as destino_stop_lon,
                DATE_FORMAT(v.Fecharutasube,'%d-%m-%Y %T') AS fechasalida,
                DATE_FORMAT(v.fecharutabaja,'%d-%m-%Y %T') AS fechallegada,
                CASE   
                    WHEN v.idestado=3 THEN 'RESERVA' 
                    WHEN v.idestado=5 THEN 'EN CURSO' 
                    WHEN v.idestado=6 THEN 'EN BUS' 
                    WHEN v.idestado=7 THEN 'FINALIZADO' 
                    WHEN v.idestado=4 THEN 'CANCELADO' 
                END AS estado, 
                h.codbus, 
                v.id 
            FROM gen_reservas v    
            LEFT OUTER JOIN gen_paradas p ON p.stop_id = v.idparadaorigen  
            LEFT OUTER JOIN gen_paradas p1 ON p1.stop_id =v.idparadadestino  
            LEFT OUTER JOIN gen_vehiculo h ON h.idvehiculo = v.idvehiculo  
            WHERE v.idcita = ? AND v.idestado IN (3, 5, 6, 7)  
            ORDER BY fechaSALIDA
        `;

        const [rows] = await db.query(query, [idcita]);
        res.json(rows);
    } catch (error) {
        console.error('Error fetching route:', error);
        res.status(500).json({ error: 'Internal Server Error' });
    }
});

app.listen(port, () => {
    console.log(`Server running on port ${port}`);
});
