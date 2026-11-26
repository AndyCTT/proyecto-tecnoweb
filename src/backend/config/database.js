/* Programa: src/backend/config/database.js | Utilidad: Configuración de conexión al pool de base de datos PostgreSQL. */
'use strict';

const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const { Pool } = require('pg');

function construirConfig() {
  const comun = {
    max:                    parseInt(process.env.DB_POOL_MAX, 10) || 10,
    idleTimeoutMillis:      30000,
    connectionTimeoutMillis: 5000,
    ssl: process.env.DB_SSL === 'true' ? { rejectUnauthorized: false } : undefined,
  };
  if (process.env.DATABASE_URL) return { connectionString: process.env.DATABASE_URL, ...comun };
  return {
    host:     process.env.DB_HOST     || 'localhost',
    port:     parseInt(process.env.DB_PORT, 10) || 5432,
    database: process.env.DB_NAME     || 'teatro_ucb',
    user:     process.env.DB_USER     || 'postgres',
    password: process.env.DB_PASSWORD || 'postgres',
    ...comun,
  };
}

const pool = new Pool(construirConfig());

pool.on('connect', (client) => {
  client.query('SET search_path TO teatro, public').catch(e =>
    console.error('[PostgreSQL] No se pudo fijar search_path:', e.message));
});
pool.on('error', (err) => {
  console.error('[PostgreSQL] Error en cliente inactivo:', err.message);
});

const query = (texto, parametros = []) => pool.query(texto, parametros);

async function verificarConexion() {
  const { rows } = await pool.query('SELECT current_database() AS base, NOW() AS ahora');
  return rows[0];
}

const cerrar = () => pool.end();
module.exports = { pool, query, verificarConexion, cerrar };
