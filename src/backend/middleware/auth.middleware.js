/* Programa: src/backend/middleware/auth.middleware.js | Utilidad: Módulo componente de la plataforma Teatro UCB. */
'use strict';
const db  = require('../config/database');
const { ApiError, asyncHandler } = require('../utils/http');
const { verificarToken }         = require('../utils/seguridad');

const requiereAuth = asyncHandler(async (req, res, next) => {
  const m = /^Bearer\s+(.+)$/i.exec(req.headers.authorization || '');
  if (!m) throw new ApiError(401, 'Falta el encabezado Authorization: Bearer <token>');

  let payload;
  try { payload = verificarToken(m[1]); }
  catch { throw new ApiError(401, 'Token inválido o expirado'); }

  const { rows } = await db.query(
    'SELECT id_usuario, nombre, email, rol, foto_perfil, estado FROM teatro.usuarios WHERE id_usuario = $1',
    [Number(payload.sub)],
  );
  if (rows.length === 0)       throw new ApiError(401, 'Token inválido o expirado');
  if (rows[0].estado !== 'activo') throw new ApiError(403, 'La cuenta no está activa');

  req.usuario = rows[0];
  next();
});

module.exports = { requiereAuth };
