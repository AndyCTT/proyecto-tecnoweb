/* Programa: src/backend/middleware/logger.js | Utilidad: Módulo componente de la plataforma Teatro UCB. */
'use strict';
module.exports = function logger(req, res, next) {
  if (process.env.LOG_REQUESTS === 'false') return next();
  const inicio = process.hrtime.bigint();
  res.on('finish', () => {
    const ms = Number(process.hrtime.bigint() - inicio) / 1e6;
    console.log(`[${new Date().toISOString()}] ${req.method} ${req.originalUrl} → ${res.statusCode} (${ms.toFixed(1)} ms)`);
  });
  next();
};
