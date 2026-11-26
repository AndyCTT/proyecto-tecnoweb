/* Programa: src/backend/controllers/categorias.controller.js | Utilidad: Módulo componente de la plataforma Teatro UCB. */
'use strict';
const db = require('../config/database');
const { asyncHandler } = require('../utils/http');

exports.getCategorias = asyncHandler(async (req, res) => {
  const { rows } = await db.query(
    'SELECT id_categoria, nombre, slug, descripcion, orden FROM teatro.categorias ORDER BY orden ASC, nombre ASC'
  );
  res.json(rows);
});
