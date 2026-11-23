/**
 * Servicio web de registro e inicio de sesión (caso – GA7-220501096-AA5-EV01)
 * Autor: Iván Gerardo Rodríguez Bustamante · ADSO ficha 3186596 · SENA Barrancabermeja
 *
 * Contexto: en mi Caja de Internet La 52 (caja.ivanrodriguez.app) cada colaborador
 * entra con su usuario y su clave. Este servicio aplica ese mismo caso de forma
 * independiente: registrar a un colaborador e iniciar sesión validando su contraseña.
 *
 * Endpoints:
 *   POST /api/registro  -> crea un usuario {usuario, contrasena}
 *   POST /api/login     -> valida las credenciales y responde si la autenticación fue satisfactoria
 *   GET  /api/salud     -> verifica que el servicio esté activo
 */
const express = require('express');
const bcrypt = require('bcryptjs');               // cifrado de contraseñas con sal
const { DatabaseSync } = require('node:sqlite');  // base de datos SQLite integrada en Node.js

const app = express();
app.use(express.json());                          // permite leer el cuerpo en formato JSON

// --- Base de datos -------------------------------------------------------
const db = new DatabaseSync(process.env.DB || 'usuarios.db');
db.exec(`CREATE TABLE IF NOT EXISTS usuarios (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  usuario TEXT NOT NULL UNIQUE,
  clave_hash TEXT NOT NULL,
  creado TEXT NOT NULL DEFAULT (datetime('now'))
)`);

// --- Validación común de los datos de entrada ---------------------------
function validar(body) {
  const { usuario, contrasena } = body || {};
  if (!usuario || !contrasena) return 'Debe enviar usuario y contrasena.';
  if (!/^[a-zA-Z0-9._@-]{4,40}$/.test(usuario)) return 'El usuario debe tener entre 4 y 40 caracteres sin espacios.';
  if (contrasena.length < 8) return 'La contraseña debe tener mínimo 8 caracteres.';
  return null;
}

// --- Registro ------------------------------------------------------------
app.post('/api/registro', (req, res) => {
  const error = validar(req.body);
  if (error) return res.status(400).json({ ok: false, mensaje: error });
  const { usuario, contrasena } = req.body;
  const existe = db.prepare('SELECT id FROM usuarios WHERE usuario = ?').get(usuario);
  if (existe) return res.status(409).json({ ok: false, mensaje: 'El usuario ya está registrado.' });
  const hash = bcrypt.hashSync(contrasena, 10);   // 10 rondas de sal
  const r = db.prepare('INSERT INTO usuarios (usuario, clave_hash) VALUES (?, ?)').run(usuario, hash);
  res.status(201).json({ ok: true, mensaje: 'Usuario registrado correctamente.', id: Number(r.lastInsertRowid) });
});

// --- Inicio de sesión ----------------------------------------------------
app.post('/api/login', (req, res) => {
  const { usuario, contrasena } = req.body || {};
  if (!usuario || !contrasena) return res.status(400).json({ ok: false, mensaje: 'Debe enviar usuario y contrasena.' });
  const u = db.prepare('SELECT * FROM usuarios WHERE usuario = ?').get(usuario);
  if (!u || !bcrypt.compareSync(contrasena, u.clave_hash)) {
    // mismo mensaje para usuario inexistente o clave errada (no revela cuál falló)
    return res.status(401).json({ ok: false, mensaje: 'Error en la autenticación.' });
  }
  res.json({ ok: true, mensaje: 'Autenticación satisfactoria.', usuario: u.usuario });
});

app.get('/api/salud', (req, res) => res.json({ ok: true, servicio: 'auth-caso', fecha: new Date().toISOString() }));

const PUERTO = process.env.PORT || 3000;
if (require.main === module) app.listen(PUERTO, () => console.log(`Servicio de autenticación en http://localhost:${PUERTO}`));
module.exports = app;
