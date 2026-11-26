/* Programa: src/backend/utils/http.js | Utilidad: Módulo componente de la plataforma Teatro UCB. */
'use strict';

class ApiError extends Error {
  constructor(status, mensaje, detalles) {
    super(mensaje);
    this.status   = status;
    this.detalles = detalles;
  }
}

const asyncHandler = (fn) => (req, res, next) =>
  Promise.resolve(fn(req, res, next)).catch(next);

function aEnteroPositivo(valor) {
  const n = typeof valor === 'number' ? valor
    : (typeof valor === 'string' && /^\d+$/.test(valor.trim()) ? Number(valor.trim()) : NaN);
  return Number.isSafeInteger(n) && n > 0 ? n : NaN;
}

function aBooleano(valor) {
  if (typeof valor === 'boolean') return valor;
  if (valor === 'true')  return true;
  if (valor === 'false') return false;
  return undefined;
}

const escaparLike = (texto) => texto.replace(/[\\%_]/g, c => `\\${c}`);

module.exports = { ApiError, asyncHandler, aEnteroPositivo, aBooleano, escaparLike };
