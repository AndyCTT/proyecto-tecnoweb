/* Programa: src/backend/controllers/favoritos.controller.js | Utilidad: Módulo componente de la plataforma Teatro UCB. */
'use strict';
const db = require('../config/database');
const { ApiError, asyncHandler, aEnteroPositivo } = require('../utils/http');

exports.getFavoritos = asyncHandler(async (req, res) => {
  const { rows } = await db.query(
    `SELECT f.id_favorito, f.creado_en AS agregado_en,
            o.id_obra, o.titulo, o.slug, o.sinopsis, o.duracion_min,
            o.director, o.anio_estreno, o.clasificacion,
            o.poster_url, o.banner_url, o.video_url,
            o.es_destacada, o.es_estreno, o.requiere_ppv,
            c.nombre AS categoria, c.slug AS categoria_slug
       FROM teatro.favoritos f
       JOIN teatro.obras      o ON o.id_obra      = f.id_obra
       JOIN teatro.categorias c ON c.id_categoria = o.id_categoria
      WHERE f.id_usuario = $1
      ORDER BY f.creado_en DESC, f.id_favorito DESC`,
    [req.usuario.id_usuario],
  );
  res.json(rows);
});

exports.agregarFavorito = asyncHandler(async (req, res) => {
  const idObra = aEnteroPositivo((req.body || {}).id_obra);
  if (Number.isNaN(idObra)) throw new ApiError(400, 'Datos inválidos', { id_obra: 'Entero positivo requerido' });
  const obra = await db.query('SELECT 1 FROM teatro.obras WHERE id_obra = $1', [idObra]);
  if (!obra.rowCount) throw new ApiError(404, `La obra '${idObra}' no existe`);
  const ins = await db.query(
    `INSERT INTO teatro.favoritos (id_usuario, id_obra)
     VALUES ($1,$2) ON CONFLICT (id_usuario, id_obra) DO NOTHING
     RETURNING id_favorito, id_usuario, id_obra, creado_en`,
    [req.usuario.id_usuario, idObra],
  );
  if (ins.rowCount === 1) return res.status(201).json({ mensaje: 'Obra agregada a favoritos', favorito: ins.rows[0] });
  const ex = await db.query(
    'SELECT id_favorito, id_usuario, id_obra, creado_en FROM teatro.favoritos WHERE id_usuario=$1 AND id_obra=$2',
    [req.usuario.id_usuario, idObra]);
  return res.json({ mensaje: 'La obra ya estaba en favoritos', favorito: ex.rows[0] });
});

exports.eliminarFavorito = asyncHandler(async (req, res) => {
  const idObra = aEnteroPositivo(req.params.id_obra);
  if (Number.isNaN(idObra)) throw new ApiError(400, "El parámetro 'id_obra' debe ser un entero positivo");
  const r = await db.query(
    'DELETE FROM teatro.favoritos WHERE id_usuario=$1 AND id_obra=$2',
    [req.usuario.id_usuario, idObra]);
  if (!r.rowCount) throw new ApiError(404, 'La obra no está en tu lista de favoritos');
  res.status(204).end();
});
