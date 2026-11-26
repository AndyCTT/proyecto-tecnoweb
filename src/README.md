# Rama `src/`

Código fuente principal de **Primer Acto**:

- `index.html`: documento HTML único de entrada para Live Server y Angular.
- `main.js` y `app.js`: motor SPA modular (catálogo, calendario, reserva de butacas, Mis boletos, perfil con historial de asistencia, reseñas y consola administrativa de BD).
- `main.jsx` y `App.jsx`: punto de entrada y componente raíz en React.
- `main.ts` y `styles.css`: arranque y estilos globales de Angular standalone.

## Subramas de `src/`
- `app/`: páginas y componentes Angular.
- `assets/`: sistema de diseño CSS, imágenes y video.
- `backend/`: API REST con Node.js y Express.
- `context/`: contexto de autenticación React (`AuthContext.jsx`).
- `data/`: catálogo inicial de obras, funciones y reseñas (`obrasData.js`).
- `database/`: esquema PostgreSQL (`schema.sql`), datos semilla (`seeds.sql`) y migraciones (`migrate.js`).
- `environments/`: configuración de entorno de desarrollo y producción.
