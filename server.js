const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');
const path = require('path');
const app = express();

// Configuración CORS para permitir peticiones desde Live Server (puerto 5500)
app.use(cors({
  origin: 'http://localhost:5500',
  methods: ['GET', 'POST'],
  allowedHeaders: ['Content-Type']
}));

// Middleware para recibir datos JSON y formularios
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

// Servir archivos estáticos desde /public
app.use(express.static(path.join(__dirname, 'public')));

// Conexión a MariaDB
const connection = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: '18122larrykun',
  database: 'pizzane',
  port: 3306
});

// Endpoint para registrar usuarios
app.post('/api/registro', (req, res) => {
  const { nombre, telefono, correo, direccion, nacimiento, usuario, password } = req.body;
  if (!nombre || !telefono || !correo || !direccion || !nacimiento || !usuario || !password) {
    return res.status(400).json({ message: 'Todos los campos son obligatorios.' });
  }
  const sql = `INSERT INTO usuarios (nombre, telefono, correo, direccion, nacimiento, usuario, password) VALUES (?, ?, ?, ?, ?, ?, ?)`;
  connection.query(sql, [nombre, telefono, correo, direccion, nacimiento, usuario, password], (err, results) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ message: 'Error al registrar usuario', error: err.sqlMessage });
    }
    res.json({ message: 'Usuario registrado exitosamente.' });
  });
});

// Endpoint para login
app.post('/api/login', (req, res) => {
  const { usuario, password } = req.body;
  if (!usuario || !password) {
    return res.status(400).json({ message: 'Usuario y contraseña obligatorios.' });
  }
  const sql = `SELECT id, nombre, usuario, correo, direccion, nacimiento, telefono FROM usuarios WHERE usuario = ? AND password = ?`;
  connection.query(sql, [usuario, password], (err, results) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ message: 'Error de servidor', error: err.sqlMessage });
    }
    if (results.length === 0) {
      return res.status(401).json({ message: 'Credenciales inválidas.' });
    }
    res.json({ user: results[0], message: 'Login exitoso' });
  });
});

// Endpoint para compras previas
app.get('/api/compras/:idUsuario', (req, res) => {
  const id = req.params.idUsuario;
  const sql = 'SELECT fecha, producto, total FROM compras WHERE id_usuario = ? ORDER BY fecha DESC';
  connection.query(sql, [id], (err, results) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ message: 'Error al obtener compras' });
    }
    res.json(results);
  });
});

// Inicia el servidor
app.listen(3000, () => {
  console.log('Servidor escuchando en http://localhost:3000');
});