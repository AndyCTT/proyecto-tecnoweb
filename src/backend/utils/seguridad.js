/* Programa: src/backend/utils/seguridad.js | Utilidad: Módulo componente de la plataforma Teatro UCB. */
'use strict';
const crypto     = require('crypto');
const { promisify } = require('util');
const jwt        = require('jsonwebtoken');

const scrypt     = promisify(crypto.scrypt);
const jwtSecret  = () => process.env.JWT_SECRET || 'dev-secret-solo-para-desarrollo';
const jwtExpira  = () => process.env.JWT_EXPIRES_IN || '12h';

async function hashPassword(password) {
  const sal  = crypto.randomBytes(16);
  const hash = await scrypt(password, sal, 64);
  return `scrypt$${sal.toString('hex')}$${hash.toString('hex')}`;
}

async function verificarPassword(password, guardado) {
  const [algoritmo, salHex, hashHex] = String(guardado || '').split('$');
  if (algoritmo !== 'scrypt' || !salHex || !hashHex) return false;
  const esperado = Buffer.from(hashHex, 'hex');
  if (esperado.length === 0) return false;
  const calculado = await scrypt(password, Buffer.from(salHex, 'hex'), esperado.length);
  return crypto.timingSafeEqual(calculado, esperado);
}

function firmarToken(usuario) {
  return jwt.sign({ rol: usuario.rol }, jwtSecret(), {
    algorithm: 'HS256',
    subject:   String(usuario.id_usuario),
    expiresIn: jwtExpira(),
  });
}

const verificarToken   = (token) => jwt.verify(token, jwtSecret(), { algorithms: ['HS256'] });
const usuarioPublico   = ({ password_key, ...pub }) => pub;

module.exports = { hashPassword, verificarPassword, firmarToken, verificarToken, usuarioPublico };
