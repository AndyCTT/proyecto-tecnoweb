/* Programa: src/backend/controllers/auth.controller.js | Utilidad: Módulo componente de la plataforma Teatro UCB. */
'use strict';
const db = require('../config/database');
const { ApiError, asyncHandler } = require('../utils/http');
const { hashPassword, verificarPassword, firmarToken, usuarioPublico } = require('../utils/seguridad');

const EMAIL_RE     = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const FOTO_DEFAULT = 'img/avatars/default.png';
const HASH_FALSO   = `scrypt$${'00'.repeat(16)}$${'00'.repeat(64)}`;

exports.login = asyncHandler(async (req, res) => {
  const { email = '', password = '' } = req.body || {};
  const mail = String(email).trim().toLowerCase();
  if (!mail || !password) throw new ApiError(400, 'Correo y contraseña son obligatorios');

  const { rows } = await db.query(
    `SELECT id_usuario, nombre, email, password_key, rol, foto_perfil, estado
       FROM teatro.usuarios WHERE LOWER(email) = $1`, [mail]);
  const u = rows[0];
  const ok = await verificarPassword(password, u ? u.password_key : HASH_FALSO);
  if (!u || !ok) throw new ApiError(401, 'Correo o contraseña incorrectos');
  if (u.estado !== 'activo') throw new ApiError(403, 'La cuenta no está activa');
  res.json({ mensaje: 'Autenticación exitosa', token: firmarToken(u), usuario: usuarioPublico(u) });
});

exports.registro = asyncHandler(async (req, res) => {
  const { nombre = '', email = '', password = '' } = req.body || {};
  const n = String(nombre).trim(), m = String(email).trim().toLowerCase(), pw = String(password);
  const err = {};
  if (!n || n.length > 100)         err.nombre   = 'Obligatorio, máximo 100 caracteres';
  if (!EMAIL_RE.test(m) || m.length > 150) err.email = 'Correo electrónico inválido';
  if (pw.length < 8 || pw.length > 128)    err.password = 'Entre 8 y 128 caracteres';
  if (Object.keys(err).length) throw new ApiError(400, 'Datos inválidos', err);

  const key = await hashPassword(pw);
  const { rows } = await db.query(
    `INSERT INTO teatro.usuarios (nombre, email, password_key, rol, foto_perfil)
     VALUES ($1,$2,$3,'usuario',$4)
     ON CONFLICT (email) DO NOTHING
     RETURNING id_usuario, nombre, email, rol, foto_perfil, estado`,
    [n, m, key, FOTO_DEFAULT]);
  if (!rows.length) throw new ApiError(409, 'Ya existe una cuenta con ese correo');
  res.status(201).json({ token: firmarToken(rows[0]), usuario: rows[0] });
});

exports.me = (req, res) => res.json(req.usuario);
