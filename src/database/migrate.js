/* Programa: src/database/migrate.js | Utilidad: Utilidad Node.js para ejecutar migraciones y carga inicial en PostgreSQL. */
'use strict';

const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '..', 'backend', '.env') });
const { Pool } = require('pg');
const fs = require('fs');

const pool = new Pool({
  host:     process.env.DB_HOST     || 'localhost',
  port:     parseInt(process.env.DB_PORT, 10) || 5432,
  database: process.env.DB_NAME     || 'teatro_ucb',
  user:     process.env.DB_USER     || 'postgres',
  password: process.env.DB_PASSWORD || 'postgres',
});

async function run() {
  const schema = fs.readFileSync(path.join(__dirname, 'schema.sql'), 'utf8');
  console.log('⏳ Aplicando schema.sql …');
  await pool.query(schema);
  console.log('✅ Esquema aplicado.');

  if (process.argv.includes('--seed')) {
    const seeds = fs.readFileSync(path.join(__dirname, 'seeds.sql'), 'utf8');
    console.log('⏳ Insertando seeds.sql …');
    await pool.query(seeds);
    console.log('✅ Datos de prueba insertados.');
  }
  await pool.end();
  console.log('✅ Migración completada.');
}

run().catch(err => {
  console.error('❌ Error en migración:', err.message);
  pool.end().finally(() => process.exit(1));
});
