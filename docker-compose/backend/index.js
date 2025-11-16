const express = require('express');
const { Pool } = require('pg');

const app = express();
const port = 3000;

// Configuration de la base PostgreSQL
const pool = new Pool({
  host: process.env.DB_HOST || 'db', // 'db' si Docker Compose
  port: process.env.DB_PORT || 5432,
  user: process.env.DB_USER || 'postgres',
  password: process.env.DB_PASSWORD || 'postgres',
  database: process.env.DB_NAME || 'myapp',
});

// Route de test
app.get('/test-db', async (req, res) => {
  try {
    const result = await pool.query('SELECT NOW()');
    res.json({ success: true, time: result.rows[0].now });
  } catch (err) {
    console.error('Erreur PostgreSQL:', err);
    res.status(500).json({ success: false, error: err.message });
  }
});

app.listen(port, () => {
  console.log(`Serveur backend lancé sur http://localhost:${port}`);
});

