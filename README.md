# Primer Acto — Plataforma de Streaming Teatral

**Tecnologías Web I [SIS-214] | Universidad Católica Boliviana "San Pablo" | Desarrollado por The Fourth wall**

Aplicación web multiplataforma para la gestión de cartelera teatral, reproducción audiovisual, calendario de funciones, reserva de butacas con confirmación independiente por asistente, historial de asistencia, membresías, reseñas y panel administrativo de base de datos.

---

## Equipo de Desarrollo

| Integrante | Rol | Entregables principales |
|---|---|---|
| Antonio Vargas | Database Consults (SQL y Modelado) | `src/database/schema.sql`, `src/database/seeds.sql` |
| Dylan Ortuño | Backend y API REST (Node.js / Express) | `src/backend/server.js`, controladores y rutas |
| Andy Burgoa | Frontend Client (CSS y DOM dinámico) | `src/assets/css/`, servicios y diseño responsivo |
| Kael López | UI/UX y Layout (HTML5, Tema Claro/Oscuro) | Vistas, componentes de perfil y boletos |
| Fernando Barrientos | Frontend Client (JS y Reproductor) | Catálogo, reproductor, reseñas y lógica modular |

---

## Estructura General del Proyecto

```text
webPage/
├── angular.json                Configuración de Angular CLI
├── package.json                Dependencias y scripts del proyecto
├── tsconfig.json               Configuración base de TypeScript
├── README.md                   Documentación principal del proyecto
├── assets/                     Recursos estáticos compartidos (CSS, imágenes, video)
├── doc/                        Documentación técnica complementaria
├── ev/                         Documento de evaluación técnica (ev.txt)
├── public/                     Recursos públicos estáticos
└── src/                        Código fuente principal
    ├── index.html              Punto de entrada HTML único
    ├── main.js                 Motor principal SPA (Live Server / JS modular)
    ├── app.js                  Controlador modular de interfaz y base de datos local
    ├── main.jsx / App.jsx      Punto de entrada y componente raíz en React
    ├── main.ts                 Bootstrap standalone de Angular
    ├── app/                    Componentes y páginas Angular
    ├── assets/                 Hojas de estilo modulares, imágenes y video
    ├── backend/                Servidor Express API REST
    ├── context/                Contexto de autenticación React
    ├── data/                   Datos semilla de obras, funciones y reseñas
    ├── database/               Esquema PostgreSQL (schema.sql, seeds.sql, migrate.js)
    └── environments/           Configuración de entornos
```

---

## Arranque Rápido

### 1. Modo Estático / Live Server
Abrir `src/index.html` con **Open with Live Server** en VS Code.

### 2. Servidor Backend y Base de Datos (Opcional)
```bash
npm install
npm run db:migrate
npm run db:seed
npm run backend:dev
```

### 3. Servidor Angular
```bash
npm start
```

---

## Diseño Multiplataforma

- **Ordenador (`> 1024px`)**: cabecera compacta en una sola línea, grillas amplias y tablas administrativas completas.
- **Tablet (`<= 1024px`)**: menú hamburguesa superior, ocultación del subtítulo institucional en cabecera y tuplas administrativas convertidas en botones desplegables con resumen.
- **Celular (`<= 640px`)**: puerta/telón del inicio reducida y elevada, salto de línea limpio en el subtítulo del Hero, selector de tema claro/oscuro ubicado dentro del perfil, pestañas de tablas por iconos y scrollbars independientes en la ventana de Base de Datos.
