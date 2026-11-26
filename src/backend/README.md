# Rama `src/backend/`

Servidor API REST desarrollado en **Node.js + Express** para **Primer Acto**:

- `server.js`: punto de entrada del servidor HTTP, configuración de CORS, JSON y montaje de rutas.
- `config/`: conexión al pool de PostgreSQL (`database.js`).
- `controllers/`, `routes/` y `middleware/`: lógica de endpoints REST, validación JWT y manejo de errores.
- `package.json`: scripts dedicados para ejecutar, probar o migrar el backend.
