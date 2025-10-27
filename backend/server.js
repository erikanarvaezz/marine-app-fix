// server.js
const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');
const app = express();
const port = 3001;

app.use(cors());
app.use(express.json());

// Configura tu conexión a MySQL
const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',        // tu usuario de MySQL
    password: "0000", // tu contraseña de MySQL
    database: 'marine_app'
});

db.connect(err => {
    if (err) console.error('Error conectando a MySQL:', err);
    else console.log('Conectado a MySQL correctamente');
});

// Endpoint para registrar usuarios
app.post('/register', (req, res) => {
    const { nombres, apellidos, grado, seccion, correo, contraseña } = req.body;
    const sql = 'INSERT INTO users (nombres, apellidos, grado, seccion, correo, contraseña) VALUES (?, ?, ?, ?, ?, ?)';
    db.query(sql, [nombres, apellidos, grado, seccion, correo, contraseña], (err, result) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json({ message: 'Usuario registrado correctamente' });
    });
});

// Endpoint para listar usuarios
app.get('/users', (req, res) => {
    db.query('SELECT * FROM users', (err, result) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json(result);
    });
});

app.listen(port, () => {
    console.log(`Servidor corriendo en http://localhost:${port}`);
});
