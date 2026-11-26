/* Programa: src/backend/server.js | Utilidad: Servidor Express API REST para Teatro UCB. */
'use strict';

require('./config/database');
const express  = require('express');
const cors     = require('cors');
const db       = require('./config/database');
const logger   = require('./middleware/logger');
const { requiereAuth } = require('./middleware/auth.middleware');
const { ApiError }     = require('./utils/http');

const obrasCtrl      = require('./controllers/obras.controller');
const categoriasCtrl = require('./controllers/categorias.controller');
const favoritosCtrl  = require('./controllers/favoritos.controller');
const authCtrl       = require('./controllers/auth.controller');

const PORT    = process.env.PORT || 3000;
const VERSION = '3.0.0';

const ORIGENES_POR_DEFECTO = [
  'http://localhost:4200',
  'http://127.0.0.1:4200',
  'http://localhost:5500',
  'http://127.0.0.1:5500',
];
const origenesPermitidos = () =>
  process.env.CORS_ORIGINS
    ? process.env.CORS_ORIGINS.split(',').map(o => o.trim()).filter(Boolean)
    : ORIGENES_POR_DEFECTO;

const app = express();
app.disable('x-powered-by');

app.use(logger);
app.use(cors({
  origin:         (origin, cb) => cb(null, !origin || origenesPermitidos().includes(origin)),
  methods:        ['GET','POST','PUT','PATCH','DELETE','OPTIONS'],
  allowedHeaders: ['Content-Type','Authorization','Accept'],
  maxAge:         600,
}));
app.use(express.json({ limit: '100kb' }));

app.get('/api', (req, res) => {
  res.json({
    plataforma: 'Teatro UCB — API REST',
    version:    VERSION,
    stack:      'Node.js · Express · PostgreSQL (pg.Pool)',
    autenticacion: 'Authorization: Bearer <token>',
    endpoints: [
      'GET    /api/health',
      'GET    /api/categorias',
      'GET    /api/obras?categoria=&titulo=&estreno=&ppv=',
      'GET    /api/obras/destacadas',
      'GET    /api/obras/:id_o_slug',
      'POST   /api/auth/registro',
      'POST   /api/auth/login',
      'GET    /api/auth/me            [auth]',
      'GET    /api/favoritos          [auth]',
      'POST   /api/favoritos          [auth]',
      'DELETE /api/favoritos/:id_obra [auth]',
    ],
  });
});

app.get('/api/health', async (req, res) => {
  try {
    const { base } = await db.verificarConexion();
    res.json({ status: 'ok', baseDeDatos: base, timestamp: new Date().toISOString() });
  } catch {
    res.status(503).json({ status: 'degradado', baseDeDatos: 'sin conexión', timestamp: new Date().toISOString() });
  }
});

app.get('/api/categorias',         categoriasCtrl.getCategorias);
app.get('/api/obras/destacadas',   obrasCtrl.getDestacadas);
app.get('/api/obras',              obrasCtrl.getObras);
app.get('/api/obras/:id',          obrasCtrl.getObraPorId);

app.post('/api/auth/registro',     authCtrl.registro);
app.post('/api/auth/login',        authCtrl.login);
app.get ('/api/auth/me', requiereAuth, authCtrl.me);

app.get   ('/api/favoritos',           requiereAuth, favoritosCtrl.getFavoritos);
app.post  ('/api/favoritos',           requiereAuth, favoritosCtrl.agregarFavorito);
app.delete('/api/favoritos/:id_obra',  requiereAuth, favoritosCtrl.eliminarFavorito);

app.use((req, res) => {
  res.status(404).json({ error: `Ruta no encontrada: ${req.method} ${req.originalUrl}`, status: 404 });
});

const esErrorConexion = (err) =>
  ['ECONNREFUSED','ENOTFOUND','ETIMEDOUT','ECONNRESET'].includes(err.code) ||
  /^(08|57P|53)/.test(String(err.code)) ||
  /timeout exceeded|Connection terminated/i.test(err.message || '');

app.use((err, req, res, next) => {
  if (err instanceof ApiError) {
    const cuerpo = { error: err.message, status: err.status };
    if (err.detalles) cuerpo.detalles = err.detalles;
    return res.status(err.status).json(cuerpo);
  }
  if (err.type === 'entity.parse.failed') return res.status(400).json({ error: 'JSON inválido', status: 400 });
  if (err.type === 'entity.too.large')    return res.status(413).json({ error: 'Cuerpo demasiado grande', status: 413 });
  if (esErrorConexion(err)) {
    console.error('[503] BD no disponible:', err.message);
    return res.status(503).json({ error: 'Base de datos no disponible. Intenta nuevamente.', status: 503 });
  }
  console.error('[500]', err);
  res.status(500).json({ error: 'Error interno del servidor', status: 500 });
});

if (require.main === module) {
  if (!process.env.JWT_SECRET) {
    console.warn('⚠  JWT_SECRET no definido: usando clave de desarrollo. Defínelo en backend/.env');
  }
  const servidor = app.listen(PORT, async () => {
    console.log('═══════════════════════════════════════════════');
    console.log(` Teatro UCB API v${VERSION} → http://localhost:${PORT}/api`);
    console.log(` CORS: ${origenesPermitidos().join(', ')}`);
    try {
      const { base } = await db.verificarConexion();
      console.log(` ✅ PostgreSQL conectado (base: ${base})`);
    } catch (err) {
      console.error(` ✗ PostgreSQL NO responde: ${err.message}`);
      console.error('   Revisa backend/.env y ejecuta: npm run seed');
    }
    console.log('═══════════════════════════════════════════════');
  });
  const apagar = () => { servidor.close(() => db.cerrar().finally(() => process.exit(0))); };
  process.on('SIGINT',  apagar);
  process.on('SIGTERM', apagar);
}

module.exports = app;
