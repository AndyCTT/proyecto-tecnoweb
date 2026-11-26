# Rama `src/database/`

Modelado relacional y scripts de base de datos PostgreSQL para **Primer Acto**:

- `schema.sql`: único esquema oficial vigente (DDL completo). Incluye tablas de `usuarios`, `obras`, `categorias`, `funciones_teatro`, `reservas_plazas`, `asistencias` (relacionada con `usuarios` y `obras`), `resenas`, `articulos_critica`, `planes`, `suscripciones`, `pagos`, `favoritos`, `historial_reproduccion`, `notificaciones` y la vista `v_asistencia_usuarios_obras`.
- `seeds.sql`: registros iniciales de prueba para poblar la base de datos.
- `migrate.js`: script Node.js para ejecutar la creación del esquema y carga de semillas.
