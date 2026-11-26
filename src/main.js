/* Programa: src/main.js | Utilidad: Motor principal de interfaz, catálogo, calendario, reservas, historial, reseñas y panel administrativo de Primer Acto. */

(function () {
  function mountApp() {
    const root = document.getElementById('root') || document.body;
    if (!document.querySelector('app-root')) {
      root.innerHTML = "<app-root>\n\n    <nav class=\"navbar\" role=\"banner\">\n      <div class=\"navbar__inner\">\n        <a href=\"javascript:void(0)\" class=\"navbar__brand\" aria-label=\"Primer Acto\"\n          onclick=\"handleClickBrandUCB(event)\" style=\"gap: 16px;\">\n          <div class=\"navbar__brand-icon ucb-official-brand-icon\" aria-hidden=\"true\"\n            style=\"width:36px; height:36px; border-radius:8px; background:rgba(0,82,137,0.14); border:1px solid rgba(242,194,48,0.4); display:flex; align-items:center; justify-content:center; overflow:hidden; padding:2px; flex-shrink:0; cursor:pointer;\"\n            title=\"Logo Oficial UCB \u00b7 Clic para abrir Base de Datos\">\n            <img src=\"assets/images/logo-ucb.png\" alt=\"Escudo Oficial Universidad Cat\u00f3lica Boliviana San Pablo\"\n              class=\"navbar__brand-logo\"\n              style=\"width:30px; height:30px; object-fit:contain; filter:drop-shadow(0 2px 4px rgba(0,0,0,0.3));\">\n          </div>\n          <div style=\"margin-left: 6px;\">\n            <div class=\"navbar__brand-name\">PRIMER ACTO <b>UCB</b></div>\n            <div class=\"navbar__brand-sub\">Universidad Cat\u00f3lica Boliviana \"San Pablo\"</div>\n          </div>\n        </a>\n\n        \n        <div id=\"navbar-reloj-box\" onclick=\"abrirControlTiempoNavbar()\"\n          style=\"display:flex; flex-direction:column; align-items:center; justify-content:center; padding:2px 10px; background:rgba(255,255,255,0.035); border:1px solid rgba(242,194,48,0.22); border-radius:10px; margin:0 12px; line-height:1.2; user-select:none; position:relative; cursor:pointer; transition:all 0.2s ease;\"\n          title=\"Hacer clic para manipular la fecha y hora del sistema\">\n          <span id=\"reloj-hora\"\n            style=\"font-family:'JetBrains Mono',monospace; font-size:14px; font-weight:700; color:var(--color-ucb-dorado, #F2C230); letter-spacing:1px;\">--:--:--</span>\n          <span id=\"reloj-fecha\"\n            style=\"font-size:10.5px; font-weight:500; color:#94A3B8; text-transform:capitalize; margin-top:1px;\">--</span>\n          <span id=\"reloj-desfase-indicador\"\n            style=\"display:none; position:absolute; bottom:-7px; background:#EF4444; color:#fff; font-size:8.5px; font-weight:800; padding:1px 5px; border-radius:6px; letter-spacing:0.4px; box-shadow:0 2px 4px rgba(0,0,0,0.5);\">--</span>\n        </div>\n\n        <ul class=\"navbar__links\" role=\"navigation\" aria-label=\"Navegaci\u00f3n principal por pantallas\">\n          <li><a href=\"javascript:void(0)\" class=\"navbar__link is-active\" id=\"nav-btn-inicio\"\n              onclick=\"navegarAPantalla('inicio')\">Inicio</a></li>\n          <li><a href=\"javascript:void(0)\" class=\"navbar__link\" id=\"nav-btn-catalogo\"\n              onclick=\"navegarAPantalla('catalogo')\">Cat\u00e1logo</a></li>\n          <li><a href=\"javascript:void(0)\" class=\"navbar__link\" id=\"nav-btn-calendario\"\n              onclick=\"navegarAPantalla('calendario')\">Calendario</a></li>\n          <li><a href=\"javascript:void(0)\" class=\"navbar__link\" id=\"nav-btn-membresias\"\n              onclick=\"navegarAPantalla('membresias')\">Membres\u00edas</a></li>\n          <li><a href=\"javascript:void(0)\" class=\"navbar__link\" id=\"nav-btn-boletos\"\n              onclick=\"navegarAPantalla('boletos')\">Mis boletos</a></li>\n        </ul>\n\n        <div class=\"navbar__actions\" style=\"display:flex; align-items:center; gap:12px;\">\n          <button type=\"button\" class=\"navbar__mobile-toggle\" id=\"navbar-mobile-toggle\" onclick=\"toggleMobileNav()\" aria-label=\"Men\u00fa de navegaci\u00f3n\">\u2630</button>\n\n          <div style=\"position:relative;\">\n            <button type=\"button\" class=\"btn-icon\" id=\"notif-bell-btn\" onclick=\"toggleDropdownNotificaciones(event)\"\n              aria-label=\"Notificaciones\"\n              title=\"Notificaciones: Ver recordatorios de obras adquiridas e invitaciones de confirmaci\u00f3n de asistencia\">\n              <svg width=\"20\" height=\"20\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"\n                stroke-linecap=\"round\" stroke-linejoin=\"round\">\n                <path d=\"M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9\"></path>\n                <path d=\"M13.73 21a2 2 0 0 1-3.46 0\"></path>\n              </svg>\n              <span id=\"notif-badge-contador\" class=\"notif-badge-pill is-empty\">0</span>\n            </button>\n\n\n            <div class=\"notif-dropdown\" id=\"dropdown-notificaciones\" style=\"display:none;\"\n              onclick=\"event.stopPropagation()\">\n              <div class=\"notif-dropdown-header\">\n                <div style=\"display:flex; align-items:center; gap:8px;\">\n                  <span style=\"font-size:16px;\">\ud83d\udd14</span>\n                  <strong style=\"font-size:14px; color:#F8FAFC; letter-spacing:0.3px;\">Notificaciones</strong>\n                </div>\n                <span id=\"notif-badge-header\"\n                  style=\"background:rgba(242,194,48,0.18); border:1px solid var(--color-ucb-dorado); color:var(--color-ucb-dorado); font-size:11px; font-weight:700; padding:2px 8px; border-radius:10px;\">0\n                  activas</span>\n              </div>\n\n\n              <div id=\"notif-lista-contenedor\" class=\"notif-lista-contenedor\">\n\n              </div>\n\n              <div class=\"notif-dropdown-footer\">\n                <button type=\"button\" class=\"btn-notif-link\"\n                  onclick=\"navegarAPantalla('calendario'); cerrarDropdownNotificaciones();\">\n                  \ud83d\udcc5 Ver en Calendario\n                </button>\n                <button type=\"button\" class=\"btn-notif-link\"\n                  onclick=\"navegarAPantalla('catalogo'); cerrarDropdownNotificaciones();\">\n                  \ud83c\udf9f\ufe0f Explorar Cartelera\n                </button>\n              </div>\n            </div>\n          </div>\n\n\n          <button type=\"button\" class=\"btn btn-login\" id=\"header-login-btn\" onclick=\"abrirModalLogin()\"\n            aria-label=\"Iniciar sesi\u00f3n en Primer Acto\">\n            <svg class=\"login-icon\" width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\"\n              stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\">\n              <path d=\"M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2\"></path>\n              <circle cx=\"12\" cy=\"7\" r=\"4\"></circle>\n            </svg>\n            <span>Ingresar</span>\n          </button>\n\n\n          <div class=\"user-session\" id=\"header-user-session\" style=\"display:none; cursor:pointer;\"\n            onclick=\"toggleUserDropdown()\" title=\"Administrar cuenta y miembros\">\n            <div class=\"user-avatar-circle\" id=\"header-user-avatar\">AV</div>\n            <span class=\"user-name\" id=\"header-user-name\">Antonio Vargas</span>\n            <button type=\"button\" class=\"btn-logout\" id=\"logout-btn\"\n              onclick=\"event.stopPropagation(); cerrarSesion();\">Cerrar Sesi\u00f3n</button>\n          </div>\n\n\n          <button type=\"button\" class=\"btn-icon\" id=\"theme-btn\" onclick=\"toggleTheme()\" aria-label=\"Cambiar tema\"\n            title=\"Cambiar a modo claro/oscuro\">\n            <svg id=\"i-moon\" width=\"20\" height=\"20\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\"\n              stroke-width=\"2\">\n              <path d=\"M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z\" />\n            </svg>\n          </button>\n        </div>\n      </div>\n    </nav>\n\n\n    <div class=\"user-dropdown\" id=\"user-dropdown\">\n      <div class=\"user-dropdown-header\">\n        <h4 id=\"dd-user-name\">Antonio Vargas</h4>\n        <p id=\"dd-user-email\">antonio.vargas@ucb.edu.bo</p>\n        <span\n          style=\"display:inline-block; margin-top:8px; background:#005289; color:#F2C230; font-size:11px; padding:3px 10px; border-radius:4px; font-weight:600;\"\n          id=\"dd-user-badge\">Plan Estudiantil UCB</span>\n      </div>\n\n      <div style=\"font-size:13px; color:#94A3B8; margin-bottom:12px;\">\n        <span>\u2665 Favoritos guardados: <strong id=\"dd-fav-count\" style=\"color:#fff;\">0</strong></span>\n      </div>\n\n      <button type=\"button\" class=\"btn btn--outline\"\n        style=\"width:100%; justify-content:center; margin-bottom:12px; padding:8px;\"\n        onclick=\"navegarAPantalla('perfil'); toggleUserDropdown();\">\n        👤 Ir a Mi Perfil e Historial\n      </button>\n\n      <button type=\"button\" class=\"btn btn--outline mobile-only-theme-btn\" style=\"width:100%; justify-content:center; margin-bottom:10px; padding:8px;\" onclick=\"toggleTheme()\">\ud83c\udf13 Cambiar Tema (Claro / Oscuro)</button>\n\n      <button class=\"btn-dropdown-logout\" onclick=\"cerrarSesion()\">Cerrar Sesi\u00f3n</button>\n    </div>\n\n\n    <section id=\"pantalla-inicio\" class=\"pantalla-view activa\" role=\"region\" aria-label=\"Pantalla de Inicio\">\n\n      <div class=\"hero-container-spacious\" id=\"hero\">\n\n        <video id=\"bg-video\" class=\"bg-video hero-video-bg\" autoplay loop muted playsinline preload=\"auto\"\n          src=\"assets/video/hero-teatro-ucb.mp4\"\n          poster=\"https://lh3.googleusercontent.com/d/1sgwrGopvO_UW5Bo4L1pZhkArX7RsNhZy\" aria-hidden=\"true\">\n          <source src=\"assets/video/hero-teatro-ucb.mp4\" type=\"video/mp4\">\n          <source src=\"app/video/hero-teatro-ucb.mp4\" type=\"video/mp4\">\n          <source src=\"video/hero-teatro-ucb.mp4\" type=\"video/mp4\">\n          <source\n            src=\"https://drive.usercontent.google.com/download?id=1sgwrGopvO_UW5Bo4L1pZhkArX7RsNhZy&export=download\"\n            type=\"video/mp4\">\n          <source src=\"https://drive.google.com/uc?export=download&id=1sgwrGopvO_UW5Bo4L1pZhkArX7RsNhZy\"\n            type=\"video/mp4\">\n        </video>\n\n\n        <div class=\"capa hero-video-overlay\" aria-hidden=\"true\"></div>\n\n\n        <iframe id=\"bg-video-iframe\" class=\"bg-video-iframe\" src=\"about:blank\"\n          data-src=\"https://drive.google.com/file/d/1sgwrGopvO_UW5Bo4L1pZhkArX7RsNhZy/preview?autoplay=1&mute=1\"\n          loading=\"lazy\" allow=\"autoplay; encrypted-media\" aria-hidden=\"true\" tabindex=\"-1\">\n        </iframe>\n\n        <div class=\"hero-info-box animate__animated animate__fadeInUp\">\n          <div style=\"margin-bottom:16px;\">\n            <p class=\"eyebrow\"\n              style=\"margin:0; color:var(--color-ucb-dorado); font-size:12px; letter-spacing:3.2px; font-weight:700;\">\n              TU ESCENARIO DIGITAL <span\n                style=\"display:inline-block; width:30px; height:1px; margin:0 10px 3px; background:var(--color-ucb-dorado); vertical-align:middle;\"></span>\n              CARTELERA ONLINE\n            </p>\n          </div>\n          <h1 class=\"hero-title-large\">\n            El teatro se vive<br><em style=\"color:var(--color-ucb-dorado); font-style:normal;\">en cada historia.</em>\n          </h1>\n          <p class=\"hero-desc-spacious\">\n            Descubre nuevas obras, encuentra tus favoritas y contin\u00faa disfrutando donde lo dejaste. Conectamos a la\n            comunidad universitaria con las mejores producciones de artes esc\u00e9nicas de Bolivia y el mundo en alta\n            definici\u00f3n.\n          </p>\n        </div>\n\n\n        <div class=\"hero__visual\"\n          style=\"display:flex; flex-direction:column; justify-content:center; align-items:center;\">\n          <div class=\"compuerta-portal-wrapper animate__animated animate__zoomIn\" id=\"hero-compuerta-portal\"\n            onclick=\"abrirCompuertasYIrACatalogo()\"\n            onkeydown=\"if(event.key==='Enter'||event.key===' '){event.preventDefault(); abrirCompuertasYIrACatalogo();}\"\n            role=\"button\" tabindex=\"0\" title=\"Pasa el cursor para abrir el tel\u00f3n e ingresar a la Cartelera\"\n            aria-label=\"Tel\u00f3n de Primer Acto. Pasa el cursor para abrirlo e ingresar a la Cartelera\">\n\n            <div class=\"art-arch compuerta-portal\">\n\n              <div class=\"compuerta-escenario\">\n                <div class=\"escenario-glow\"></div>\n                <span class=\"escenario-badge\">CARTELERA ACTIVA</span>\n                <div class=\"escenario-bloque-catalogo\">\n                  <div class=\"escenario-icono\">\ud83c\udfad</div>\n                  <strong class=\"escenario-titulo\">ENTRAR A LA<br>CARTELERA</strong>\n                </div>\n              </div>\n\n\n              <div class=\"telon-bambalinon\">\n                <div class=\"telon-fleco-dorado\"></div>\n              </div>\n\n\n              <div class=\"compuerta-hoja compuerta-hoja--izq\">\n                <div class=\"telon-pliegues\"></div>\n                <div class=\"telon-abrazadera telon-abrazadera--izq\">\n                  <div class=\"telon-cordon\"></div>\n                  <div class=\"telon-borla\"></div>\n                </div>\n              </div>\n\n\n              <div class=\"compuerta-hoja compuerta-hoja--der\">\n                <div class=\"telon-pliegues\"></div>\n                <div class=\"telon-abrazadera telon-abrazadera--der\">\n                  <div class=\"telon-cordon\"></div>\n                  <div class=\"telon-borla\"></div>\n                </div>\n              </div>\n            </div>\n          </div>\n        </div>\n      </div>\n    </section>\n\n\n    <section id=\"pantalla-catalogo\" class=\"pantalla-view\" role=\"region\" aria-label=\"Pantalla de Cat\u00e1logo\">\n      <div class=\"section-heading\"\n        style=\"margin-bottom:3rem; display:flex; justify-content:space-between; align-items:flex-end; flex-wrap:wrap; gap:1.5rem;\">\n        <div>\n          <p class=\"section-kicker\">EXPLORACI\u00d3N DE CARTELERA</p>\n          <h2 class=\"section-title\" style=\"font-size:2.8rem;\">Cat\u00e1logo de Obras Teatrales</h2>\n          <p class=\"section-sub\" style=\"font-size:1.1rem; max-width:700px;\">\n            Filtra por g\u00e9nero teatral, busca por t\u00edtulo o dramaturgo, reserva tu plaza con membres\u00eda o reproduce en modo\n            cinematogr\u00e1fico.\n          </p>\n        </div>\n        <button type=\"button\" class=\"btn btn--outline\" onclick=\"cargarDatos()\" title=\"Sincronizar con base de datos\">\n          \u21bb Actualizar Cat\u00e1logo\n        </button>\n      </div>\n\n\n      <div id=\"director-tools-bar\" class=\"director-tools-bar\"\n        style=\"display:none; margin-bottom:2.5rem; background:linear-gradient(90deg, rgba(242,194,48,0.12) 0%, rgba(0,82,137,0.18) 100%); border:1px solid rgba(242,194,48,0.4); border-radius:16px; padding:1.4rem 2rem; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:1.2rem; box-shadow:0 8px 30px rgba(0,0,0,0.3);\">\n        <div style=\"display:flex; align-items:center; gap:14px;\">\n          <div\n            style=\"width:48px; height:48px; border-radius:50%; background:rgba(242,194,48,0.2); border:1.5px solid var(--color-ucb-dorado); display:flex; align-items:center; justify-content:center; font-size:24px;\">\n            \ud83c\udfad\n          </div>\n          <div>\n            <div style=\"display:flex; align-items:center; gap:8px;\">\n              <strong style=\"color:#F2C230; font-size:1.15rem; letter-spacing:0.3px;\">Panel de Direcci\u00f3n Esc\u00e9nica\n                UCB</strong>\n              <span\n                style=\"background:var(--color-ucb-dorado); color:#0B1020; font-size:10px; font-weight:800; padding:2px 8px; border-radius:12px; text-transform:uppercase;\">Director\n                / Administrador</span>\n            </div>\n            <p style=\"color:#CBD5E1; font-size:13.5px; margin:2px 0 0;\">\n              Cuenta con privilegios activos para <strong>registrar y publicar nuevas producciones</strong> en el\n              cat\u00e1logo oficial de Primer Acto.\n            </p>\n          </div>\n        </div>\n        <button type=\"button\" class=\"btn btn--gold\" onclick=\"abrirModalRegistrarObra()\"\n          style=\"padding:12px 24px; font-size:14px; font-weight:700; display:inline-flex; align-items:center; gap:8px;\">\n          <span style=\"font-size:18px;\">\u2795</span> Registrar Nueva Obra al Cat\u00e1logo\n        </button>\n      </div>\n\n\n      <div\n        style=\"background:rgba(255,255,255,0.025); border:1px solid rgba(255,255,255,0.08); border-radius:16px; padding:2rem; margin-bottom:3.5rem;\">\n        <div style=\"display:flex; gap:1.5rem; margin-bottom:1.8rem; flex-wrap:wrap;\">\n          <div class=\"search-box\" style=\"flex:1; min-height:56px; padding:0 20px;\">\n            <svg width=\"22\" height=\"22\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\">\n              <circle cx=\"11\" cy=\"11\" r=\"8\" />\n              <line x1=\"21\" y1=\"21\" x2=\"16.65\" y2=\"16.65\" />\n            </svg>\n            <input type=\"search\" id=\"buscador\" placeholder=\"Buscar t\u00edtulo\"\n              style=\"font-size:15px; margin-left:10px; background:transparent !important; border:none !important; outline:none !important; color:#F8FAFC !important; width:100%;\">\n          </div>\n          <button type=\"button\" class=\"chip\" id=\"btn-favs-filter\" onclick=\"toggleSoloFavoritos()\"\n            style=\"padding:0 24px; min-height:56px; font-size:14px; font-weight:600;\">\n            \u2665 Ver Solo Mis Favoritos\n          </button>\n        </div>\n\n\n        <div style=\"display:flex; align-items:center; gap:1rem; flex-wrap:wrap;\">\n          <span\n            style=\"font-size:13px; color:#94A3B8; font-weight:600; text-transform:uppercase; letter-spacing:1px;\">G\u00e9nero:</span>\n          <div class=\"chips-container\" id=\"chips-container\" style=\"display:flex; gap:0.75rem; flex-wrap:wrap;\">\n            <button type=\"button\" class=\"chip is-active\" data-cat=\"todos\" onclick=\"filtrarPorCategoria('todos')\">Todos\n              los g\u00e9neros</button>\n            <button type=\"button\" class=\"chip\" data-cat=\"drama\" onclick=\"filtrarPorCategoria('drama')\">Drama</button>\n            <button type=\"button\" class=\"chip\" data-cat=\"comedia\"\n              onclick=\"filtrarPorCategoria('comedia')\">Comedia</button>\n            <button type=\"button\" class=\"chip\" data-cat=\"musical\"\n              onclick=\"filtrarPorCategoria('musical')\">Musical</button>\n            <button type=\"button\" class=\"chip\" data-cat=\"stand-up\"\n              onclick=\"filtrarPorCategoria('stand-up')\">Stand-Up</button>\n            <button type=\"button\" class=\"chip\" data-cat=\"clasico\"\n              onclick=\"filtrarPorCategoria('clasico')\">Cl\u00e1sico</button>\n            <button type=\"button\" class=\"chip\" data-cat=\"transcurridas\" onclick=\"filtrarPorCategoria('transcurridas')\">Temporadas Concluidas</button>\n          </div>\n        </div>\n      </div>\n\n      <div class=\"catalogo-count\" id=\"count-label\"\n        style=\"font-size:15px; color:#94A3B8; margin-bottom:1.5rem; font-family:'JetBrains Mono',monospace;\">Cargando\n        cat\u00e1logo...</div>\n\n\n      <div class=\"obras-grid-spacious\" id=\"cards-container\"></div>\n    </section>\n\n\n    <section id=\"pantalla-calendario\" class=\"pantalla-view\" role=\"region\" aria-label=\"Pantalla de Calendario\">\n      <div class=\"section-heading\"\n        style=\"margin-bottom:2rem; display:flex; justify-content:space-between; align-items:flex-end; flex-wrap:wrap; gap:1.5rem;\">\n        <div>\n          <p class=\"section-kicker\">CARTELERA Y FUNCIONES EN VIVO</p>\n          <h2 class=\"section-title\" style=\"font-size:2.8rem;\">Calendario de Obras Teatrales</h2>\n          <p class=\"section-sub\" style=\"font-size:1.1rem; max-width:760px;\">\n            Consulta las fechas oficiales en que se presentan las obras teatrales registradas en Primer Acto. Visualiza\n            en este calendario cu\u00e1ndo se efect\u00faa la obra que reservaste con tu butaca y plaza confirmada.\n          </p>\n        </div>\n        <div style=\"display:flex; gap:10px; flex-wrap:wrap;\">\n          <button type=\"button\" class=\"btn btn--gold\" id=\"btn-vista-mes\" onclick=\"cambiarVistaCalendario('mes')\">\n            \ud83d\udcc5 Vista Mensual\n          </button>\n          <button type=\"button\" class=\"btn btn--outline\" id=\"btn-vista-lista\" onclick=\"cambiarVistaCalendario('lista')\">\n            \ud83d\udccb Lista de Funciones\n          </button>\n        </div>\n      </div>\n\n\n      <div id=\"calendario-reservas-banner\"></div>\n\n\n      <div class=\"calendario-header-bar\">\n        <div class=\"calendario-nav-month\">\n          <button type=\"button\" class=\"btn btn--outline\" style=\"padding:6px 14px; font-size:13px;\"\n            onclick=\"cambiarMesCalendario(-1)\" title=\"Mes anterior\">\u25c0 Anterior</button>\n          <h3 class=\"calendario-mes-titulo\" id=\"calendario-mes-label\">Noviembre 2026</h3>\n          <button type=\"button\" class=\"btn btn--outline\" style=\"padding:6px 14px; font-size:13px;\"\n            onclick=\"cambiarMesCalendario(1)\" title=\"Mes siguiente\">Siguiente \u25b6</button>\n        </div>\n\n        <div style=\"display:flex; align-items:center; gap:8px; flex-wrap:wrap;\">\n          <button type=\"button\" class=\"chip is-active\" id=\"chip-cal-todos\"\n            onclick=\"filtrarFuncionesCalendario('todos')\">Todas las Obras</button>\n          <button type=\"button\" class=\"chip\" id=\"chip-cal-reservas\"\n            onclick=\"filtrarFuncionesCalendario('solo_reservas')\">\u2b50 Mis Obras Reservadas</button>\n          <button type=\"button\" class=\"chip\" id=\"chip-cal-drama\"\n            onclick=\"filtrarFuncionesCalendario('drama')\">Drama</button>\n          <button type=\"button\" class=\"chip\" id=\"chip-cal-comedia\"\n            onclick=\"filtrarFuncionesCalendario('comedia')\">Comedia</button>\n          <button type=\"button\" class=\"chip\" id=\"chip-cal-musical\"\n            onclick=\"filtrarFuncionesCalendario('musical')\">Musical</button>\n        </div>\n      </div>\n\n\n      <div id=\"calendario-vista-mes-wrapper\" style=\"display:block;\">\n        <div class=\"calendario-dias-semana\">\n          <div>Lun</div>\n          <div>Mar</div>\n          <div>Mi\u00e9</div>\n          <div>Jue</div>\n          <div>Vie</div>\n          <div>S\u00e1b</div>\n          <div>Dom</div>\n        </div>\n        <div class=\"calendario-grid-cells\" id=\"calendario-grid-cells\"></div>\n      </div>\n\n\n      <div id=\"calendario-vista-lista-wrapper\" style=\"display:none;\">\n        <div class=\"funciones-lista-grid\" id=\"funciones-lista-container\"></div>\n      </div>\n    </section>\n\n\n    <section id=\"pantalla-membresias\" class=\"pantalla-view\" role=\"region\" aria-label=\"Pantalla de Membres\u00edas\">\n      <div class=\"section-heading section-heading--center\" style=\"margin-bottom:4rem;\">\n        <p class=\"section-kicker\">ACCESO Y SUSCRIPCIONES</p>\n        <h2 class=\"section-title\" style=\"font-size:3rem;\">Planes de Espectador Teatral</h2>\n        <p class=\"section-sub\" style=\"font-size:1.15rem; max-width:750px; margin:1rem auto 0; line-height:1.7;\">\n          Apoya la producci\u00f3n cultural universitaria y disfruta de acceso ilimitado a todo el repertorio en alta\n          definici\u00f3n, con sonido inmersivo y conversatorios.\n        </p>\n      </div>\n\n      <div class=\"planes-grid-spacious\">\n\n        <article class=\"plan-card-spacious\" id=\"card-plan-platea-estudiantil\">\n          <span class=\"badge badge--blue\" style=\"align-self:flex-start; margin-bottom:1.5rem;\">Comunidad\n            Estudiantil</span>\n          <h3 style=\"font-size:1.6rem; color:#F8FAFC; margin:0 0 0.8rem;\">Platea Estudiantil</h3>\n          <p style=\"color:#94A3B8; font-size:0.95rem; line-height:1.6; margin:0 0 2rem; min-height:50px;\">\n            Acceso ilimitado para estudiantes regulares de la Universidad Cat\u00f3lica Boliviana con correo institucional.\n          </p>\n          <div\n            style=\"font-size:3.2rem; font-weight:800; color:var(--color-ucb-dorado); margin-bottom:1.5rem; display:flex; align-items:baseline; gap:6px;\">\n            99 <span style=\"font-size:1rem; color:#94A3B8; font-weight:500;\">BOB / mes</span>\n          </div>\n          <ul\n            style=\"list-style:none; padding:0; margin:0 0 2.5rem; display:flex; flex-direction:column; gap:14px; color:#CBD5E1; font-size:0.95rem; flex:1;\">\n            <li>\u2713 Cat\u00e1logo teatral completo en Full HD (1080p)</li>\n            <li>\u2713 Telemetr\u00eda de avance y sincronizaci\u00f3n</li>\n            <li>\u2713 Acceso simult\u00e1neo en hasta 2 dispositivos</li>\n            <li>\u2713 Fichas de cr\u00e9ditos y elencos completos</li>\n          </ul>\n          <button type=\"button\" class=\"btn btn--primary\" style=\"width:100%; justify-content:center; padding:14px;\"\n            onclick=\"suscribirse(1)\">\n            Activar Platea Estudiantil\n          </button>\n        </article>\n\n\n        <article class=\"plan-card-spacious featured\">\n          <span class=\"badge badge--gold\" style=\"align-self:flex-start; margin-bottom:1.5rem;\">\u2605 Membres\u00eda\n            Recomendada</span>\n          <h3 style=\"font-size:1.6rem; color:#F8FAFC; margin:0 0 0.8rem;\">Plan Anual</h3>\n          <p style=\"color:#94A3B8; font-size:0.95rem; line-height:1.6; margin:0 0 2rem; min-height:50px;\">\n            Para amantes de las artes esc\u00e9nicas y comunidad UCB. Cobertura anual preferencial con acceso a todas las\n            funciones y estrenos de la cartelera.\n          </p>\n          <div\n            style=\"font-size:3.2rem; font-weight:800; color:var(--color-ucb-dorado); margin-bottom:1.5rem; display:flex; align-items:baseline; gap:6px;\">\n            549 <span style=\"font-size:1rem; color:#94A3B8; font-weight:500;\">BOB / a\u00f1o</span>\n          </div>\n          <ul\n            style=\"list-style:none; padding:0; margin:0 0 2.5rem; display:flex; flex-direction:column; gap:14px; color:#CBD5E1; font-size:0.95rem; flex:1;\">\n            <li>\u2713 Todas las ventajas de Platea Estudiantil</li>\n            <li>\u2713 Calidad 4K Ultra HD y sonido surround espacial</li>\n            <li>\u2713 Acceso liberado a todas las obras PPV en vivo</li>\n            <li>\u2713 Descarga de dossiers pedag\u00f3gicos y an\u00e1lisis de texto</li>\n            <li>\u2713 Pase doble a una funci\u00f3n presencial por semestre</li>\n          </ul>\n          <button type=\"button\" class=\"btn btn--gold\" style=\"width:100%; justify-content:center; padding:14px;\"\n            onclick=\"suscribirse(2)\">\n            Contratar Plan Anual\n          </button>\n        </article>\n\n\n        <article class=\"plan-card-spacious\">\n          <span class=\"badge badge--green\" style=\"align-self:flex-start; margin-bottom:1.5rem;\">Pase Por Evento</span>\n          <h3 style=\"font-size:1.6rem; color:#F8FAFC; margin:0 0 0.8rem;\">Pase Funci\u00f3n PPV</h3>\n          <p style=\"color:#94A3B8; font-size:0.95rem; line-height:1.6; margin:0 0 2rem; min-height:50px;\">\n            Acceso individual para disfrutar de una obra estelar espec\u00edfica sin suscripci\u00f3n peri\u00f3dica durante 24 horas.\n          </p>\n          <div\n            style=\"font-size:3.2rem; font-weight:800; color:var(--color-ucb-dorado); margin-bottom:1.5rem; display:flex; align-items:baseline; gap:6px;\">\n            59 <span style=\"font-size:1rem; color:#94A3B8; font-weight:500;\">BOB / 24 hrs</span>\n          </div>\n          <ul\n            style=\"list-style:none; padding:0; margin:0 0 2.5rem; display:flex; flex-direction:column; gap:14px; color:#CBD5E1; font-size:0.95rem; flex:1;\">\n            <li>\u2713 Acceso a 1 montaje esc\u00e9nico seleccionado</li>\n            <li>\u2713 Sin renovaci\u00f3n autom\u00e1tica ni cargos recurrentes</li>\n            <li>\u2713 Calidad Full HD en navegador y m\u00f3vil</li>\n            <li>\u2713 Ficha t\u00e9cnica completa del elenco</li>\n          </ul>\n          <button type=\"button\" class=\"btn btn--outline\" style=\"width:100%; justify-content:center; padding:14px;\"\n            onclick=\"suscribirse(3)\">\n            Comprar Pase Individual\n          </button>\n        </article>\n      </div>\n    </section>\n\n\n        <section id=\"pantalla-boletos\" class=\"pantalla-view\" role=\"region\" aria-label=\"Pantalla de Mis Boletos\">\n      <div class=\"section-heading\" style=\"margin-bottom:2.2rem; display:flex; justify-content:space-between; align-items:flex-end; flex-wrap:wrap; gap:1rem;\">\n        <div>\n          <p class=\"section-kicker\">ENTRADAS Y PASES ELECTR\u00d3NICOS</p>\n          <h2 class=\"section-title\" style=\"font-size:2.6rem;\">Mis boletos</h2>\n          <p class=\"section-sub\" style=\"font-size:1.05rem; max-width:720px;\">Consulta los boletos de las obras teatrales que adquiriste, verifica tu butaca y consulta los detalles de tu entrada.</p>\n        </div>\n        <button type=\"button\" class=\"btn btn--gold\" onclick=\"navegarAPantalla('catalogo')\">\ud83c\udfad Explorar Cartelera</button>\n      </div>\n      <div id=\"mis-boletos-grid\" class=\"obras-grid-spacious\"></div>\n    </section>\n\n\n    <section id=\"pantalla-perfil\" class=\"pantalla-view\" role=\"region\" aria-label=\"Pantalla de Perfil de Usuario\">\n      <div class=\"section-heading\" style=\"margin-bottom:3rem;\">\n        <p class=\"section-kicker\">PANEL DEL ESPECTADOR</p>\n        <h2 class=\"section-title\" style=\"font-size:2.8rem;\">Mi Cuenta y Biblioteca Personal</h2>\n      </div>\n\n      <div style=\"display:grid; grid-template-columns:320px 1fr; gap:3rem; margin-bottom:4rem;\" id=\"perfil-layout\">\n\n        <div\n          style=\"background:rgba(255,255,255,0.035); border:1px solid rgba(255,255,255,0.1); border-radius:18px; padding:2.5rem; height:fit-content;\">\n          <div style=\"text-align:center; margin-bottom:2rem;\">\n            <div\n              style=\"width:80px; height:80px; border-radius:50%; background:var(--color-ucb-azul); color:var(--color-ucb-dorado); border:2px solid var(--color-ucb-dorado); display:grid; place-items:center; font-size:2rem; font-weight:800; margin:0 auto 1rem;\"\n              id=\"perfil-avatar\">\n              AV\n            </div>\n            <h3 style=\"font-size:1.4rem; color:#F8FAFC; margin:0 0 4px;\" id=\"perfil-nombre\">Antonio Vargas</h3>\n            <p style=\"color:#94A3B8; font-size:0.9rem;\" id=\"perfil-email\">antonio.vargas@ucb.edu.bo</p>\n            <span\n              style=\"display:inline-block; margin-top:10px; background:rgba(0,82,137,0.4); border:1px solid #00B5D8; color:#00B5D8; font-size:12px; padding:4px 12px; border-radius:20px; font-weight:600;\"\n              id=\"perfil-plan\">\n              Plan Estudiantil UCB\n            </span>\n          </div>\n\n          <div\n            style=\"border-top:1px solid rgba(255,255,255,0.08); padding-top:1.5rem; display:flex; flex-direction:column; gap:12px; font-size:0.9rem; color:#CBD5E1;\">\n            <div>\ud83c\udfdb\ufe0f Instituci\u00f3n: <strong>UCB La Paz</strong></div>\n            <div>\ud83c\udfac Estado de Cuenta: <strong style=\"color:#4ade80;\">Activo</strong></div>\n            <div>\ud83d\udd10 Seguridad: <strong style=\"color:var(--color-ucb-dorado);\">Verificada</strong></div>\n          </div>\n\n          <button type=\"button\" class=\"btn btn--outline mobile-only-theme-btn\" style=\"width:100%; justify-content:center; margin-top:1.2rem; padding:10px;\" onclick=\"toggleTheme()\">\ud83c\udf13 Cambiar Tema (Claro / Oscuro)</button>\n\n          <button type=\"button\" class=\"btn-dropdown-logout\" style=\"margin-top:2rem;\" onclick=\"cerrarSesion()\">\n            Cerrar Sesi\u00f3n\n          </button>\n        </div>\n\n\n        <div>\n          <div\n            style=\"display:flex; gap:1rem; border-bottom:1px solid rgba(255,255,255,0.1); padding-bottom:1rem; margin-bottom:2.5rem;\">\n            <button type=\"button\" class=\"chip is-active\" id=\"tab-perfil-favs\" onclick=\"mostrarPestanaPerfil('favs')\"\n              style=\"padding:10px 20px;\">\n              \u2665 Mis Obras Favoritas (<span id=\"perfil-favs-count\">0</span>)\n            </button>\n            <button type=\"button\" class=\"chip\" id=\"tab-perfil-history\" onclick=\"mostrarPestanaPerfil('history')\"\n              style=\"padding:10px 20px;\">\n              🎭 Historial\n            </button>\n          </div>\n\n          <div id=\"perfil-favs-content\">\n            <div class=\"obras-grid-spacious\" id=\"perfil-favs-grid\"></div>\n          </div>\n\n          <div id=\"perfil-history-content\" style=\"display:none;\">\n            <div\n              style=\"background:rgba(255,255,255,0.02); border:1px solid rgba(255,255,255,0.08); border-radius:14px; padding:2rem;\"\n              id=\"perfil-history-list\">\n              <p style=\"color:#94A3B8;\">Cargando historial de obras asistidas...</p>\n            </div>\n          </div>\n        </div>\n      </div>\n    </section>\n\n    <footer class=\"footer\" id=\"site-footer\">\n      <div class=\"footer-grid\">\n        <div class=\"footer-brand\">\n          <div class=\"footer-brand__name\">Primer Acto</div>\n          <div class=\"footer-academic\">\n            Universidad Cat\u00f3lica Boliviana \"San Pablo\" \u00b7 Sede La Paz\n          </div>\n        </div>\n\n        <div class=\"footer-contacto\">\n          <h4 class=\"footer-heading\">Contacto Institucional</h4>\n          <p class=\"footer-contacto-text\">\n            \ud83d\udccd Av. 14 de Septiembre N\u00b0 4807, Obrajes.<br>\n            \ud83c\udfdb\ufe0f La Paz, Bolivia<br>\n            \u2709\ufe0f <a href=\"mailto:teatro@ucb.edu.bo\" class=\"footer-link\">teatro@ucb.edu.bo</a> \u00b7 \ud83d\udcde (+591) 2 2782222\n          </p>\n        </div>\n      </div>\n      <div class=\"footer-bottom-bar\">\n        <span>\u00a9 2026 Primer Acto \u00b7 Universidad Cat\u00f3lica Boliviana \"San Pablo\"</span>\n        <span>Desarrollado por The Fourth wall</span>\n      </div>\n    </footer>\n\n\n    <div class=\"modal-backdrop is-hidden\" id=\"login-modal\" role=\"dialog\" aria-modal=\"true\">\n      <div class=\"auth-card\" id=\"login-card\"\n        style=\"margin:auto; max-width:460px; max-height:90vh; overflow-y:auto; padding:1.8rem 2.2rem; position:relative; box-sizing:border-box;\">\n        <button type=\"button\" class=\"modal-close\" onclick=\"cerrarModalLogin()\"\n          style=\"position:absolute; top:16px; right:16px;\">\u00d7</button>\n\n        \n        <div class=\"auth-tabs\" role=\"tablist\">\n          <button type=\"button\" class=\"auth-tab active\" id=\"tab-btn-login\" onclick=\"cambiarAuthTab('login')\"\n            style=\"display:flex; align-items:center; justify-content:center; text-align:center;\">Iniciar Sesi\u00f3n</button>\n          <button type=\"button\" class=\"auth-tab\" id=\"tab-btn-register\" onclick=\"cambiarAuthTab('register')\"\n            style=\"display:flex; align-items:center; justify-content:center; text-align:center;\">Registrar\n            Usuario</button>\n        </div>\n\n        \n        <div id=\"view-login\">\n          <div class=\"auth-header\" style=\"margin-bottom:1.2rem;\">\n            <h1 class=\"auth-title\">Iniciar Sesi\u00f3n</h1>\n          </div>\n\n          \n          <div id=\"login-membership-alert\"\n            style=\"display:none; background:rgba(242,194,48,0.14); border:1px solid var(--color-ucb-dorado); border-radius:12px; padding:12px 16px; margin-bottom:1.2rem; text-align:left;\">\n            <div style=\"display:flex; align-items:center; gap:8px; margin-bottom:4px;\">\n              <span style=\"font-size:1.2rem;\">\u26a0\ufe0f</span>\n              <strong style=\"color:var(--color-ucb-dorado); font-size:13px; letter-spacing:0.5px;\">INICIO DE SESI\u00d3N\n                REQUERIDO</strong>\n            </div>\n            <p style=\"color:#F8FAFC; font-size:12.5px; margin:0; line-height:1.5;\">\n              Ingresa a tu cuenta para continuar con la suscripci\u00f3n a <strong id=\"alert-membership-plan-name\"\n                style=\"color:var(--color-ucb-dorado);\"></strong>.\n            </p>\n          </div>\n\n          <form class=\"auth-form\" id=\"login-form\" onsubmit=\"handleLoginSubmit(event)\">\n            <div class=\"form-group\">\n              <label for=\"login-email\">Correo Electr\u00f3nico</label>\n              <input type=\"email\" id=\"login-email\" name=\"email\" class=\"form-input\" required autocomplete=\"email\"\n                placeholder=\"Ingrese su correo\">\n            </div>\n\n            <div class=\"form-group\">\n              <label for=\"login-password\">Contrase\u00f1a</label>\n              <div style=\"position:relative; display:flex; align-items:center;\">\n                <input type=\"password\" id=\"login-password\" name=\"password\" class=\"form-input\" required\n                  autocomplete=\"current-password\" placeholder=\"Ingresa tu contrase\u00f1a\" style=\"padding-right:42px;\">\n                <button type=\"button\" class=\"btn-toggle-eye\" onclick=\"toggleVisibilidadPassword('login-password', this)\" title=\"Mostrar / Ocultar contrase\u00f1a\"\n                  style=\"position:absolute; right:8px; background:none; border:none; color:#94A3B8; cursor:pointer; padding:6px; display:flex; align-items:center; justify-content:center; transition:color 0.2s ease;\">\n                  <svg class=\"eye-icon\" width=\"19\" height=\"19\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\">\n                    <path d=\"M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z\"></path>\n                    <circle cx=\"12\" cy=\"12\" r=\"3\"></circle>\n                  </svg>\n                </button>\n              </div>\n            </div>\n\n            <div class=\"auth-actions\">\n              <button type=\"submit\" id=\"login-submit-btn\" class=\"btn btn-auth-submit\"\n                style=\"display:flex; align-items:center; justify-content:center; text-align:center; width:100%;\">Iniciar\n                Sesi\u00f3n</button>\n            </div>\n          </form>\n\n          \n          <button type=\"button\" class=\"btn-guest\" onclick=\"iniciarComoInvitado()\"\n            style=\"display:flex; align-items:center; justify-content:center; text-align:center;\">\n            <svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\">\n              <path d=\"M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2\"></path>\n              <circle cx=\"12\" cy=\"7\" r=\"4\"></circle>\n            </svg>\n            Continuar como Invitado\n          </button>\n        </div>\n\n        \n        <div id=\"view-register\" style=\"display:none;\">\n          <div class=\"auth-header\" style=\"margin-bottom:0.8rem;\">\n            <h1 class=\"auth-title\" style=\"font-size:1.45rem; margin-bottom:0.2rem;\">Crear Cuenta</h1>\n            <p class=\"auth-subtitle\" style=\"font-size:0.8rem; margin:0;\">Completa tus datos para incorporarte a la tabla de usuarios de Primer Acto</p>\n          </div>\n\n\n          <div id=\"register-membership-alert\"\n            style=\"display:none; background:rgba(242,194,48,0.14); border:1px solid var(--color-ucb-dorado); border-radius:10px; padding:8px 12px; margin-bottom:0.8rem; text-align:left;\">\n            <div style=\"display:flex; align-items:center; gap:8px; margin-bottom:2px;\">\n              <span style=\"font-size:1.1rem;\">\u26a0\ufe0f</span>\n              <strong style=\"color:var(--color-ucb-dorado); font-size:12px; letter-spacing:0.5px;\">REGISTRO PARA\n                MEMBRES\u00cdA</strong>\n            </div>\n            <p style=\"color:#F8FAFC; font-size:11.5px; margin:0; line-height:1.4;\">\n              Crea tu cuenta institucional o personal para activar <strong id=\"alert-reg-membership-plan-name\"\n                style=\"color:var(--color-ucb-dorado);\"></strong>.\n            </p>\n          </div>\n\n          <form class=\"auth-form\" id=\"register-form\" onsubmit=\"handleRegisterSubmit(event)\">\n            <div class=\"form-group\" style=\"margin-bottom:0.65rem;\">\n              <label for=\"reg-nombre\" style=\"font-size:0.78rem; margin-bottom:0.25rem;\">Nombre Completo</label>\n              <input type=\"text\" id=\"reg-nombre\" name=\"nombre\" class=\"form-input\" style=\"padding:0.55rem 0.85rem; font-size:0.88rem;\" required\n                placeholder=\"Nombre Completo\">\n            </div>\n\n            <div class=\"form-group\" style=\"margin-bottom:0.65rem;\">\n              <label for=\"reg-email\" style=\"font-size:0.78rem; margin-bottom:0.25rem;\">Correo Electr\u00f3nico</label>\n              <input type=\"email\" id=\"reg-email\" name=\"email\" class=\"form-input\" style=\"padding:0.55rem 0.85rem; font-size:0.88rem;\" required\n                placeholder=\"Correo Electr\u00f3nico\" oninput=\"actualizarDeteccionRolRegister()\">\n            </div>\n\n            <div class=\"form-group\" style=\"margin-bottom:0.65rem;\">\n              <label for=\"reg-rol\" style=\"font-size:0.78rem; margin-bottom:0.25rem;\">Tipo de Usuario / Perfil de Acceso</label>\n              <select id=\"reg-rol\" name=\"rol\" class=\"form-input\" style=\"background:#131B2E; color:#fff; padding:0.55rem 0.85rem; font-size:0.88rem;\"\n                onchange=\"actualizarDeteccionRolRegister(true)\">\n                <option value=\"espectador_universitario\">\ud83c\udf93 Estudiante Regular UCB</option>\n                <option value=\"espectador_regular\">\ud83d\udc64 Espectador Regular</option>\n                <option value=\"director\">\ud83c\udfad Director / Guionista</option>\n                <option value=\"critico\">\ud83d\udd8b\ufe0f Cr\u00edtico Teatral / Prensa Especializada</option>\n              </select>\n            </div>\n\n            <div style=\"display:grid; grid-template-columns:1fr 1fr; gap:10px; margin-bottom:0.75rem;\">\n              <div class=\"form-group\" style=\"margin-bottom:0;\">\n                <label for=\"reg-password\" style=\"font-size:0.78rem; margin-bottom:0.25rem;\">Contrase\u00f1a</label>\n                <input type=\"password\" id=\"reg-password\" name=\"password\" class=\"form-input\" style=\"padding:0.55rem 0.85rem; font-size:0.88rem;\" required\n                  placeholder=\"M\u00ednimo 6 caracteres\">\n              </div>\n\n              <div class=\"form-group\" style=\"margin-bottom:0;\">\n                <label for=\"reg-confirm\" style=\"font-size:0.78rem; margin-bottom:0.25rem;\">Confirmar</label>\n                <div style=\"position:relative; display:flex; align-items:center;\">\n                  <input type=\"password\" id=\"reg-confirm\" name=\"confirm\" class=\"form-input\" style=\"padding:0.55rem 2.2rem 0.55rem 0.85rem; font-size:0.88rem;\" required\n                    placeholder=\"Repite contrase\u00f1a\">\n                  <button type=\"button\" class=\"btn-toggle-eye\" onclick=\"toggleVisibilidadPassword('reg-confirm', this)\" title=\"Mostrar / Ocultar\"\n                    style=\"position:absolute; right:4px; background:none; border:none; color:#94A3B8; cursor:pointer; padding:4px; display:flex; align-items:center;\">\n                    <svg class=\"eye-icon\" width=\"16\" height=\"16\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\">\n                      <path d=\"M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z\"></path>\n                      <circle cx=\"12\" cy=\"12\" r=\"3\"></circle>\n                    </svg>\n                  </button>\n                </div>\n              </div>\n            </div>\n\n            <div class=\"auth-actions\" style=\"margin-top:0.4rem;\">\n              <button type=\"submit\" id=\"register-submit-btn\" class=\"btn btn-auth-submit\" style=\"padding:0.65rem 1rem; font-size:0.92rem; font-weight:700;\">Registrar y Acceder</button>\n            </div>\n          </form>\n\n          <button type=\"button\" class=\"btn-guest\" onclick=\"iniciarComoInvitado()\" style=\"margin-top:0.5rem; padding:0.5rem;\">\n            Continuar como Invitado\n          </button>\n\n          <div class=\"auth-footer-link\" style=\"margin-top:0.5rem;\">\n            <p class=\"auth-switch-text\" style=\"font-size:0.8rem; margin:0;\">\u00bfYa tienes una cuenta registrada? <a href=\"javascript:void(0)\"\n                onclick=\"cambiarAuthTab('login')\" class=\"auth-link\">Iniciar Sesi\u00f3n</a></p>\n          </div>\n        </div>\n      </div>\n    </div>\n\n\n    <div class=\"modal-backdrop is-hidden\" id=\"alert-not-found-modal\" role=\"dialog\" aria-modal=\"true\"\n      style=\"z-index:10000;\" onclick=\"if(event.target === this) cerrarAlertModal()\">\n      <div class=\"auth-card\"\n        style=\"margin:auto; max-width:480px; text-align:center; border:2px solid #F2C230; animation: modal-in 0.25s ease; position:relative; padding:2.4rem 2.2rem; box-sizing:border-box;\">\n        <button type=\"button\" class=\"modal-close\" onclick=\"cerrarAlertModal()\"\n          style=\"position:absolute; top:18px; right:18px;\" title=\"Cerrar\">\u00d7</button>\n        <span style=\"font-size:3rem; display:block; margin-bottom:12px;\">\u26a0\ufe0f</span>\n        <h2 style=\"color:#F8FAFC; font-size:1.6rem; margin-bottom:0.5rem; font-weight:800;\">Usuario No Registrado</h2>\n        <p style=\"color:#CBD5E1; font-size:0.92rem; line-height:1.6; margin-bottom:1.5rem;\" id=\"alert-not-found-msg\">\n          El correo ingresado no se encuentra cargado en la tabla de usuarios de Primer Acto.\n        </p>\n\n        <div style=\"display:flex; flex-direction:column; gap:10px;\">\n          <button type=\"button\" class=\"btn btn-auth-submit\" onclick=\"procederConRegistroDesdeAlerta()\">\n            \ud83d\udcdd Registrar Esta Cuenta Ahora\n          </button>\n          <button type=\"button\" class=\"btn-guest\" onclick=\"iniciarComoInvitado(); cerrarAlertModal();\">\n            \ud83c\udfad Continuar como Invitado\n          </button>\n          <button type=\"button\" class=\"btn btn--outline\" style=\"width:100%; justify-content:center; padding:10px;\"\n            onclick=\"cerrarAlertModal()\">\n            Volver e intentar de nuevo\n          </button>\n        </div>\n      </div>\n    </div>\n\n\n    <div class=\"modal-backdrop is-hidden\" id=\"alert-resena-acceso-modal\" role=\"dialog\" aria-modal=\"true\" style=\"z-index:25000;\" onclick=\"if(event.target === this) cerrarModalAlertaResena()\">\n      <div class=\"auth-card\" style=\"margin:auto; max-width:460px; text-align:center; border:2px solid #F2C230; animation: modal-in 0.25s ease; position:relative; padding:2.2rem 2rem; box-sizing:border-box;\">\n        <button type=\"button\" class=\"modal-close\" onclick=\"cerrarModalAlertaResena()\" style=\"position:absolute; top:16px; right:16px;\" title=\"Cerrar\">\u00d7</button>\n        <span id=\"alert-resena-icon\" style=\"font-size:3rem; display:block; margin-bottom:10px;\">\u23f1\ufe0f \ud83d\udd12</span>\n        <h2 id=\"alert-resena-titulo\" style=\"color:#F2C230; font-size:1.5rem; margin-bottom:0.5rem; font-weight:800;\">Acci\u00f3n denegada</h2>\n        <p id=\"alert-resena-msg\" style=\"color:#CBD5E1; font-size:0.95rem; line-height:1.55; margin-bottom:1.5rem;\"></p>\n        <button type=\"button\" class=\"btn btn-auth-submit\" onclick=\"cerrarModalAlertaResena()\" style=\"width:100%; justify-content:center;\">Entendido</button>\n      </div>\n    </div>\n\n    <div class=\"modal-backdrop is-hidden\" id=\"alert-membresia-login-modal\" role=\"dialog\" aria-modal=\"true\"\n      style=\"z-index:10001;\" onclick=\"if(event.target === this) cerrarAlertMembresiaModal()\">\n      <div class=\"auth-card\"\n        style=\"margin:auto; max-width:520px; text-align:center; border:2px solid var(--color-ucb-dorado); box-shadow:0 24px 80px rgba(0,0,0,0.9), 0 0 40px rgba(242,194,48,0.25); animation: modal-in 0.25s ease; position:relative; padding:2.4rem 2.2rem; box-sizing:border-box;\">\n        <button type=\"button\" class=\"modal-close\" onclick=\"cerrarAlertMembresiaModal()\"\n          style=\"position:absolute; top:18px; right:18px;\">\u00d7</button>\n\n        <div\n          style=\"width:72px; height:72px; border-radius:50%; background:rgba(242,194,48,0.15); border:2px solid var(--color-ucb-dorado); display:flex; align-items:center; justify-content:center; margin:0 auto 16px; font-size:34px; box-shadow:0 0 25px rgba(242,194,48,0.3);\">\n          \u26a0\ufe0f\n        </div>\n\n        <h2 style=\"color:#F8FAFC; font-size:1.75rem; margin-bottom:0.4rem; font-weight:800; letter-spacing:-0.5px;\">\n          Inicio de Sesi\u00f3n Requerido</h2>\n\n        <div\n          style=\"background:rgba(242,194,48,0.08); border:1px solid rgba(242,194,48,0.35); border-radius:12px; padding:12px 18px; margin:1rem 0 1.2rem; text-align:center;\">\n          <span\n            style=\"color:#94A3B8; font-size:11.5px; text-transform:uppercase; letter-spacing:1px; font-weight:700; display:block; margin-bottom:4px;\">Membres\u00eda\n            Seleccionada</span>\n          <strong id=\"alert-membresia-nombre-plan\"\n            style=\"color:var(--color-ucb-dorado); font-size:1.25rem; display:block;\">Platea Estudiantil (79 BOB /\n            mes)</strong>\n        </div>\n\n        <p style=\"color:#CBD5E1; font-size:0.96rem; line-height:1.65; margin-bottom:1.6rem;\" id=\"alert-membresia-desc\">\n          Para seleccionar y activar esta membres\u00eda, debes ingresar con tu sesi\u00f3n de usuario institucional o personal.\n        </p>\n\n        <div style=\"display:flex; flex-direction:column; gap:11px;\">\n          <button type=\"button\" class=\"btn btn-auth-submit\" onclick=\"procederALoginDesdeMembresia()\"\n            style=\"padding:14px; font-size:15px; font-weight:700; justify-content:center; display:flex; align-items:center; gap:8px;\">\n            <span>\ud83d\udd11</span> Iniciar Sesi\u00f3n de Usuario\n          </button>\n          <button type=\"button\" class=\"btn btn-guest\" onclick=\"procederARegistroDesdeMembresia()\"\n            style=\"padding:12px; justify-content:center; display:flex; align-items:center; gap:8px;\">\n            <span>\ud83d\udcdd</span> Registrar Nuevo Usuario\n          </button>\n          <button type=\"button\" class=\"btn btn--outline\"\n            style=\"width:100%; justify-content:center; padding:11px; border-color:rgba(255,255,255,0.18);\"\n            onclick=\"cerrarAlertMembresiaModal()\">\n            Volver a Membres\u00edas\n          </button>\n        </div>\n\n        <div\n          style=\"margin-top:1.3rem; padding-top:0.9rem; border-top:1px solid rgba(255,255,255,0.08); text-align:center;\">\n          <p style=\"font-size:11.5px; color:#94A3B8; margin:0; line-height:1.5;\">\n            \ud83d\udcc4 <em>Consulta el archivo <strong style=\"color:var(--color-ucb-dorado);\">sesiones.txt</strong> para ver las\n              credenciales de los usuarios registrados.</em>\n          </p>\n        </div>\n      </div>\n    </div>\n\n\n    <div class=\"modal-backdrop is-hidden\" id=\"alert-reserva-login-modal\" role=\"dialog\" aria-modal=\"true\"\n      style=\"z-index:10002;\" onclick=\"if(event.target === this) cerrarAlertaReservaLogin()\">\n      <div class=\"auth-card\"\n        style=\"margin:auto; max-width:520px; text-align:center; border:2px solid var(--color-ucb-dorado); box-shadow:0 24px 80px rgba(0,0,0,0.9), 0 0 40px rgba(242,194,48,0.25); animation: modal-in 0.25s ease; position:relative; padding:2.4rem 2.2rem; box-sizing:border-box;\">\n        <button type=\"button\" class=\"modal-close\" onclick=\"cerrarAlertaReservaLogin()\"\n          style=\"position:absolute; top:18px; right:18px;\">\u00d7</button>\n\n        <div\n          style=\"width:72px; height:72px; border-radius:50%; background:rgba(242,194,48,0.15); border:2px solid var(--color-ucb-dorado); display:flex; align-items:center; justify-content:center; margin:0 auto 16px; font-size:34px; box-shadow:0 0 25px rgba(242,194,48,0.3);\">\n          \ud83c\udf9f\ufe0f\n        </div>\n\n        <h2 style=\"color:#F8FAFC; font-size:1.7rem; margin-bottom:0.4rem; font-weight:800; letter-spacing:-0.5px;\">\n          Inicio de Sesi\u00f3n Requerido</h2>\n\n        <div\n          style=\"background:rgba(242,194,48,0.08); border:1px solid rgba(242,194,48,0.35); border-radius:12px; padding:12px 18px; margin:1rem 0 1.2rem; text-align:center;\">\n          <span\n            style=\"color:#94A3B8; font-size:11.5px; text-transform:uppercase; letter-spacing:1px; font-weight:700; display:block; margin-bottom:4px;\">Obra\n            Seleccionada</span>\n          <strong id=\"alert-reserva-obra-title\"\n            style=\"color:var(--color-ucb-dorado); font-size:1.2rem; display:block;\">Ant\u00edgona en los Andes</strong>\n        </div>\n\n        <p style=\"color:#CBD5E1; font-size:0.95rem; line-height:1.65; margin-bottom:1.6rem;\">\n          Para reservar una plaza y butaca oficial en esta obra teatral, debes iniciar sesi\u00f3n con tu cuenta de\n          <strong>Usuario Regular / Cliente</strong> o <strong>Director / Administrador</strong>.\n        </p>\n\n        <div style=\"display:flex; flex-direction:column; gap:11px;\">\n          <button type=\"button\" class=\"btn btn-auth-submit\" onclick=\"procederALoginDesdeReserva()\"\n            style=\"padding:14px; font-size:15px; font-weight:700; justify-content:center; display:flex; align-items:center; gap:8px;\">\n            <span>\ud83d\udd11</span> Iniciar Sesi\u00f3n para Reservar\n          </button>\n          <button type=\"button\" class=\"btn btn-guest\" onclick=\"procederARegistroDesdeReserva()\"\n            style=\"padding:12px; justify-content:center; display:flex; align-items:center; gap:8px;\">\n            <span>\ud83d\udcdd</span> Crear Cuenta de Usuario\n          </button>\n          <button type=\"button\" class=\"btn btn--outline\"\n            style=\"width:100%; justify-content:center; padding:11px; border-color:rgba(255,255,255,0.18);\"\n            onclick=\"cerrarAlertaReservaLogin()\">\n            Cancelar\n          </button>\n        </div>\n\n        <div\n          style=\"margin-top:1.3rem; padding-top:0.9rem; border-top:1px solid rgba(255,255,255,0.08); text-align:center;\">\n          <p style=\"font-size:11.5px; color:#94A3B8; margin:0; line-height:1.5;\">\n            \ud83d\udcc4 <em>Consulta el archivo <strong style=\"color:var(--color-ucb-dorado);\">sesiones.txt</strong> para\n              credenciales de acceso preconfiguradas.</em>\n          </p>\n        </div>\n      </div>\n    </div>\n\n\n    <div class=\"modal-backdrop is-hidden\" id=\"alert-reserva-sin-membresia-modal\" role=\"dialog\" aria-modal=\"true\"\n      style=\"z-index:10002;\" onclick=\"if(event.target === this) cerrarAlertaSinMembresia()\">\n      <div class=\"auth-card\"\n        style=\"margin:auto; max-width:530px; text-align:center; border:2px solid #00B5D8; box-shadow:0 24px 80px rgba(0,0,0,0.9), 0 0 40px rgba(0,181,216,0.25); animation: modal-in 0.25s ease; position:relative; padding:2.4rem 2.2rem; box-sizing:border-box;\">\n        <button type=\"button\" class=\"modal-close\" onclick=\"cerrarAlertaSinMembresia()\"\n          style=\"position:absolute; top:18px; right:18px;\">\u00d7</button>\n\n        <div\n          style=\"width:72px; height:72px; border-radius:50%; background:rgba(0,181,216,0.15); border:2px solid #00B5D8; display:flex; align-items:center; justify-content:center; margin:0 auto 16px; font-size:34px; box-shadow:0 0 25px rgba(0,181,216,0.3);\">\n          \ud83d\udcb3\n        </div>\n\n        <h2 style=\"color:#F8FAFC; font-size:1.7rem; margin-bottom:0.4rem; font-weight:800; letter-spacing:-0.5px;\">\n          Membres\u00eda Requerida</h2>\n\n        <div\n          style=\"background:rgba(0,181,216,0.08); border:1px solid rgba(0,181,216,0.35); border-radius:12px; padding:12px 18px; margin:1rem 0 1.2rem; text-align:center;\">\n          <span\n            style=\"color:#94A3B8; font-size:11.5px; text-transform:uppercase; letter-spacing:1px; font-weight:700; display:block; margin-bottom:4px;\">Usuario\n            en Sesi\u00f3n (Base de Datos)</span>\n          <strong id=\"alert-sin-membresia-user-type\" style=\"color:#00B5D8; font-size:1.15rem; display:block;\">Usuario\n            Regular / Cliente</strong>\n          <span\n            style=\"display:inline-block; margin-top:6px; background:rgba(239,68,68,0.18); border:1px solid rgba(239,68,68,0.4); color:#ef4444; font-size:11px; padding:2px 8px; border-radius:4px; font-weight:700;\">\n            \u2715 Sin Membres\u00eda Vigente\n          </span>\n        </div>\n\n        <p style=\"color:#CBD5E1; font-size:0.95rem; line-height:1.65; margin-bottom:1.6rem;\">\n          Para reservar una plaza en <strong id=\"alert-sin-membresia-obra-title\" style=\"color:#F8FAFC;\">esta\n            obra</strong> necesitas contar con una <strong>membres\u00eda vigente</strong>. Te redirigiremos a la secci\u00f3n de\n          Membres\u00edas para que elijas tu plan.\n        </p>\n\n        <div style=\"display:flex; flex-direction:column; gap:11px;\">\n          <button type=\"button\" class=\"btn btn--gold\" onclick=\"irAMembresiasDesdeAlerta()\"\n            style=\"padding:14px; font-size:15px; font-weight:700; justify-content:center; display:flex; align-items:center; gap:8px;\">\n            <span>\ud83c\udfad</span> Ver Planes de Membres\u00eda (Desde 39 BOB) \u2794\n          </button>\n          <button type=\"button\" class=\"btn btn--outline\"\n            style=\"width:100%; justify-content:center; padding:11px; border-color:rgba(255,255,255,0.18);\"\n            onclick=\"cerrarAlertaSinMembresia()\">\n            Seguir Explorando Cat\u00e1logo\n          </button>\n        </div>\n      </div>\n    </div>\n\n    <div class=\"modal-backdrop is-hidden\" id=\"modal-seleccion-butacas\" role=\"dialog\" aria-modal=\"true\"\n      style=\"z-index:10002;\" onclick=\"if(event.target === this) cerrarModalSeleccionButacas()\">\n      <div class=\"auth-card\"\n        style=\"margin:auto; max-width:860px; width:95%; max-height:92vh; overflow-y:auto; border:2px solid var(--color-ucb-dorado); box-shadow:0 24px 80px rgba(0,0,0,0.95); animation: modal-in 0.25s ease; position:relative; padding:2.2rem 2.4rem; box-sizing:border-box;\">\n        <button type=\"button\" class=\"modal-close\" onclick=\"cerrarModalSeleccionButacas()\"\n          style=\"position:absolute; top:18px; right:18px;\" title=\"Cerrar\">\u00d7</button>\n\n\n        <div style=\"display:flex; align-items:center; gap:12px; margin-bottom:1rem;\">\n          <div\n            style=\"width:48px; height:48px; border-radius:50%; background:rgba(242,194,48,0.15); border:1.5px solid var(--color-ucb-dorado); display:flex; align-items:center; justify-content:center; font-size:24px;\">\n            \ud83d\udcba\n          </div>\n          <div>\n            <h2 style=\"color:#F8FAFC; font-size:1.45rem; font-weight:800; margin:0; letter-spacing:-0.5px;\">Seleccionar\n              Butacas Teatrales</h2>\n            <span style=\"color:#94A3B8; font-size:12.5px;\">Teatro Universitario UCB \u00b7 M\u00e1ximo 3 entradas por\n              usuario</span>\n          </div>\n        </div>\n\n\n        <div\n          style=\"background:rgba(255,255,255,0.03); border:1px solid rgba(255,255,255,0.08); border-radius:12px; padding:12px 16px; margin-bottom:1rem; display:grid; grid-template-columns:1.2fr 1fr; gap:14px; align-items:center;\">\n          <div>\n            <strong id=\"butacas-obra-nombre\"\n              style=\"color:var(--color-ucb-dorado); font-size:1.2rem; display:block;\">Ant\u00edgona en los Andes</strong>\n            <span id=\"butacas-obra-detalle\" style=\"color:#CBD5E1; font-size:12.5px; display:block; margin-top:2px;\">Dir.\n              Marcelo Ortiz \u00b7 Drama \u00b7 \ud83d\udccd Sala Principal UCB</span>\n          </div>\n          <div>\n            <label style=\"display:block; font-size:11.5px; color:#CBD5E1; margin-bottom:4px; font-weight:700;\">Fecha y\n              Funci\u00f3n Teatral:</label>\n            <div id=\"display-butacas-funcion\"\n              style=\"width:100%; padding:9px 12px; background:rgba(255,255,255,0.04); border:1px solid rgba(255,255,255,0.15); border-radius:8px; color:#F8FAFC; font-size:12px; display:flex; align-items:center; gap:8px; cursor:default; user-select:none; box-sizing:border-box;\"\n              title=\"Fecha y hora de la funci\u00f3n teatral (No modificable)\">\n              <span style=\"font-size:14px; opacity:0.85;\">\ud83d\udcc5</span>\n              <span id=\"texto-display-butacas-funcion\" style=\"color:var(--color-ucb-dorado); font-weight:700;\">Viernes 28 de Noviembre de 2026 \u2014 19:30 hrs</span>\n            </div>\n            \n            <select id=\"select-butacas-funcion\" disabled style=\"display:none;\" tabindex=\"-1\" aria-hidden=\"true\">\n            </select>\n          </div>\n        </div>\n\n\n        <div class=\"auditorio-hall\">\n\n          <div class=\"pantalla-cine-barra\"></div>\n          <div class=\"pantalla-cine-texto\">ESCENARIO</div>\n\n\n          <div class=\"auditorio-scroll-area\">\n            <div id=\"auditorio-filas-grid\" class=\"auditorio-filas-grid\">\n\n            </div>\n          </div>\n\n\n          <div class=\"leyenda-butacas-bar\">\n            <div class=\"leyenda-item\">\n              <span class=\"leyenda-muestra blanco\"></span>\n              <span>\u26aa Disponible</span>\n            </div>\n            <div class=\"leyenda-item\">\n              <span class=\"leyenda-muestra ambar\" style=\"background:#F59E0B;\"></span>\n              <span>\ud83d\udfe1 Espera Confirmaci\u00f3n Grupal</span>\n            </div>\n            <div class=\"leyenda-item\">\n              <span class=\"leyenda-muestra rojo\"></span>\n              <span>\ud83d\udd34 Ocupado / Grupo Confirmado</span>\n            </div>\n            <div class=\"leyenda-item\">\n              <span class=\"leyenda-muestra verde\"></span>\n              <span>\ud83d\udfe2 Tu Selecci\u00f3n (M\u00e1x. 3)</span>\n            </div>\n          </div>\n        </div>\n\n\n        <div\n          style=\"background:rgba(0,82,137,0.12); border:1px solid rgba(0,181,216,0.3); border-radius:12px; padding:12px 16px; margin-bottom:1.2rem; display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px;\">\n          <div>\n            <span\n              style=\"font-size:11px; color:#94A3B8; text-transform:uppercase; letter-spacing:0.8px; font-weight:700; display:block;\">Butacas\n              Seleccionadas:</span>\n            <div style=\"font-size:14px; color:#F8FAFC; font-weight:700; margin-top:2px;\">\n              <span id=\"butacas-seleccionadas-lista\" style=\"color:var(--color-ucb-dorado);\">Ninguna butaca\n                seleccionada</span>\n            </div>\n          </div>\n          <div style=\"text-align:right;\">\n            <span style=\"font-size:11px; color:#94A3B8; display:block;\">L\u00edmite por usuario:</span>\n            <span id=\"butacas-contador-badge\"\n              style=\"background:rgba(242,194,48,0.18); border:1px solid var(--color-ucb-dorado); color:var(--color-ucb-dorado); font-size:12.5px; font-weight:800; padding:3px 10px; border-radius:12px; display:inline-block;\">\n              0 / 3 m\u00e1x.\n            </span>\n          </div>\n        </div>\n\n\n        <button type=\"button\" id=\"btn-proceder-asistentes\" class=\"btn btn-auth-submit\"\n          onclick=\"procederARegistroAsistentes()\" disabled\n          style=\"width:100%; padding:14px; font-size:14.5px; font-weight:700; justify-content:center; display:flex; align-items:center; gap:8px;\">\n          <span>\ud83d\udc65</span> Continuar con Nombres de Asistentes y Descuentos UCB (0 seleccionadas) \u2794\n        </button>\n      </div>\n    </div>\n\n\n    <div class=\"modal-backdrop is-hidden\" id=\"modal-asistentes-compra\" role=\"dialog\" aria-modal=\"true\"\n      style=\"z-index:10003;\" onclick=\"if(event.target === this) cerrarModalAsistentesCompra()\">\n      <div class=\"auth-card\"\n        style=\"margin:auto; max-width:720px; width:95%; max-height:92vh; overflow-y:auto; border:2px solid var(--color-ucb-dorado); box-shadow:0 24px 80px rgba(0,0,0,0.95); animation: modal-in 0.25s ease; position:relative; padding:2.2rem 2.4rem; box-sizing:border-box;\">\n        <button type=\"button\" class=\"modal-close\" onclick=\"cerrarModalAsistentesCompra()\"\n          style=\"position:absolute; top:18px; right:18px;\" title=\"Cerrar\">\u00d7</button>\n\n\n        <div style=\"display:flex; align-items:center; gap:12px; margin-bottom:1.1rem;\">\n          <div\n            style=\"width:48px; height:48px; border-radius:50%; background:rgba(0,181,216,0.15); border:1.5px solid #00B5D8; display:flex; align-items:center; justify-content:center; font-size:24px;\">\n            \ud83d\udc65\n          </div>\n          <div>\n            <h2 style=\"color:#F8FAFC; font-size:1.45rem; font-weight:800; margin:0; letter-spacing:-0.5px;\">Registro de\n              Asistentes</h2>\n            <span style=\"color:#94A3B8; font-size:12.5px;\">Consulta reactiva con la Base de Datos para reconocer\n              Estudiantes UCB</span>\n          </div>\n        </div>\n\n        <div\n          style=\"color:#CBD5E1; font-size:12.5px; line-height:1.5; margin-bottom:1.2rem; background:rgba(255,255,255,0.03); padding:12px 14px; border-radius:10px; border-left:3px solid var(--color-ucb-dorado); display:flex; flex-direction:column; gap:4px;\">\n          <div style=\"color:var(--color-ucb-dorado); font-weight:700;\">\ud83d\udca1 Tarifas y Descuentos en Primer Acto:</div>\n          <div>\u2022 <strong>Estudiantes UCB:</strong> <strong>50% de Descuento (Tarifa: 25.00 BOB)</strong> al reconocer\n            acreditaci\u00f3n o correo @ucb.edu.bo en BD.</div>\n          <div>\u2022 <strong>Usuarios Regulares Registrados:</strong> <strong>Descuento de 4.00 BOB (Tarifa: 46.00\n              BOB)</strong> por contar con cuenta activa en la p\u00e1gina web.</div>\n          <div>\u2022 <strong>Invitados No Registrados:</strong> Aplica el <strong>cobro del precio regular (50.00\n              BOB)</strong> como corresponde.</div>\n          <div style=\"color:#F59E0B; font-size:11.5px; margin-top:3px;\">\n            \ud83d\udc65 <em>Para compras de 2 o m\u00e1s butacas: Ambos usuarios deben confirmar su asistencia en su respectiva\n              campana de notificaciones para que el sistema marque los asientos como ocupados en rojo.</em>\n          </div>\n        </div>\n\n\n        <div id=\"contenedor-asistentes-formulario\"\n          style=\"display:flex; flex-direction:column; gap:14px; margin-bottom:1.3rem;\">\n\n        </div>\n\n\n        <div\n          style=\"background:#080C18; border:1px solid rgba(255,255,255,0.1); border-radius:12px; padding:14px 18px; margin-bottom:1.4rem;\">\n          <div style=\"display:flex; justify-content:space-between; font-size:13px; color:#94A3B8; margin-bottom:6px;\">\n            <span>Subtotal (<span id=\"resumen-cant-entradas\">0</span> entradas x 50 BOB):</span>\n            <span id=\"resumen-subtotal-bob\" style=\"color:#F8FAFC; font-weight:700;\">0.00 BOB</span>\n          </div>\n          <div style=\"display:flex; justify-content:space-between; font-size:13px; color:#22C55E; margin-bottom:6px;\">\n            <span>Descuentos:</span>\n            <span id=\"resumen-descuento-bob\" style=\"font-weight:700;\">-0.00 BOB</span>\n          </div>\n          <div\n            style=\"display:flex; justify-content:space-between; font-size:1.15rem; color:#F8FAFC; font-weight:800; border-top:1px solid rgba(255,255,255,0.1); padding-top:8px; margin-top:4px;\">\n            <span>Total a Pagar / Reservar:</span>\n            <span id=\"resumen-total-bob\" style=\"color:var(--color-ucb-dorado);\">0.00 BOB</span>\n          </div>\n        </div>\n\n\n        <div style=\"display:grid; grid-template-columns:1fr 1.6fr; gap:12px;\">\n          <button type=\"button\" class=\"btn btn--outline\" onclick=\"volverASeleccionButacas()\"\n            style=\"justify-content:center; padding:13px; font-weight:700;\">\n            \u2190 Modificar Butacas\n          </button>\n          <button type=\"button\" class=\"btn btn-auth-submit\" onclick=\"confirmarCompraFinalBoletos()\"\n            style=\"justify-content:center; padding:13px; font-weight:700; display:flex; align-items:center; gap:8px;\">\n            <span>\ud83c\udf9f\ufe0f</span> Confirmar y Emitir Boletos\n          </button>\n        </div>\n      </div>\n    </div>\n\n\n    <div class=\"modal-backdrop is-hidden\" id=\"modal-ticket-confirmado\" role=\"dialog\" aria-modal=\"true\"\n      style=\"z-index:10004;\" onclick=\"if(event.target === this) cerrarModalTicketConfirmado()\">\n      <div class=\"auth-card\"\n        style=\"margin:auto; max-width:640px; width:95%; max-height:92vh; overflow-y:auto; border:2px solid var(--color-ucb-dorado); box-shadow:0 24px 80px rgba(0,0,0,0.95); animation: modal-in 0.25s ease; position:relative; padding:2.2rem 2.4rem; box-sizing:border-box;\">\n        <button type=\"button\" class=\"modal-close\" onclick=\"cerrarModalTicketConfirmado()\"\n          style=\"position:absolute; top:18px; right:18px;\" title=\"Cerrar\">\u00d7</button>\n\n        <div style=\"text-align:center;\">\n          <div\n            style=\"width:64px; height:64px; border-radius:50%; background:rgba(34,197,94,0.18); border:2px solid #22C55E; display:flex; align-items:center; justify-content:center; margin:0 auto 12px; font-size:32px; color:#22C55E;\">\n            \u2713\n          </div>\n          <h2 style=\"color:#F8FAFC; font-size:1.6rem; font-weight:800; margin-bottom:0.2rem;\">\u00a1Plazas Reservadas con\n            \u00c9xito!</h2>\n          <p style=\"color:#94A3B8; font-size:13px; margin-bottom:1.3rem;\">Los boletos han sido emitidos y registrados en\n            la Base de Datos de Primer Acto.</p>\n\n\n          <div class=\"ticket-electronico-caja\"\n            style=\"background:#080C18; border:2px dashed var(--color-ucb-dorado); border-radius:14px; padding:18px; margin-bottom:1.5rem; text-align:left; transition:background 0.2s ease, border-color 0.2s ease;\">\n            <div class=\"ticket-header-divider\"\n              style=\"display:flex; justify-content:space-between; align-items:center; margin-bottom:12px; border-bottom:1px solid rgba(255,255,255,0.08); padding-bottom:8px;\">\n              <div style=\"display:flex; align-items:center; gap:8px;\">\n                <span\n                  style=\"font-size:11px; color:#F2C230; font-weight:700; letter-spacing:1px; text-transform:uppercase;\">Boleto\n                  Electr\u00f3nico Teatro UCB</span>\n              </div>\n              <strong id=\"ticket-confirmado-codigo\"\n                style=\"font-family:'JetBrains Mono',monospace; color:#00B5D8; font-size:13px;\">RES-UCB-2026-X000</strong>\n            </div>\n\n            <div style=\"font-size:1.2rem; font-weight:800; color:#F8FAFC; margin-bottom:4px;\"\n              id=\"ticket-confirmado-obra\">Ant\u00edgona en los Andes</div>\n            <div class=\"ticket-info-text\" style=\"font-size:13px; color:#CBD5E1; margin-bottom:3px;\">\ud83d\udcc5 <span\n                id=\"ticket-confirmado-funcion\">Viernes 28 de Noviembre \u00b7 19:30 hrs</span></div>\n            <div class=\"ticket-info-text\" style=\"font-size:13px; color:#CBD5E1; margin-bottom:12px;\">\ud83d\udccd <span id=\"ticket-confirmado-sala\">Teatro\n                Michael Donahue UCB \u00b7 Sala Principal</span></div>\n\n            <div style=\"border-top:1px dashed rgba(255,255,255,0.12); padding-top:10px; margin-top:6px;\">\n              <span class=\"ticket-section-label\"\n                style=\"font-size:11px; color:#94A3B8; text-transform:uppercase; font-weight:700; letter-spacing:0.8px; display:block; margin-bottom:8px;\">Detalle\n                de Entradas y Asistentes:</span>\n              <div id=\"ticket-confirmado-asistentes-lista\" style=\"display:flex; flex-direction:column; gap:8px;\">\n\n              </div>\n            </div>\n\n            <div class=\"ticket-total-divider\"\n              style=\"border-top:1px solid rgba(255,255,255,0.1); margin-top:12px; padding-top:8px; display:flex; justify-content:space-between; align-items:center;\">\n              <span class=\"ticket-total-label\" style=\"font-size:12.5px; color:#94A3B8;\">Total Pagado:</span>\n              <strong id=\"ticket-confirmado-total\" style=\"font-size:1.15rem; color:var(--color-ucb-dorado);\">0.00\n                BOB</strong>\n            </div>\n          </div>\n\n\n          <div style=\"display:flex; flex-direction:column; gap:10px;\">\n            <button type=\"button\" class=\"btn btn--gold\"\n              style=\"width:100%; padding:13px; font-size:14px; font-weight:700; justify-content:center; display:flex; align-items:center; gap:8px;\"\n              onclick=\"cerrarModalTicketConfirmado(); navegarAPantalla('calendario');\">\n              <span>\ud83d\udcc5</span> Ver Fecha de la Funci\u00f3n en el Calendario\n            </button>\n            <button type=\"button\" class=\"btn btn--outline\"\n              style=\"width:100%; padding:11px; font-size:13.5px; justify-content:center;\"\n              onclick=\"cerrarModalTicketConfirmado()\">\n              Entendido \u00b7 Cerrar Boletos\n            </button>\n          </div>\n        </div>\n      </div>\n    </div>\n\n\n    <div id=\"reserva-plaza-modal\" class=\"is-hidden\" style=\"display:none;\"></div>\n\n\n    <div class=\"modal-backdrop is-hidden\" id=\"modal-registrar-obra\" role=\"dialog\" aria-modal=\"true\"\n      style=\"z-index:10003;\" onclick=\"if(event.target === this) cerrarModalRegistrarObra()\">\n      <div class=\"auth-card\"\n        style=\"margin:auto; max-width:660px; border:2px solid var(--color-ucb-dorado); box-shadow:0 24px 80px rgba(0,0,0,0.95); animation: modal-in 0.25s ease; position:relative; padding:2.2rem 2.4rem; box-sizing:border-box;\">\n        <button type=\"button\" class=\"modal-close\" onclick=\"cerrarModalRegistrarObra()\"\n          style=\"position:absolute; top:18px; right:18px;\">\u00d7</button>\n\n        <div style=\"display:flex; align-items:center; gap:12px; margin-bottom:1.2rem;\">\n          <div\n            style=\"width:48px; height:48px; border-radius:50%; background:rgba(242,194,48,0.2); border:1.5px solid var(--color-ucb-dorado); display:flex; align-items:center; justify-content:center; font-size:24px;\">\n            \ud83c\udfad\n          </div>\n          <div>\n            <h2 style=\"color:#F8FAFC; font-size:1.55rem; font-weight:800; margin:0; letter-spacing:-0.5px;\">Registrar\n              Obra al Cat\u00e1logo</h2>\n            <span\n              style=\"color:#F2C230; font-size:12px; font-weight:700; text-transform:uppercase; letter-spacing:0.8px;\">Panel\n              de Direcci\u00f3n Esc\u00e9nica UCB</span>\n          </div>\n        </div>\n\n        <form id=\"form-registrar-obra\" onsubmit=\"guardarNuevaObraDirector(event)\">\n          <div style=\"display:grid; grid-template-columns:1fr 1fr; gap:12px; margin-bottom:12px;\">\n            <div style=\"grid-column:1/-1;\">\n              <label style=\"display:block; font-size:12px; color:#CBD5E1; margin-bottom:4px; font-weight:600;\">T\u00edtulo de\n                la Obra *</label>\n              <input type=\"text\" id=\"reg-obra-titulo\" required placeholder=\"Ej: La Tempestad Andina\"\n                style=\"width:100%; padding:10px 14px; background:#0B1020; border:1px solid rgba(255,255,255,0.18); border-radius:8px; color:#F8FAFC; font-size:13.5px;\">\n            </div>\n\n            <div>\n              <label style=\"display:block; font-size:12px; color:#CBD5E1; margin-bottom:4px; font-weight:600;\">G\u00e9nero /\n                Categor\u00eda *</label>\n              <select id=\"reg-obra-categoria\"\n                style=\"width:100%; padding:10px 12px; background:#0B1020; border:1px solid rgba(255,255,255,0.18); border-radius:8px; color:#F8FAFC; font-size:13px;\">\n                <option value=\"drama\">Drama</option>\n                <option value=\"comedia\">Comedia</option>\n                <option value=\"musical\">Musical</option>\n                <option value=\"clasico\">Cl\u00e1sico</option>\n                <option value=\"stand-up\">Stand-Up</option>\n                <option value=\"contemporaneo\">Contempor\u00e1neo</option>\n                <option value=\"suspenso\">Suspenso</option>\n                <option value=\"romance\">Romance</option>\n              </select>\n            </div>\n\n            <div>\n              <label\n                style=\"display:block; font-size:12px; color:#CBD5E1; margin-bottom:4px; font-weight:600;\">Clasificaci\u00f3n\n                de Edad</label>\n              <select id=\"reg-obra-clasificacion\"\n                style=\"width:100%; padding:10px 12px; background:#0B1020; border:1px solid rgba(255,255,255,0.18); border-radius:8px; color:#F8FAFC; font-size:13px;\">\n                <option value=\"TP\">TP (Todo P\u00fablico)</option>\n                <option value=\"+12\">+12</option>\n                <option value=\"+14\" selected>+14</option>\n                <option value=\"+18\">+18</option>\n              </select>\n            </div>\n\n            <div>\n              <label style=\"display:block; font-size:12px; color:#CBD5E1; margin-bottom:4px; font-weight:600;\">Director\n                *</label>\n              <input type=\"text\" id=\"reg-obra-director\" required placeholder=\"Nombre del Director\"\n                style=\"width:100%; padding:10px 14px; background:#0B1020; border:1px solid rgba(255,255,255,0.18); border-radius:8px; color:#F8FAFC; font-size:13px;\">\n            </div>\n\n            <div>\n              <label\n                style=\"display:block; font-size:12px; color:#CBD5E1; margin-bottom:4px; font-weight:600;\">Dramaturgo</label>\n              <input type=\"text\" id=\"reg-obra-dramaturgo\" placeholder=\"Autor del texto dram\u00e1tico\"\n                style=\"width:100%; padding:10px 14px; background:#0B1020; border:1px solid rgba(255,255,255,0.18); border-radius:8px; color:#F8FAFC; font-size:13px;\">\n            </div>\n\n            <div>\n              <label style=\"display:block; font-size:12px; color:#CBD5E1; margin-bottom:4px; font-weight:600;\">Duraci\u00f3n\n                (Minutos)</label>\n              <input type=\"number\" id=\"reg-obra-duracion\" value=\"90\" min=\"15\" max=\"300\"\n                style=\"width:100%; padding:10px 14px; background:#0B1020; border:1px solid rgba(255,255,255,0.18); border-radius:8px; color:#F8FAFC; font-size:13px;\">\n            </div>\n\n            <div>\n              <label style=\"display:block; font-size:12px; color:#CBD5E1; margin-bottom:4px; font-weight:600;\">A\u00f1o de\n                Estreno</label>\n              <input type=\"number\" id=\"reg-obra-anio\" value=\"2026\" min=\"1900\" max=\"2030\"\n                style=\"width:100%; padding:10px 14px; background:#0B1020; border:1px solid rgba(255,255,255,0.18); border-radius:8px; color:#F8FAFC; font-size:13px;\">\n            </div>\n\n            <div style=\"grid-column:1/-1;\">\n              <label style=\"display:block; font-size:12px; color:#CBD5E1; margin-bottom:4px; font-weight:600;\">Sala\n                Original</label>\n              <input type=\"text\" id=\"reg-obra-sala\" placeholder=\"Ej: Teatro Michael Donahue UCB\"\n                value=\"Teatro Michael Donahue UCB\"\n                style=\"width:100%; padding:10px 14px; background:#0B1020; border:1px solid rgba(255,255,255,0.18); border-radius:8px; color:#F8FAFC; font-size:13px;\">\n            </div>\n\n            <div style=\"grid-column:1/-1;\">\n              <label style=\"display:block; font-size:12px; color:#CBD5E1; margin-bottom:4px; font-weight:600;\">Sinopsis\n                Art\u00edstica *</label>\n              <textarea id=\"reg-obra-sinopsis\" rows=\"3\" required\n                placeholder=\"Describe el argumento, propuesta est\u00e9tica y tem\u00e1tica...\"\n                style=\"width:100%; padding:10px 14px; background:#0B1020; border:1px solid rgba(255,255,255,0.18); border-radius:8px; color:#F8FAFC; font-size:13px; resize:vertical;\"></textarea>\n            </div>\n\n            <div>\n              <label style=\"display:block; font-size:12px; color:#CBD5E1; margin-bottom:4px; font-weight:600;\">URL del\n                P\u00f3ster (Opcional)</label>\n              <input type=\"text\" id=\"reg-obra-poster\" placeholder=\"assets/images/placeholder-poster.svg\"\n                style=\"width:100%; padding:10px 14px; background:#0B1020; border:1px solid rgba(255,255,255,0.18); border-radius:8px; color:#F8FAFC; font-size:13px;\">\n            </div>\n\n            <div>\n              <label style=\"display:block; font-size:12px; color:#CBD5E1; margin-bottom:4px; font-weight:600;\">Enlace de\n                Video Streaming</label>\n              <input type=\"text\" id=\"reg-obra-video\"\n                value=\"https://drive.google.com/file/d/1sgwrGopvO_UW5Bo4L1pZhkArX7RsNhZy/preview\"\n                style=\"width:100%; padding:10px 14px; background:#0B1020; border:1px solid rgba(255,255,255,0.18); border-radius:8px; color:#F8FAFC; font-size:13px;\">\n            </div>\n          </div>\n\n          <div style=\"display:flex; justify-content:flex-end; gap:10px; margin-top:1.2rem;\">\n            <button type=\"button\" class=\"btn btn--outline\" onclick=\"cerrarModalRegistrarObra()\"\n              style=\"padding:10px 20px;\">Cancelar</button>\n            <button type=\"submit\" class=\"btn btn--gold\" style=\"padding:10px 24px; font-weight:700;\">\ud83d\udcbe Guardar y\n              Publicar en Cat\u00e1logo</button>\n          </div>\n        </form>\n      </div>\n    </div>\n\n    \n    <div class=\"modal-backdrop is-hidden\" id=\"modal-admin-db\" role=\"dialog\" aria-modal=\"true\" style=\"z-index:10010;\"\n      onclick=\"if(event.target === this) cerrarModalAdminDB()\">\n      <div class=\"auth-card\"\n        style=\"margin:auto; max-width:1120px; width:96%; max-height:92vh; overflow-y:auto; border:2px solid #EF4444; box-shadow:0 24px 90px rgba(239,68,68,0.25); animation: modal-in 0.25s ease; background:#0B1020; position:relative; padding:2rem 2.4rem; box-sizing:border-box;\">\n        <button type=\"button\" class=\"modal-close\" onclick=\"cerrarModalAdminDB()\"\n          style=\"position:absolute; top:18px; right:18px;\" title=\"Cerrar\">\u00d7</button>\n\n        <div\n          style=\"display:flex; justify-content:space-between; align-items:center; border-bottom:1px solid rgba(255,255,255,0.1); padding-bottom:14px; margin-bottom:18px; flex-wrap:wrap; gap:10px;\">\n          <div style=\"display:flex; align-items:center; gap:12px;\">\n            <div\n              style=\"width:44px; height:44px; border-radius:10px; background:rgba(239,68,68,0.15); border:1.5px solid #EF4444; display:flex; align-items:center; justify-content:center; font-size:22px;\">\n              \u26a1\n            </div>\n            <div>\n              <h3 style=\"color:#F8FAFC; margin:0; font-size:18px; display:flex; align-items:center; gap:8px;\">\n                Base de Datos\n                <span\n                  style=\"background:rgba(239,68,68,0.2); border:1px solid #EF4444; color:#FCA5A5; font-size:11px; padding:2px 8px; border-radius:12px; font-weight:700;\">ADMIN\n                  ROOT</span>\n              </h3>\n              <p style=\"color:#94A3B8; font-size:12.5px; margin:3px 0 0;\">\n                Manipulaci\u00f3n, visualizaci\u00f3n y gesti\u00f3n directa de tuplas de las tablas del sistema (Usuarios, Obras,\n                Reservas, Funciones).\n              </p>\n            </div>\n          </div>\n          <div style=\"display:flex; gap:8px;\">\n            <button type=\"button\" class=\"btn btn--outline\" onclick=\"reiniciarDatosAdmin()\"\n              style=\"font-size:11.5px; padding:6px 12px; border-color:rgba(239,68,68,0.4); color:#fca5a5;\"\n              title=\"Restaura datos originales\">\n              \ud83d\udd04 Reset F\u00e1brica\n            </button>\n          </div>\n        </div>\n\n        \n        <div class=\"admin-tabs-label-mobile\">Tablas:</div>\n        <div\n          style=\"display:flex; gap:8px; margin-bottom:16px; border-bottom:1px solid rgba(255,255,255,0.08); padding-bottom:8px; overflow-x:auto;\">\n          <button type=\"button\" id=\"admin-tab-btn-usuarios\" class=\"chip is-active\"\n            onclick=\"cambiarPestanaAdmin('usuarios')\" style=\"font-weight:700;\">\n            \ud83d\udc65 <span class=\"admin-tab-label\">Tabla \\`usuarios\\`</span>\n          </button>\n          <button type=\"button\" id=\"admin-tab-btn-obras\" class=\"chip\" onclick=\"cambiarPestanaAdmin('obras')\"\n            style=\"font-weight:700;\">\n            \ud83c\udfad <span class=\"admin-tab-label\">Tabla \\`obras\\`</span>\n          </button>\n          <button type=\"button\" id=\"admin-tab-btn-reservas\" class=\"chip\" onclick=\"cambiarPestanaAdmin('reservas')\"\n            style=\"font-weight:700;\">\n            \ud83c\udf9f\ufe0f <span class=\"admin-tab-label\">Tabla \\`reservas_plazas\\`</span>\n          </button>\n          <button type=\"button\" id=\"admin-tab-btn-funciones\" class=\"chip\" onclick=\"cambiarPestanaAdmin('funciones')\"\n            style=\"font-weight:700;\">\n            \ud83d\udcc5 <span class=\"admin-tab-label\">Tabla \\`funciones_teatro\\`</span>\n          </button>\n          <button type=\"button\" id=\"admin-tab-btn-asistencias\" class=\"chip\" onclick=\"cambiarPestanaAdmin('asistencias')\"\n            style=\"font-weight:700;\">\n            \u2705 <span class=\"admin-tab-label\">Evidencia \\`asistencias\\`</span>\n          </button>\n          <button type=\"button\" id=\"admin-tab-btn-resenas\" class=\"chip\" onclick=\"cambiarPestanaAdmin('resenas')\"\n            style=\"font-weight:700;\">\n            \u2b50 <span class=\"admin-tab-label\">Tabla \\`resenas\\` (Comentarios)</span>\n          </button>\n        </div>\n\n        \n        <div id=\"admin-tabla-contenido\" style=\"overflow-x:auto;\">\n          \n        </div>\n      </div>\n    </div>\n\n    \n    <div class=\"modal-backdrop is-hidden\" id=\"modal-tiempo-sistema\" role=\"dialog\" aria-modal=\"true\" style=\"z-index:10015;\"\n      onclick=\"if(event.target === this) cerrarModalTiempoSistema()\">\n      <div class=\"auth-card\"\n        style=\"margin:auto; max-width:860px; width:95%; max-height:92vh; overflow-y:auto; border:2px solid var(--color-ucb-dorado, #F2C230); box-shadow:0 24px 90px rgba(242,194,48,0.25); animation: modal-in 0.25s ease; background:#0B1020; position:relative; padding:2rem 2.4rem; box-sizing:border-box;\">\n        <button type=\"button\" class=\"modal-close\" onclick=\"cerrarModalTiempoSistema()\"\n          style=\"position:absolute; top:18px; right:18px;\" title=\"Cerrar\">\u00d7</button>\n\n        <div style=\"display:flex; justify-content:space-between; align-items:center; border-bottom:1px solid rgba(255,255,255,0.1); padding-bottom:14px; margin-bottom:18px; flex-wrap:wrap; gap:10px;\">\n          <div style=\"display:flex; align-items:center; gap:12px;\">\n            <div style=\"width:44px; height:44px; border-radius:10px; background:rgba(242,194,48,0.15); border:1.5px solid var(--color-ucb-dorado, #F2C230); display:flex; align-items:center; justify-content:center; font-size:22px;\">\n              \u23f1\ufe0f\n            </div>\n            <div>\n              <h3 style=\"color:#F8FAFC; margin:0; font-size:18px; display:flex; align-items:center; gap:8px;\">\n                Manipulaci\u00f3n del Tiempo\n                <span id=\"badge-tiempo-desfase\" style=\"background:#22C55E; color:#fff; font-size:11px; padding:2px 8px; border-radius:12px; font-weight:700;\">TIEMPO REAL</span>\n              </h3>\n              <p style=\"color:#94A3B8; font-size:12.5px; margin:3px 0 0;\">\n                Adelanta o retrocede la hora y fecha del sistema teatral a tu gusto para simular funciones, aperturas de sala o plazos de membres\u00edas.\n              </p>\n            </div>\n          </div>\n          <button type=\"button\" class=\"btn btn--outline\" onclick=\"adminRestablecerHoraReal()\" style=\"font-size:11.5px; padding:6px 12px; border-color:rgba(239,68,68,0.4); color:#fca5a5;\" title=\"Volver a la hora boliviana oficial\">\n            \ud83d\udd04 Restablecer Hora Real\n          </button>\n        </div>\n\n        <div id=\"tiempo-modal-body\">\n          \n        </div>\n      </div>\n    </div>\n\n\n    <div class=\"modal-backdrop is-hidden\" id=\"modal-resenas-obra\" role=\"dialog\" aria-modal=\"true\" style=\"z-index:10005;\"\n      onclick=\"if(event.target === this) cerrarModalResenasObra()\">\n      <div class=\"auth-card\"\n        style=\"margin:auto; max-width:800px; width:95%; max-height:92vh; overflow-y:auto; border:2px solid var(--color-ucb-dorado); box-shadow:0 24px 80px rgba(0,0,0,0.95); animation: modal-in 0.25s ease; position:relative; padding:2.2rem 2.4rem; box-sizing:border-box;\">\n        <button type=\"button\" class=\"modal-close\" onclick=\"cerrarModalResenasObra()\"\n          style=\"position:absolute; top:18px; right:18px;\" title=\"Cerrar\">\u00d7</button>\n\n\n        <div style=\"display:flex; align-items:center; gap:14px; margin-bottom:1rem;\">\n          <div\n            style=\"width:50px; height:50px; border-radius:50%; background:rgba(242,194,48,0.18); border:1.5px solid var(--color-ucb-dorado); display:flex; align-items:center; justify-content:center; font-size:24px;\">\n            \u2b50\n          </div>\n          <div>\n            <h2 id=\"resenas-modal-obra-titulo\"\n              style=\"color:#F8FAFC; font-size:1.45rem; font-weight:800; margin:0; letter-spacing:-0.5px;\">Rese\u00f1as y\n              Calificaciones P\u00fablicas</h2>\n            <span id=\"resenas-modal-obra-meta\" style=\"color:#94A3B8; font-size:12.5px;\">Teatro Universitario UCB \u00b7\n              Temporada Oficial</span>\n            <div id=\"resenas-modal-estado-badge\" style=\"margin-top:4px;\"></div>\n          </div>\n        </div>\n\n\n        <div class=\"resenas-score-header-box\"\n          style=\"background:#080C18; border:1px solid rgba(242,194,48,0.3); border-radius:14px; padding:18px 20px; margin-bottom:1.2rem; display:grid; grid-template-columns:1fr 1fr; gap:16px; align-items:stretch;\">\n\n          <div\n            style=\"background:rgba(255,255,255,0.02); border:1px solid rgba(255,255,255,0.08); border-radius:10px; padding:14px; text-align:center; display:flex; flex-direction:column; justify-content:center;\">\n            <span\n              style=\"font-size:11px; text-transform:uppercase; letter-spacing:0.5px; color:#F2C230; font-weight:700; margin-bottom:4px;\">\u2b50\n              Audiencia General (1-5 \u2605)</span>\n            <div id=\"media-grande-numero\"\n              style=\"font-size:3.2rem; font-weight:900; color:var(--color-ucb-dorado); line-height:1;\">4.8</div>\n            <div id=\"media-grande-estrellas\" style=\"font-size:20px; color:#F59E0B; margin:4px 0;\">\u2605\u2605\u2605\u2605\u2605</div>\n            <div id=\"media-grande-total\" style=\"font-size:11.5px; color:#94A3B8; font-weight:600;\">Media del P\u00fablico\n              General<br>(0 rese\u00f1as)</div>\n          </div>\n\n\n          <div\n            style=\"background:rgba(192,132,252,0.06); border:1px solid rgba(192,132,252,0.3); border-radius:10px; padding:14px; text-align:center; display:flex; flex-direction:column; justify-content:center;\">\n            <span\n              style=\"font-size:11px; text-transform:uppercase; letter-spacing:0.5px; color:#C084FC; font-weight:700; margin-bottom:4px;\">\ud83d\udd8b\ufe0f\n              Metascore Prensa & Cr\u00edtica (0-100)</span>\n            <div style=\"display:flex; align-items:baseline; justify-content:center; gap:4px; line-height:1;\">\n              <span id=\"score-critica-numero\" style=\"font-size:3.2rem; font-weight:900; color:#C084FC;\">92</span>\n              <span style=\"font-size:1.2rem; color:#94A3B8; font-weight:700;\">/100</span>\n            </div>\n            <div id=\"badge-critica-categoria\"\n              style=\"margin:6px auto 4px; padding:3px 12px; border-radius:20px; font-size:11px; font-weight:800; background:rgba(34,197,94,0.18); color:#22C55E; border:1px solid #22C55E; display:inline-block;\">\n              Aclamaci\u00f3n Universal\n            </div>\n            <div id=\"score-critica-total\" style=\"font-size:11.5px; color:#CBD5E1; font-weight:600;\">Promedio de Cr\u00edticos\n              Especializados<br>(0 art\u00edculos)</div>\n          </div>\n        </div>\n\n\n        <div\n          style=\"display:flex; gap:10px; margin-bottom:1rem; border-bottom:1px solid rgba(255,255,255,0.12); padding-bottom:8px;\">\n          <button type=\"button\" class=\"btn\" id=\"btn-tab-resenas-audiencia\"\n            onclick=\"cambiarPestanaResenasModal('audiencia')\"\n            style=\"flex:1; padding:9px 12px; font-size:13px; font-weight:700; border-radius:8px; background:var(--color-ucb-dorado); color:#0B1020; border:none; display:flex; align-items:center; justify-content:center; gap:6px;\">\n            <span>\u2b50</span> Rese\u00f1as de la Audiencia <span id=\"contador-tab-audiencia\"\n              style=\"background:rgba(0,0,0,0.25); padding:1px 6px; border-radius:10px; font-size:11px;\">(0)</span>\n          </button>\n          <button type=\"button\" class=\"btn\" id=\"btn-tab-resenas-criticos\"\n            onclick=\"cambiarPestanaResenasModal('criticos')\"\n            style=\"flex:1; padding:9px 12px; font-size:13px; font-weight:600; border-radius:8px; background:rgba(255,255,255,0.08); color:#CBD5E1; border:1px solid rgba(192,132,252,0.3); display:flex; align-items:center; justify-content:center; gap:6px;\">\n            <span>\ud83d\udd8b\ufe0f</span> Art\u00edculos de Cr\u00edtica & Prensa <span id=\"contador-tab-criticos\"\n              style=\"background:rgba(192,132,252,0.2); color:#C084FC; padding:1px 6px; border-radius:10px; font-size:11px;\">(0)</span>\n          </button>\n        </div>\n\n\n        <div id=\"seccion-tab-audiencia\">\n          <div\n            style=\"display:flex; justify-content:space-between; align-items:center; margin-bottom:12px; border-bottom:1px solid rgba(255,255,255,0.1); padding-bottom:8px; flex-wrap:wrap; gap:8px;\">\n            <strong style=\"font-size:14px; color:#F8FAFC; display:flex; align-items:center; gap:6px;\">\n              <span>\ud83d\udcac</span> Opiniones del P\u00fablico General\n            </strong>\n\n            <div style=\"display:flex; gap:6px; font-size:11.5px;\">\n              <button type=\"button\" class=\"btn\" id=\"filtro-resenas-todas\" onclick=\"filtrarResenasModal(0)\"\n                style=\"padding:3px 8px; border-radius:6px; background:var(--color-ucb-dorado); color:#0B1020; font-weight:700;\">Todas</button>\n              <button type=\"button\" class=\"btn\" id=\"filtro-resenas-5\" onclick=\"filtrarResenasModal(5)\"\n                style=\"padding:3px 8px; border-radius:6px; background:rgba(255,255,255,0.08); color:#CBD5E1;\">5\n                \u2605</button>\n              <button type=\"button\" class=\"btn\" id=\"filtro-resenas-4\" onclick=\"filtrarResenasModal(4)\"\n                style=\"padding:3px 8px; border-radius:6px; background:rgba(255,255,255,0.08); color:#CBD5E1;\">4\n                \u2605</button>\n              <button type=\"button\" class=\"btn\" id=\"filtro-resenas-3\" onclick=\"filtrarResenasModal(3)\"\n                style=\"padding:3px 8px; border-radius:6px; background:rgba(255,255,255,0.08); color:#CBD5E1;\">3\n                \u2605</button>\n              <button type=\"button\" class=\"btn\" id=\"filtro-resenas-2\" onclick=\"filtrarResenasModal(2)\"\n                style=\"padding:3px 8px; border-radius:6px; background:rgba(255,255,255,0.08); color:#CBD5E1;\">1-2\n                \u2605</button>\n            </div>\n          </div>\n\n          <div id=\"contenedor-lista-resenas-publicas\"\n            style=\"display:flex; flex-direction:column; gap:10px; max-height:360px; overflow-y:auto; padding-right:4px;\">\n\n          </div>\n        </div>\n\n\n        <div id=\"seccion-tab-criticos\" style=\"display:none;\">\n          <div style=\"margin-bottom:12px; border-bottom:1px solid rgba(255,255,255,0.1); padding-bottom:8px;\">\n            <div style=\"display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px;\">\n              <strong style=\"font-size:14px; color:#F8FAFC; display:flex; align-items:center; gap:6px;\">\n                <span>\ud83d\udd8b\ufe0f</span> Art\u00edculos y Editoriales de Cr\u00edtica Especializada\n              </strong>\n              <span\n                style=\"font-size:11.5px; color:#C084FC; background:rgba(192,132,252,0.15); border:1px solid #C084FC; padding:2px 8px; border-radius:10px; font-weight:700;\">\n                Prensa Teatral Acreditada\n              </span>\n            </div>\n            <p style=\"font-size:12px; color:#94A3B8; margin:4px 0 0;\">\n              Ensayos cr\u00edticos, valoraciones t\u00e9cnicas y veredictos asertivos calificados sobre 100 por profesionales del\n              arte esc\u00e9nico.\n            </p>\n          </div>\n\n          <div id=\"contenedor-lista-articulos-criticos\"\n            style=\"display:flex; flex-direction:column; gap:12px; max-height:420px; overflow-y:auto; padding-right:4px;\">\n\n          </div>\n        </div>\n\n        \n        <div id=\"contenedor-formulario-resena-dinamico\" style=\"margin-top:1.5rem;\">\n\n        </div>\n      </div>\n    </div>\n\n\n    <div class=\"modal-backdrop is-hidden\" id=\"video-modal\" role=\"dialog\" aria-modal=\"true\">\n      <div class=\"modal-box\" style=\"max-width:850px;\">\n        <div class=\"modal-head\">\n          <div>\n            <small id=\"modal-eyebrow\" style=\"color:var(--color-ucb-dorado);\">MODO CINEMA TEATRAL</small>\n            <h2 id=\"modal-title\">Reproductor</h2>\n          </div>\n          <button type=\"button\" class=\"modal-close\" onclick=\"cerrarVideo()\">\u00d7</button>\n        </div>\n        <div id=\"modal-body\" style=\"margin-top:1rem;\"></div>\n        <p id=\"modal-desc\" style=\"color:#94A3B8; font-size:13px; line-height:1.6; margin-top:1rem;\"></p>\n      </div>\n    </div>\n\n\n    <div id=\"session-toast\">\n      <span style=\"font-size:1.4rem;\">\ud83c\udfad</span>\n      <div>\n        <strong id=\"toast-title\" style=\"color:#F2C230; font-size:14px; display:block;\">Sesi\u00f3n Iniciada</strong>\n        <span id=\"toast-msg\" style=\"color:#E2E8F0; font-size:12px;\">Conectado como Antonio Vargas</span>\n      </div>\n    </div>\n</app-root>";
    }
  }
  mountApp();
})();


if ('scrollRestoration' in history) {
  history.scrollRestoration = 'manual';
}
window.scrollTo(0, 0);
document.documentElement.scrollTop = 0;
document.body.scrollTop = 0;
if (window.location.hash) {
  try {
    history.replaceState(null, document.title, window.location.pathname + window.location.search);
  } catch (e) { }
}

let permitirScrollUsuario = false;
window.addEventListener('scroll', () => {
  if (!permitirScrollUsuario && (window.scrollY > 0 || window.scrollX > 0)) {
    window.scrollTo(0, 0);
  }
}, { passive: false });

function normalizarEmail(email) {
  if (!email) return '';
  return email.trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
}

function reconocerRolPorCorreo(email, rolExplicit = null) {
  const em = (email || '').toLowerCase().trim();
  const emNorm = typeof normalizarEmail === 'function' ? normalizarEmail(em) : em;


  if (em.endsWith('@ucb.edu.bo') || emNorm.endsWith('@ucb.edu.bo')) {

    if (em === 'admin@teatro.ucb.edu.bo' || emNorm === 'admin@teatro.ucb.edu.bo' || em.startsWith('director@teatro.ucb.edu.bo')) {
      return {
        rol: 'director',
        tipo_usuario: 'Director',
        nombre_rol: 'Director Escénico',
        icono: '🎭',
        etiqueta: '🎭 Director Escénico',
        dominio: 'teatro.ucb.edu.bo',
        esDirector: true,
        esUniversitario: true,
        esCritico: false,
        color: '#F2C230',
        badgeBg: 'rgba(242,194,48,0.18)',
        badgeBorder: '#F2C230'
      };
    }

    return {
      rol: 'espectador_universitario',
      tipo_usuario: 'Espectador Universitario / Estudiante Regular UCB',
      nombre_rol: 'Espectador Universitario UCB',
      icono: '🎓',
      etiqueta: '🎓 Espectador Universitario UCB (@ucb.edu.bo)',
      dominio: 'ucb.edu.bo',
      esDirector: false,
      esUniversitario: true,
      esCritico: false,
      color: '#38BDF8',
      badgeBg: 'rgba(0,82,137,0.3)',
      badgeBorder: '#005289'
    };
  }


  if (
    rolExplicit === 'critico' ||
    rolExplicit === 'critico_teatral' ||
    em.includes('@critica.') ||
    em.includes('@prensa.') ||
    em.startsWith('critico') ||
    em.startsWith('prensa') ||
    em.includes('.critica@') ||
    em.includes('critica@gmail.com') ||
    em === 'marcelo.arduz@gmail.com' ||
    em === 'valeria.quiroga@gmail.com' ||
    em === 'marcelo.arduz.critica@gmail.com' ||
    em === 'valeria.quiroga.critica@gmail.com'
  ) {
    return {
      rol: 'critico',
      tipo_usuario: 'Crítico Teatral / Prensa Especializada',
      nombre_rol: 'Crítico Teatral / Prensa',
      icono: '🖋️',
      etiqueta: '🖋️ Crítico Teatral / Prensa Especializada',
      dominio: em.split('@')[1] || 'gmail.com',
      esDirector: false,
      esUniversitario: false,
      esCritico: true,
      color: '#C084FC',
      badgeBg: 'rgba(192,132,252,0.18)',
      badgeBorder: '#C084FC'
    };
  }


  if (
    rolExplicit === 'director' ||
    em === 'direc.teatro1@gmail.com' ||
    em.startsWith('direc.teatro') ||
    em.startsWith('director') ||
    em.includes('.director@')
  ) {
    return {
      rol: 'director',
      tipo_usuario: 'Director',
      nombre_rol: 'Director Escénico',
      icono: '🎭',
      etiqueta: '🎭 Director Escénico',
      dominio: em.split('@')[1] || 'gmail.com',
      esDirector: true,
      esUniversitario: false,
      esCritico: false,
      color: '#F2C230',
      badgeBg: 'rgba(242,194,48,0.18)',
      badgeBorder: '#F2C230'
    };
  }


  return {
    rol: 'espectador_regular',
    tipo_usuario: 'Usuario Espectador Regular',
    nombre_rol: 'Usuario Espectador Regular',
    icono: '👤',
    etiqueta: em.endsWith('@gmail.com') ? '👤 Espectador Regular (@gmail.com)' : '👤 Usuario Espectador Regular',
    dominio: em.split('@')[1] || 'gmail.com',
    esDirector: false,
    esUniversitario: false,
    esCritico: false,
    color: '#4ADE80',
    badgeBg: 'rgba(74,222,128,0.15)',
    badgeBorder: 'rgba(74,222,128,0.4)'
  };
}

function actualizarDeteccionRolLogin() {
  const input = document.getElementById('login-email');
  const box = document.getElementById('login-role-detection');
  const icon = document.getElementById('login-role-icon');
  const text = document.getElementById('login-role-text');
  if (!input || !box) return;
  const val = input.value.trim();
  if (val.includes('@') && val.length > 5) {
    const info = reconocerRolPorCorreo(val);
    box.style.display = 'flex';
    box.style.background = info.badgeBg;
    box.style.border = `1px solid ${info.badgeBorder}`;
    box.style.color = info.color;
    if (icon) icon.textContent = info.icono;
    if (text) text.textContent = `Rol reconocido: ${info.etiqueta}`;
  } else {
    box.style.display = 'none';
  }
}

function actualizarDeteccionRolRegister(cambioManual = false) {
  const input = document.getElementById('reg-email');
  const selectRol = document.getElementById('reg-rol');
  if (!input || !selectRol) return;
  const val = input.value.trim().toLowerCase();
  const esUcb = val.endsWith('@ucb.edu.bo');
  const esGmail = val.endsWith('@gmail.com');

  const optUcb = selectRol.querySelector('option[value="espectador_universitario"]');
  const optRegular = selectRol.querySelector('option[value="espectador_regular"]');
  const optDirector = selectRol.querySelector('option[value="director"]');
  const optCritico = selectRol.querySelector('option[value="critico"]');

  if (esUcb) {

    selectRol.disabled = true;
    selectRol.style.opacity = '0.75';
    selectRol.style.cursor = 'not-allowed';
    if (optUcb) optUcb.disabled = false;
    if (optRegular) optRegular.disabled = true;
    if (optDirector) optDirector.disabled = true;
    if (optCritico) optCritico.disabled = true;

    if (val === 'admin@teatro.ucb.edu.bo' || val.startsWith('director@teatro.ucb.edu.bo')) {
      selectRol.value = 'director';
    } else {
      selectRol.value = 'espectador_universitario';
    }
  } else if (esGmail) {


    selectRol.disabled = false;
    selectRol.style.opacity = '1';
    selectRol.style.cursor = 'default';
    if (optUcb) optUcb.disabled = true;
    if (optRegular) optRegular.disabled = false;
    if (optDirector) optDirector.disabled = false;
    if (optCritico) optCritico.disabled = false;

    if (val === 'direc.teatro1@gmail.com' || val.startsWith('direc.teatro')) {
      selectRol.value = 'director';
    } else if (selectRol.value === 'espectador_universitario') {
      selectRol.value = 'espectador_regular';
    }
  } else {

    selectRol.disabled = true;
    selectRol.style.opacity = '0.75';
    selectRol.style.cursor = 'not-allowed';
    if (optUcb) optUcb.disabled = false;
    if (optRegular) optRegular.disabled = false;
    if (optDirector) optDirector.disabled = false;
    if (optCritico) optCritico.disabled = false;
  }
}

const USUARIOS_SEMILLA = [
  { id_usuario: 1, nombre: 'Director Escénico Teatro UCB', email: 'direc.teatro1@gmail.com', password: 'admin123', passAlt: 'password123', rol: 'director', tipo_usuario: 'Director', avatar: 'DIR', plan: 'Plan Anual', tipo_membresia: 'Plan Anual', tiene_membresia_vigente: true, admin: false },
  { id_usuario: 2, nombre: 'Antonio Vargas — Estudiante UCB', email: 'antonio.vargas@ucb.edu.bo', password: 'vargas123', passAlt: 'password123', rol: 'espectador_universitario', tipo_usuario: 'Espectador Universitario / Estudiante Regular UCB', avatar: 'AV', plan: 'Platea Estudiantil', tipo_membresia: 'Platea Estudiantil', tiene_membresia_vigente: true, admin: true },
  { id_usuario: 3, nombre: 'Rodrigo Silva — Espectador Regular', email: 'espectador.regular@gmail.com', password: 'silva123', passAlt: 'password123', rol: 'espectador_regular', tipo_usuario: 'Usuario Espectador Regular', avatar: 'RS', plan: 'Pase Función PPV', tipo_membresia: 'Pase Función PPV', tiene_membresia_vigente: true, admin: false },
  { id_usuario: 4, nombre: 'Carlos Mendoza — Regular Sin Membresía', email: 'cliente.sinplan@gmail.com', password: 'cliente123', passAlt: 'password123', rol: 'espectador_regular', tipo_usuario: 'Usuario Espectador Regular', avatar: 'CM', plan: null, tipo_membresia: 'Sin Membresía Activa', tiene_membresia_vigente: false, admin: false },
  { id_usuario: 5, nombre: 'Sofía Romero — Estudiante UCB', email: 'sofia.romero@ucb.edu.bo', password: 'romero123', passAlt: 'password123', rol: 'espectador_universitario', tipo_usuario: 'Espectador Universitario / Estudiante Regular UCB', avatar: 'SR', plan: 'Platea Estudiantil', tipo_membresia: 'Platea Estudiantil', tiene_membresia_vigente: true, admin: false },
  { id_usuario: 6, nombre: 'Andy Burgoa — Estudiante UCB', email: 'andy.burgoa@ucb.edu.bo', password: 'burgoa123', passAlt: 'password123', rol: 'espectador_universitario', tipo_usuario: 'Espectador Universitario / Estudiante Regular UCB', avatar: 'AB', plan: 'Platea Estudiantil', tipo_membresia: 'Platea Estudiantil', tiene_membresia_vigente: true, admin: true },
  { id_usuario: 7, nombre: 'Docente Evaluador SIS-214', email: 'docente.sis214@ucb.edu.bo', password: 'docente123', passAlt: 'password123', rol: 'docente', tipo_usuario: 'Espectador Universitario / Estudiante Regular UCB', avatar: 'DE', plan: 'Plan Anual', tipo_membresia: 'Plan Anual', tiene_membresia_vigente: true, admin: false },
  { id_usuario: 8, nombre: 'Espectador Regular Secundario', email: 'usuario.espectador@gmail.com', password: 'password123', passAlt: '123456', rol: 'espectador_regular', tipo_usuario: 'Usuario Espectador Regular', avatar: 'ES', plan: 'Pase Función PPV', tipo_membresia: 'Pase Función PPV', tiene_membresia_vigente: true, admin: false },
  { id_usuario: 9, nombre: 'Lic. Marcelo Arduz — Crítico Teatral', email: 'marcelo.arduz@gmail.com', password: 'critico123', passAlt: 'password123', rol: 'critico', tipo_usuario: 'Crítico Teatral / Prensa Especializada', avatar: 'MA', plan: 'Prensa & Crítica Cultural', tipo_membresia: 'Prensa & Crítica Cultural', tiene_membresia_vigente: true, admin: false, medio_prensa: 'Revista Escena Cultural UCB' },
  { id_usuario: 10, nombre: 'Dra. Valeria Quiroga — Crítica de Artes', email: 'valeria.quiroga@gmail.com', password: 'critica123', passAlt: 'password123', rol: 'critico', tipo_usuario: 'Crítico Teatral / Prensa Especializada', avatar: 'VQ', plan: 'Prensa & Crítica Cultural', tipo_membresia: 'Prensa & Crítica Cultural', tiene_membresia_vigente: true, admin: false, medio_prensa: 'Diario Cultural La Paz' },
  { id_usuario: 11, nombre: 'Dylan Ortuno — Estudiante UCB', email: 'dylan.ortuno@ucb.edu.bo', password: 'ortuno123', passAlt: 'password123', rol: 'espectador_universitario', tipo_usuario: 'Espectador Universitario / Estudiante Regular UCB', avatar: 'DO', plan: 'Platea Estudiantil', tipo_membresia: 'Platea Estudiantil', tiene_membresia_vigente: true, admin: true }
];

function normalizarEmail(email) {
  if (!email) return '';
  return email.trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
}

const ADMIN_ALLOWED_EMAILS = [
  'antonio.vargas@ucb.edu.bo',
  'andy.burgoa@ucb.edu.bo',
  'dylan.ortuno@ucb.edu.bo'
];

function esUsuarioAdmin(usuario) {
  if (!usuario) return false;

  if (usuario.admin === true) return true;
  if (!usuario.email) return false;
  const emNorm = normalizarEmail(usuario.email);
  const estaEnLista = ADMIN_ALLOWED_EMAILS.some(a => normalizarEmail(a) === emNorm);
  return estaEnLista;
}

function obtenerTablaUsuarios() {
  try {
    const raw = localStorage.getItem('teatro_usuarios_db_v6');
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length >= 11) {

        const dylan = parsed.find(u => normalizarEmail(u.email) === 'dylan.ortuno@ucb.edu.bo');
        if (dylan) {
          dylan.nombre = 'Dylan Ortuno — Estudiante UCB';
          dylan.email = 'dylan.ortuno@ucb.edu.bo';
          dylan.password = 'ortuno123';
          dylan.admin = true;
          dylan.rol = 'espectador_universitario';
          dylan.tipo_usuario = 'Espectador Universitario / Estudiante Regular UCB';
        }

        const director1 = parsed.find(u => u.id_usuario === 1 || normalizarEmail(u.email) === 'admin@teatro.ucb.edu.bo' || normalizarEmail(u.email) === 'direc.teatro1@gmail.com');
        if (director1) {
          director1.nombre = 'Director Escénico Teatro UCB';
          director1.email = 'direc.teatro1@gmail.com';
          director1.rol = 'director';
          director1.tipo_usuario = 'Director';
        }

        const marcelo = parsed.find(u => u.id_usuario === 9 || (u.nombre && u.nombre.includes('Marcelo Arduz')));
        if (marcelo) {
          marcelo.email = 'marcelo.arduz@gmail.com';
          marcelo.rol = 'critico';
          marcelo.tipo_usuario = 'Crítico Teatral / Prensa Especializada';
        }
        const valeria = parsed.find(u => u.id_usuario === 10 || (u.nombre && u.nombre.includes('Valeria Quiroga')));
        if (valeria) {
          valeria.email = 'valeria.quiroga@gmail.com';
          valeria.rol = 'critico';
          valeria.tipo_usuario = 'Crítico Teatral / Prensa Especializada';
        }

        parsed.forEach(u => {
          const uEmail = (u.email || '').trim().toLowerCase();
          if (uEmail.endsWith('@ucb.edu.bo') && u.rol === 'espectador_universitario') {
            if (!u.nombre.includes('Estudiante UCB')) {
              const base = u.nombre.split('—')[0].trim();
              u.nombre = `${base} — Estudiante UCB`;
            }
          }
        });
        const sinUltimoAndy = parsed.filter(r => Number(r.id_resena) !== 15);
        if (sinUltimoAndy.length !== parsed.length) {
          localStorage.setItem('teatro_resenas_db', JSON.stringify(sinUltimoAndy));
        }
        return sinUltimoAndy;
      }
    }
  } catch (e) { }
  localStorage.setItem('teatro_usuarios_db_v6', JSON.stringify(USUARIOS_SEMILLA));
  return USUARIOS_SEMILLA;
}

function guardarUsuarioEnTabla(nuevo) {
  const lista = obtenerTablaUsuarios();
  lista.push(nuevo);
  localStorage.setItem('teatro_usuarios_db_v6', JSON.stringify(lista));
}

const OBRAS_INICIALES = [
  {
    id_obra: 1,
    transcurrida: true,
    fecha_estreno_iso: '2026-11-15T19:30:00',
    fecha_transcurrida_texto: 'Temporada Concluida · 15 de Noviembre de 2026',
    id_categoria: 1,
    categoria: 'drama',
    categoriaNombre: 'Drama',
    titulo: 'Antígona en los Andes',
    sinopsis: 'Una reinterpretación contemporánea de la tragedia griega clásica ambientada en las alturas de la cordillera andina, donde el deber moral choca con las leyes de la ciudad.',
    duracion_min: 95,
    director: 'Marcelo Ortiz',
    dramaturgo: 'Sofía Morales',
    anio_estreno: 2024,
    clasificacion: '+14',
    poster_url: 'assets/images/placeholder-poster.svg',
    video_url: 'https://drive.google.com/file/d/1sgwrGopvO_UW5Bo4L1pZhkArX7RsNhZy/preview',
    video_drive_url: 'https://drive.google.com/file/d/1sgwrGopvO_UW5Bo4L1pZhkArX7RsNhZy/view?usp=drive_link',
    es_destacada: true,
    veces_interpretada: 12,
    veces_emitida: 12
  },
  {
    id_obra: 2,
    transcurrida: true,
    fecha_estreno_iso: '2026-11-18T20:00:00',
    fecha_transcurrida_texto: 'Temporada Concluida · 18 de Noviembre de 2026',
    id_categoria: 2,
    categoria: 'comedia',
    categoriaNombre: 'Comedia',
    titulo: 'El Médico a Palos',
    sinopsis: 'Comedia clásica de enredos y sátira social inspirada en Molière, adaptada con picardía paceña y situaciones hilarantes en el barrio de San Pedro.',
    duracion_min: 75,
    director: 'Laura Ramos',
    dramaturgo: 'Molière (Adaptación paceña)',
    anio_estreno: 2025,
    clasificacion: 'TP',
    poster_url: 'assets/images/placeholder-poster.svg',
    video_url: 'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4',
    es_destacada: false,
    veces_interpretada: 12,
    veces_emitida: 12
  },
  {
    id_obra: 3,
    transcurrida: false,
    fecha_estreno_iso: '2026-11-25T19:30:00',
    fecha_transcurrida_texto: 'Gran Estreno · 25 de Noviembre de 2026 - 19:30',
    id_categoria: 3,
    categoria: 'musical',
    categoriaNombre: 'Musical',
    titulo: 'Voces del Altiplano',
    sinopsis: 'Espectáculo musical sinfónico que fusiona danza autóctona, coros polifónicos y dramaturgia contemporánea sobre las leyendas del lago Titicaca.',
    duracion_min: 110,
    director: 'Camilo Choque',
    dramaturgo: 'Camilo Choque',
    anio_estreno: 2026,
    clasificacion: '+12',
    poster_url: 'assets/images/placeholder-poster.svg',
    video_url: 'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4',
    es_destacada: false,
    veces_interpretada: 12,
    veces_emitida: 12
  },
  {
    id_obra: 4,
    transcurrida: true,
    fecha_estreno_iso: '2026-11-20T20:00:00',
    fecha_transcurrida_texto: 'Temporada Concluida · 20 de Noviembre de 2026',
    id_categoria: 1,
    categoria: 'drama',
    categoriaNombre: 'Drama',
    titulo: 'La Casa de Bernarda Alba',
    sinopsis: 'Bernarda Alba impone un luto riguroso de ocho años a sus hijas tras enviudar, desatando una atmósfera opresiva y pasiones incontenibles.',
    duracion_min: 105,
    director: 'Rodrigo Ayo',
    dramaturgo: 'Federico García Lorca',
    anio_estreno: 2023,
    clasificacion: '+14',
    poster_url: 'assets/images/placeholder-poster.svg',
    video_url: 'https://drive.google.com/file/d/1sgwrGopvO_UW5Bo4L1pZhkArX7RsNhZy/preview',
    video_drive_url: 'https://drive.google.com/file/d/1sgwrGopvO_UW5Bo4L1pZhkArX7RsNhZy/view?usp=drive_link',
    es_destacada: true,
    veces_interpretada: 12,
    veces_emitida: 12
  },
  {
    id_obra: 5,
    transcurrida: false,
    fecha_estreno_iso: '2026-11-27T20:00:00',
    fecha_transcurrida_texto: 'Gran Estreno · 27 de Noviembre de 2026 - 20:00',
    id_categoria: 2,
    categoria: 'comedia',
    categoriaNombre: 'Comedia',
    titulo: 'Sueño de una Noche de Verano',
    sinopsis: 'En un bosque encantado, el travieso duende Puck desata un hechizo mágico que confunde a cuatro amantes y a una compañía de actores aficionados.',
    duracion_min: 90,
    director: 'Elena Salamanca',
    dramaturgo: 'William Shakespeare',
    anio_estreno: 2026,
    clasificacion: 'TP',
    poster_url: 'assets/images/placeholder-poster.svg',
    video_url: 'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4',
    es_destacada: false,
    veces_interpretada: 12,
    veces_emitida: 12
  },
  {
    id_obra: 6,
    transcurrida: true,
    fecha_estreno_iso: '2026-10-28T19:30:00',
    fecha_transcurrida_texto: 'Temporada Universitaria Concluida · Octubre de 2026',
    id_categoria: 5,
    categoria: 'clasico',
    categoriaNombre: 'Clásico',
    titulo: 'Hamlet: Príncipe de Dinamarca',
    sinopsis: 'El joven príncipe enfrenta al fantasma de su difunto padre y descubre la traición de su tío Claudio. La obra definitiva sobre la duda y la venganza.',
    duracion_min: 130,
    director: 'Fernando Arze',
    dramaturgo: 'William Shakespeare',
    anio_estreno: 2023,
    clasificacion: '+14',
    poster_url: 'assets/images/placeholder-poster.svg',
    video_url: 'https://drive.google.com/file/d/1sgwrGopvO_UW5Bo4L1pZhkArX7RsNhZy/preview',
    video_drive_url: 'https://drive.google.com/file/d/1sgwrGopvO_UW5Bo4L1pZhkArX7RsNhZy/view?usp=drive_link',
    es_destacada: true,
    veces_interpretada: 12,
    veces_emitida: 12
  },
  {
    id_obra: 7,
    transcurrida: false,
    fecha_estreno_iso: '2026-12-05T19:00:00',
    fecha_transcurrida_texto: 'Próximo Estreno · 05 de Diciembre de 2026 - 19:00',
    id_categoria: 3,
    categoria: 'musical',
    categoriaNombre: 'Musical',
    titulo: 'Los Miserables en Concierto',
    sinopsis: 'La epopeya de redención y justicia de Jean Valjean en la Francia posrevolucionaria con más de 40 intérpretes y músicos en vivo.',
    duracion_min: 140,
    director: 'Alejandro Siles',
    dramaturgo: 'Victor Hugo / Boublil',
    anio_estreno: 2026,
    clasificacion: '+12',
    poster_url: 'assets/images/placeholder-poster.svg',
    video_url: 'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4',
    es_destacada: false,
    veces_interpretada: 12,
    veces_emitida: 12
  },
  {
    id_obra: 8,
    transcurrida: false,
    fecha_estreno_iso: '2026-11-24T18:00:00',
    fecha_transcurrida_texto: 'Gran Estreno · 24 de Noviembre de 2026 - 18:00',
    id_categoria: 4,
    categoria: 'stand-up',
    categoriaNombre: 'Stand-Up',
    titulo: 'Cosas de la Vida y Otros Enredos',
    sinopsis: 'Monólogo agudo e inteligente sobre la vida universitaria, el teletrabajo y las peripecias cotidianas en la ciudad de La Paz.',
    duracion_min: 65,
    director: 'Javier Soria',
    dramaturgo: 'Javier Soria',
    anio_estreno: 2026,
    clasificacion: 'TP',
    poster_url: 'assets/images/placeholder-poster.svg',
    video_url: 'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4',
    es_destacada: false,
    veces_interpretada: 12,
    veces_emitida: 12
  }
];

function obtenerObrasDb() {
  try {
    const raw = localStorage.getItem('teatro_obras_db_v3');
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length >= 8) {
        parsed.forEach(o => {
          if (o.veces_interpretada === undefined) o.veces_interpretada = 12;
          if (o.veces_emitida === undefined) o.veces_emitida = 12;
          const original = OBRAS_INICIALES.find(init => init.id_obra === o.id_obra);
          if (original && original.fecha_estreno_iso && !o.fecha_estreno_iso) {
            o.fecha_estreno_iso = original.fecha_estreno_iso;
            o.transcurrida = original.transcurrida;
            o.fecha_transcurrida_texto = original.fecha_transcurrida_texto;
          }
        });
        return parsed;
      }
    }
  } catch (e) { }
  localStorage.setItem('teatro_obras_db_v3', JSON.stringify(OBRAS_INICIALES));
  return OBRAS_INICIALES;
}


function calcularCaducidadPlan(nombrePlan, fechaInicio = null) {
  const inicio = fechaInicio ? new Date(fechaInicio) : obtenerFechaSistema();
  const planLower = (nombrePlan || '').toLowerCase();
  let msDuracion = 30 * 24 * 60 * 60 * 1000;

  if (planLower.includes('ppv') || planLower.includes('24') || planLower.includes('evento')) {
    msDuracion = 24 * 60 * 60 * 1000;
  } else if (planLower.includes('anual') || planLower.includes('año')) {
    msDuracion = 365 * 24 * 60 * 60 * 1000;
  } else if (planLower.includes('estudiantil') || planLower.includes('mes') || planLower.includes('platea')) {
    msDuracion = 30 * 24 * 60 * 60 * 1000;
  } else if (planLower.includes('prensa') || planLower.includes('crítica')) {
    msDuracion = 90 * 24 * 60 * 60 * 1000;
  }

  const fechaFin = new Date(inicio.getTime() + msDuracion);
  return {
    fechaInicioIso: inicio.toISOString(),
    fechaFinIso: fechaFin.toISOString(),
    msDuracion
  };
}


function verificarVigenciaMembresia(usuario) {
  if (!usuario) return { vigente: false, motivo: 'Sin sesión' };
  if (!usuario.plan || usuario.plan.toLowerCase().includes('sin') || usuario.tiene_membresia_vigente === false) {
    return { vigente: false, motivo: 'Sin membresía activa' };
  }

  const ahora = obtenerFechaSistema();


  if (!usuario.fecha_fin_membresia) {
    const cad = calcularCaducidadPlan(usuario.plan, ahora);
    usuario.fecha_inicio_membresia = cad.fechaInicioIso;
    usuario.fecha_fin_membresia = cad.fechaFinIso;
  }

  const fechaFin = new Date(usuario.fecha_fin_membresia);
  const ahoraMs = ahora.getTime();
  const finMs = fechaFin.getTime();

  const formatearFechaHora = (d) => {
    return d.toLocaleDateString('es-BO', {
      day: '2-digit',
      month: 'short',
      year: 'numeric'
    }) + ' ' + d.toLocaleTimeString('es-BO', {
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  if (ahoraMs >= finMs) {

    return {
      vigente: false,
      caducada: true,
      plan: usuario.plan,
      fechaFin,
      textoFin: formatearFechaHora(fechaFin),
      motivo: `Membresía caducada el ${formatearFechaHora(fechaFin)}`
    };
  } else {
    const msRestantes = finMs - ahoraMs;
    const horasRestantes = Math.floor(msRestantes / (1000 * 60 * 60));
    const diasRestantes = Math.floor(horasRestantes / 24);
    let tiempoRestanteTexto = diasRestantes > 0
      ? `${diasRestantes}d ${horasRestantes % 24}h restantes`
      : `${horasRestantes}h ${Math.floor((msRestantes % 3600000) / 60000)}m restantes`;

    return {
      vigente: true,
      caducada: false,
      plan: usuario.plan,
      fechaFin,
      textoFin: formatearFechaHora(fechaFin),
      tiempoRestanteTexto
    };
  }
}
/* Bloque de validación temporal: verifica si la obra se estrenó y si transcurrieron 3 horas para comentar */
function verificarEstadoEstrenoObra(obra) {
  if (!obra) return { habilitada: false, mensaje: 'Obra no encontrada' };

  const ahora = obtenerFechaSistema();


  if (obra.fecha_estreno_iso) {
    const fechaEstreno = new Date(obra.fecha_estreno_iso);
    const msEstreno = fechaEstreno.getTime();

    const msDesbloqueo = msEstreno + (3 * 60 * 60 * 1000);
    const fechaDesbloqueo = new Date(msDesbloqueo);
    const ahoraMs = ahora.getTime();

    const yaEstrenada = ahoraMs >= msEstreno;
    const yaDesbloqueada = ahoraMs >= msDesbloqueo;

    const formatearFechaHora = (d) => {
      return d.toLocaleDateString('es-BO', {
        weekday: 'short',
        day: '2-digit',
        month: 'short',
        year: 'numeric'
      }) + ' a las ' + d.toLocaleTimeString('es-BO', {
        hour: '2-digit',
        minute: '2-digit'
      });
    };

    if (yaDesbloqueada) {
      return {
        habilitada: true,
        estrenada: true,
        fechaEstreno,
        fechaDesbloqueo,
        textoEstreno: formatearFechaHora(fechaEstreno),
        textoDesbloqueo: formatearFechaHora(fechaDesbloqueo),
        minutosTranscurridosDesdeEstreno: Math.floor((ahoraMs - msEstreno) / 60000)
      };
    } else {
      const msFaltantes = msDesbloqueo - ahoraMs;
      const horasFaltantes = (msFaltantes / (1000 * 60 * 60)).toFixed(1);
      const minsFaltantes = Math.ceil(msFaltantes / (1000 * 60));

      let detalleTiempo = minsFaltantes > 60
        ? `${horasFaltantes} horas`
        : `${minsFaltantes} minutos`;

      return {
        habilitada: false,
        estrenada: yaEstrenada,
        fechaEstreno,
        fechaDesbloqueo,
        textoEstreno: formatearFechaHora(fechaEstreno),
        textoDesbloqueo: formatearFechaHora(fechaDesbloqueo),
        detalleTiempo,
        msFaltantes
      };
    }
  }


  if (obra.transcurrida === true) {
    return { habilitada: true, estrenada: true };
  }

  return {
    habilitada: false,
    estrenada: false,
    textoEstreno: obra.fecha_transcurrida_texto || 'Próximo Estreno',
    detalleTiempo: 'próximamente'
  };
}

let OBRAS = obtenerObrasDb();

let usuarioActual = null;
let categoriaActiva = 'todos';
let terminoBusqueda = '';
let soloFavoritos = false;
let favoritosUsuario = new Set();
let progresosVideo = {};

let pantallaActiva = 'inicio';

function iniciarReproduccionInstantanea() {
  const videoHero = document.getElementById('bg-video') || document.getElementById('hero-background-video');
  const iframeHero = document.getElementById('bg-video-iframe');
  if (!videoHero) return;

  videoHero.muted = true;
  videoHero.setAttribute('muted', '');
  videoHero.setAttribute('autoplay', '');
  videoHero.setAttribute('playsinline', '');

  let videoFuncionando = false;

  const marcarExito = () => {
    videoFuncionando = true;
    if (iframeHero) iframeHero.classList.remove('active');
  };

  const intentarPlay = () => {
    const playPromise = videoHero.play();
    if (playPromise !== undefined) {
      playPromise.then(() => {
        marcarExito();
      }).catch(error => {
        console.warn('Reproducción diferida por política de navegador:', error);
      });
    }
  };

  intentarPlay();
  videoHero.addEventListener('play', marcarExito, { once: true });
  videoHero.addEventListener('playing', marcarExito, { once: true });
  videoHero.addEventListener('canplay', intentarPlay, { once: true });
  videoHero.addEventListener('loadeddata', intentarPlay, { once: true });


  const activarRespaldo = () => {
    if (!videoFuncionando && iframeHero) {
      if (!iframeHero.src || iframeHero.src === 'about:blank' || iframeHero.getAttribute('src') === 'about:blank') {
        const fallbackSrc = iframeHero.getAttribute('data-src') || 'https://drive.google.com/file/d/1sgwrGopvO_UW5Bo4L1pZhkArX7RsNhZy/preview?autoplay=1&mute=1';
        iframeHero.setAttribute('src', fallbackSrc);
      }
      iframeHero.classList.add('active');
    }
  };
  videoHero.addEventListener('error', activarRespaldo);

  const onUserInteraction = () => {
    videoHero.play().then(marcarExito).catch(() => { });
    document.removeEventListener('click', onUserInteraction);
    document.removeEventListener('touchstart', onUserInteraction);
    document.removeEventListener('scroll', onUserInteraction);
  };
  document.addEventListener('click', onUserInteraction, { once: true });
  document.addEventListener('touchstart', onUserInteraction, { once: true });
  document.addEventListener('scroll', onUserInteraction, { once: true });
}

function toggleAudioHeroVideo() {
  const vid = document.getElementById('bg-video') || document.getElementById('hero-background-video');
  const icon = document.getElementById('hero-audio-icon');
  const label = document.getElementById('hero-audio-label');
  if (!vid) return;
  vid.muted = !vid.muted;
  if (icon) icon.textContent = vid.muted ? '🔇' : '🔊';
  if (label) label.textContent = vid.muted ? 'Activar Sonido' : 'Silenciar Audio';
}

function abrirCompuertasYIrACatalogo() {
  const portal = document.getElementById('hero-compuerta-portal');
  if (portal) {
    portal.classList.add('compuertas-abiertas');
  }

  setTimeout(() => {
    navegarAPantalla('catalogo');
    setTimeout(() => {
      if (portal) portal.classList.remove('compuertas-abiertas');
    }, 600);
  }, 320);
}

function toggleMobileNav() {
  const links = document.querySelector('.navbar__links');
  if (links) links.classList.toggle('is-open');
}

/* Módulo de navegación SPA: alterna entre pantallas activas (inicio, catálogo, calendario, membresías, boletos y perfil) */
function navegarAPantalla(idPantalla) {
  const navLinksMobile = document.querySelector('.navbar__links');
  if (navLinksMobile) navLinksMobile.classList.remove('is-open');
  pantallaActiva = idPantalla;
  const pantallas = ['inicio', 'catalogo', 'calendario', 'membresias', 'boletos', 'perfil'];

  pantallas.forEach(p => {
    const el = document.getElementById('pantalla-' + p);
    const navBtn = document.getElementById('nav-btn-' + p);
    if (el) {
      if (p === idPantalla) {
        el.classList.add('activa');
      } else {
        el.classList.remove('activa');
      }
    }
    if (navBtn) {
      if (p === idPantalla) {
        navBtn.classList.add('is-active');
      } else {
        navBtn.classList.remove('is-active');
      }
    }
  });


  window.scrollTo({ top: 0, behavior: 'smooth' });


  if (idPantalla === 'boletos') {
    renderizarMisBoletos();
  } else if (idPantalla === 'perfil') {
    actualizarVistaPerfil();
  } else if (idPantalla === 'inicio') {
    renderizarInicioDestacadas();
    iniciarReproduccionInstantanea();
  } else if (idPantalla === 'calendario') {
    renderizarCalendario();
  }
}

function renderInicioCard(obra) {
  const esFav = favoritosUsuario.has(obra.id_obra);
  return `
    <article class="obra-card" style="border-radius:14px; overflow:hidden;">
      <div class="card-media" onclick="abrirModalResenasObra(${obra.id_obra})" title="Ver reseñas de ${obra.titulo}" style="position:relative; aspect-ratio:2/3; background:#131B2E; overflow:hidden; cursor:pointer;">
        <img src="${obra.poster_url}" alt="${obra.titulo}" onerror="this.src='assets/images/placeholder-poster.svg'" style="width:100%; height:100%; object-fit:cover;">
        <span style="position:absolute; top:12px; left:12px; background:rgba(11,16,32,0.85); color:#F8FAFC; font-size:11px; font-weight:700; padding:4px 10px; border-radius:6px; border:1px solid rgba(255,255,255,0.2);">
          ${obra.clasificacion}
        </span>
        <button type="button" class="btn-fav ${esFav ? 'is-active' : ''}" onclick="toggleFavorito(${obra.id_obra}, event)" style="position:absolute; top:12px; right:12px; background:rgba(11,16,32,0.75); border:none; width:36px; height:36px; border-radius:50%; color:${esFav ? '#ef4444' : '#fff'}; cursor:pointer; font-size:18px;">
          ${esFav ? '♥' : '♡'}
        </button>
      </div>
      <div class="card-body" style="padding:1.4rem; display:flex; flex-direction:column; flex:1;">
        <div style="display:flex; justify-content:space-between; color:#94A3B8; font-size:12px; margin-bottom:6px; font-family:'JetBrains Mono',monospace;">
          <span>${obra.categoriaNombre}</span>
          <span>${obra.duracion_min} min</span>
        </div>
        <h3 onclick="abrirModalResenasObra(${obra.id_obra})" title="Ver reseñas de ${obra.titulo}" style="font-size:1.2rem; color:#F8FAFC; margin:0 0 6px; font-weight:700; cursor:pointer;">${obra.titulo}</h3>
        <p style="color:#F2C230; font-size:13px; margin:0 0 8px;">Dir. ${obra.director}</p>

        
        <div style="display:flex; align-items:center; gap:6px; margin-bottom:10px; flex-wrap:wrap;">
          <div class="rating-media-pill" onclick="abrirModalResenasObra(${obra.id_obra})" style="margin-bottom:0;" title="Público general: ${calcularMediaCalificacionObra(obra.id_obra).total} reseñas">
            <div style="font-size:12px;">${calcularMediaCalificacionObra(obra.id_obra).estrellasHtml}</div>
            <strong style="color:var(--color-ucb-dorado); font-size:11.5px;">${calcularMediaCalificacionObra(obra.id_obra).total > 0 ? calcularMediaCalificacionObra(obra.id_obra).mediaTexto : 'Sin calif.'}</strong>
            <span style="color:#94A3B8; font-size:10px;">(${calcularMediaCalificacionObra(obra.id_obra).total})</span>
          </div>
          ${(() => {
      const sc = calcularScoreCriticaObra(obra.id_obra);
      return sc.total > 0 ? `
              <div class="critica-media-pill" onclick="abrirModalResenasObra(${obra.id_obra})" style="margin-bottom:0;" title="Críticos Teatrales: ${sc.mediaTexto} / 100 (${sc.categoria})">
                <span style="font-size:11px;">🖋️</span>
                <strong style="color:#C084FC; font-size:11.5px;">${sc.mediaTexto}</strong>
                <span style="color:#A855F7; font-size:10px;">/100</span>
              </div>
            ` : '';
    })()}
        </div>

        <p onclick="abrirModalResenasObra(${obra.id_obra})" title="Ver reseñas de ${obra.titulo}" style="color:#94A3B8; font-size:13.5px; line-height:1.55; margin:0 0 1.2rem; flex:1; display:-webkit-box; -webkit-line-clamp:3; -webkit-box-orient:vertical; overflow:hidden; cursor:pointer;">
          ${obra.sinopsis}
        </p>
        <div style="display:flex; gap:6px; margin-top:auto; flex-wrap:wrap; align-items:center;">
          <button type="button" class="btn btn--gold" style="flex:1.2; min-width:125px; padding:9px 10px; font-size:12.5px; font-weight:700; display:inline-flex; align-items:center; justify-content:center; gap:4px; white-space:nowrap;" onclick="iniciarReservaPlaza(${obra.id_obra})">
            🎟️ Reservar Plaza
          </button>
          <button type="button" class="btn btn--outline" style="flex:0 0 auto; padding:9px 12px; font-size:12.5px; font-weight:600; display:inline-flex; align-items:center; justify-content:center; gap:4px;" onclick="abrirModalResenasObra(${obra.id_obra})" title="Ver reseñas del público y calificar con estrellas">
            ⭐ Reseñas
          </button>
          <button type="button" class="btn btn--outline" style="flex:0 0 auto; padding:9px 12px; font-size:12.5px; font-weight:600; display:inline-flex; align-items:center; justify-content:center; gap:4px;" onclick="abrirVideo(${obra.id_obra})" title="Ver función grabada">
            ▶ Ver
          </button>
        </div>
      </div>
    </article>
  `;
}

function renderizarInicioDestacadas() {
  const container = document.getElementById('inicio-destacadas-container');
  if (!container) return;
  const destacadas = OBRAS.filter(o => o.es_destacada).slice(0, 3);
  container.innerHTML = destacadas.map(renderInicioCard).join('');
}

function actualizarVistaPerfil() {
  if (!usuarioActual) {
    abrirModalLogin();
    navegarAPantalla('inicio');
    return;
  }
  const nombreEl = document.getElementById('perfil-nombre');
  const emailEl = document.getElementById('perfil-email');
  const avatarEl = document.getElementById('perfil-avatar');
  const planEl = document.getElementById('perfil-plan');
  const favCountEl = document.getElementById('perfil-favs-count');

  if (nombreEl) nombreEl.textContent = usuarioActual.nombre;
  if (emailEl) emailEl.textContent = usuarioActual.email;
  if (avatarEl) avatarEl.textContent = usuarioActual.avatar || 'US';

  // Verificar vigencia de membresía según el reloj del sistema
  const vigenciaPerfil = typeof verificarVigenciaMembresia === 'function' ? verificarVigenciaMembresia(usuarioActual) : { vigente: true };
  if (planEl) {
    if (vigenciaPerfil && vigenciaPerfil.vigente === true) {
      planEl.style.display = 'inline-block';
      planEl.textContent = usuarioActual.plan || 'Plan Activo';
      planEl.style.background = 'rgba(0,82,137,0.4)';
      planEl.style.border = '1px solid #00B5D8';
      planEl.style.color = '#00B5D8';
    } else {


      planEl.style.display = 'none';
      planEl.textContent = '';
    }
  }
  if (favCountEl) favCountEl.textContent = favoritosUsuario.size;


  const favGrid = document.getElementById('perfil-favs-grid');
  if (favGrid) {
    const favObras = OBRAS.filter(o => favoritosUsuario.has(o.id_obra));
    if (favObras.length === 0) {
      favGrid.innerHTML = '<p style="color:#94A3B8; grid-column:1/-1;">No tienes obras guardadas en tus favoritos.</p>';
    } else {
      favGrid.innerHTML = favObras.map(renderInicioCard).join('');
    }
  }


  const histList = document.getElementById('perfil-history-list');
  if (histList) {
    const emNorm = (usuarioActual?.email || '').trim().toLowerCase();
    const idUsr = usuarioActual?.id_usuario;
    const asistencias = typeof obtenerTablaAsistencias === 'function' ? obtenerTablaAsistencias() : [];
    const reservas = typeof obtenerTablaReservas === 'function' ? obtenerTablaReservas() : [];

    const asistidasUsuario = [];
    const obrasVistasIds = new Set();

    asistencias.forEach(a => {
      const matchUsr = (idUsr && Number(a.id_usuario) === Number(idUsr)) ||
        (emNorm && (a.usuario_email || '').trim().toLowerCase() === emNorm);
      if (matchUsr && !obrasVistasIds.has(Number(a.id_obra))) {
        obrasVistasIds.add(Number(a.id_obra));
        asistidasUsuario.push({
          id_obra: Number(a.id_obra),
          fecha: a.fecha_asistencia ? new Date(a.fecha_asistencia).toLocaleDateString('es-BO') : 'Asistencia confirmada',
          asiento: a.asiento || '',
          metodo: a.metodo_verificacion || 'asistencia_confirmada'
        });
      }
    });

    reservas.forEach(r => {
      const matchUsr = (idUsr && Number(r.id_usuario) === Number(idUsr)) ||
        (emNorm && (r.usuario_email || '').trim().toLowerCase() === emNorm);
      const confirmada = r.confirmacion_asistencia === 'confirmada' || r.estado_asistencia === 'asistida';
      if (matchUsr && confirmada && !obrasVistasIds.has(Number(r.id_obra))) {
        obrasVistasIds.add(Number(r.id_obra));
        asistidasUsuario.push({
          id_obra: Number(r.id_obra),
          fecha: r.fecha_funcion || r.fecha_reserva || 'Función asistida',
          asiento: r.butaca || r.asiento || '',
          metodo: 'registro_boleteria'
        });
      }
    });

    if (asistidasUsuario.length === 0) {
      histList.innerHTML = '<p style="color:#94A3B8;">Aún no tienes obras registradas en tu historial de asistencia.</p>';
    } else {
      histList.innerHTML = asistidasUsuario.map(item => {
        const obra = OBRAS.find(o => Number(o.id_obra) === Number(item.id_obra));
        if (!obra) return '';
        return `
          <div style="display:flex; justify-content:space-between; align-items:center; padding:12px 0; border-bottom:1px solid rgba(255,255,255,0.06); gap:12px; flex-wrap:wrap;">
            <div style="display:flex; align-items:center; gap:12px;">
              <img src="${obra.poster_url}" alt="${obra.titulo}" style="width:44px; height:62px; object-fit:cover; border-radius:6px; border:1px solid rgba(242,194,48,0.3);">
              <div>
                <strong style="color:#F8FAFC; font-size:15px;">${obra.titulo}</strong>
                <div style="font-size:12px; color:#94A3B8; margin-top:2px;">Dir. ${obra.director} · ${obra.categoriaNombre || ''}</div>
                <div style="font-size:12px; color:#4ade80; margin-top:3px;">
                  ${item.asiento ? `Butaca: ${item.asiento}` : ''}
                </div>
              </div>
            </div>
            <div style="display:flex; gap:8px; align-items:center;">
              <button type="button" class="btn btn--outline" style="padding:6px 12px; font-size:12px;" onclick="abrirModalResenasObra(${obra.id_obra})">⭐ Reseñas</button>
              <button type="button" class="btn btn--gold" style="padding:6px 14px; font-size:12px;" onclick="abrirVideo(${obra.id_obra})">▶ Ver</button>
            </div>
          </div>
        `;
      }).join('');
    }
  }
}

function mostrarPestanaPerfil(tab) {
  const favContent = document.getElementById('perfil-favs-content');
  const histContent = document.getElementById('perfil-history-content');
  const btnFav = document.getElementById('tab-perfil-favs');
  const btnHist = document.getElementById('tab-perfil-history');

  if (tab === 'favs') {
    if (favContent) favContent.style.display = 'block';
    if (histContent) histContent.style.display = 'none';
    if (btnFav) btnFav.classList.add('is-active');
    if (btnHist) btnHist.classList.remove('is-active');
  } else {
    if (favContent) favContent.style.display = 'none';
    if (histContent) histContent.style.display = 'block';
    if (btnFav) btnFav.classList.remove('is-active');
    if (btnHist) btnHist.classList.add('is-active');
  }
}

function _teatroInit() {
  window.scrollTo(0, 0);


  iniciarReproduccionInstantanea();


  inicializarSesion();


  try {
    const rawProg = localStorage.getItem('teatro_progresos');
    if (rawProg) progresosVideo = JSON.parse(rawProg);
  } catch (e) { }


  renderizarInicioDestacadas();
  renderizarCatalogo();
  if (typeof renderizarCalendario === 'function') {
    renderizarCalendario();
  }


  const inputBuscador = document.getElementById('buscador');
  if (inputBuscador) {
    inputBuscador.addEventListener('input', (e) => {
      terminoBusqueda = e.target.value.toLowerCase().trim();
      renderizarCatalogo();
    });
  }


  document.addEventListener('click', (e) => {
    const dropdown = document.getElementById('user-dropdown');
    const userSession = document.getElementById('header-user-session');
    if (dropdown && !dropdown.contains(e.target) && (!userSession || !userSession.contains(e.target))) {
      dropdown.classList.remove('open');
    }

    const notifDd = document.getElementById('dropdown-notificaciones');
    const notifBell = document.getElementById('notif-bell-btn');
    if (notifDd && !notifDd.contains(e.target) && (!notifBell || !notifBell.contains(e.target))) {
      notifDd.style.display = 'none';
    }
  });


  actualizarNotificacionesRecordatorio();
  iniciarRelojNavbar();
}


if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', _teatroInit);
} else {
  setTimeout(_teatroInit, 0);
}


let desfaseTiempoAdminMs = 0;
try {
  const guardadoDesfase = localStorage.getItem('teatro_admin_desfase_ms');
  if (guardadoDesfase) desfaseTiempoAdminMs = parseInt(guardadoDesfase) || 0;
} catch (e) { }

function obtenerFechaSistema() {
  const ahora = new Date();
  if (desfaseTiempoAdminMs !== 0) {
    return new Date(ahora.getTime() + desfaseTiempoAdminMs);
  }
  return ahora;
}

function iniciarRelojNavbar() {
  const horaEl = document.getElementById('reloj-hora');
  const fechaEl = document.getElementById('reloj-fecha');
  const indicadorDesfase = document.getElementById('reloj-desfase-indicador');
  if (!horaEl || !fechaEl) return;

  function actualizar() {
    const ahora = obtenerFechaSistema();
    const hh = String(ahora.getHours()).padStart(2, '0');
    const mm = String(ahora.getMinutes()).padStart(2, '0');
    const ss = String(ahora.getSeconds()).padStart(2, '0');
    horaEl.textContent = `${hh}:${mm}:${ss}`;

    const opcionesFecha = { weekday: 'short', day: 'numeric', month: 'short' };
    fechaEl.textContent = ahora.toLocaleDateString('es-BO', opcionesFecha).replace('.', '');

    if (indicadorDesfase) {
      const mins = Math.round(desfaseTiempoAdminMs / 60000);

      if (mins !== 0 && desfaseTiempoAdminMs !== 0) {
        indicadorDesfase.style.display = 'block';
        indicadorDesfase.textContent = mins > 0 ? `+${mins}m [Admin]` : `${mins}m [Admin]`;
      } else {
        indicadorDesfase.style.display = 'none';
      }
    }
  }

  actualizar();
  setInterval(actualizar, 1000);
}

function adminAjustarTiempoMinutos(minutos) {
  if (!usuarioActual || usuarioActual.admin !== true) {
    mostrarNotificacion('Acceso Denegado', 'Solo usuarios con rol Admin activo pueden alterar el reloj.');
    return;
  }
  desfaseTiempoAdminMs += minutos * 60 * 1000;
  localStorage.setItem('teatro_admin_desfase_ms', String(desfaseTiempoAdminMs));
  actualizarUIHoraAdmin();
  iniciarRelojNavbar();
  if (typeof aplicarEstadoSesion === 'function') aplicarEstadoSesion(false);
  if (typeof renderizarCatalogo === 'function') renderizarCatalogo();
  if (typeof renderizarFormularioResenaDinamico === 'function' && obraSeleccionadaResenas) {
    renderizarFormularioResenaDinamico();
    const badgeEl = document.getElementById('resenas-modal-estado-badge');

    if (badgeEl) {
      const estObr = verificarEstadoEstrenoObra(obraSeleccionadaResenas);
      if (estObr && estObr.habilitada) {
        badgeEl.innerHTML = `<span class="badge-temporada-transcurrida">✓ Obra Efectuada / Estrenada (+3h) · Calificaciones y Comentarios Habilitados</span>`;
      } else if (estObr) {
        badgeEl.innerHTML = `<span style="display:inline-flex; align-items:center; gap:6px; background:rgba(239,68,68,0.15); border:1px solid rgba(239,68,68,0.4); color:#FCA5A5; padding:4px 10px; border-radius:20px; font-size:11.5px; font-weight:700;">⏱️ Comentarios Nuevos Bloqueados hasta 3h post-estreno (${estObr.textoDesbloqueo || estObr.textoEstreno}) · Reseñas Visibles</span>`;
      }
    }
  }
  mostrarNotificacion('Hora del Sistema Manipulada', `Se han ${minutos >= 0 ? 'adelantado' : 'retrocedido'} ${Math.abs(minutos)} minutos.`);
}

function adminAjustarTiempoHoras(horas) {
  adminAjustarTiempoMinutos(horas * 60);
}

function adminFijarHoraManual() {
  if (!usuarioActual || usuarioActual.admin !== true) {
    mostrarNotificacion('Acceso Denegado', 'Solo usuarios con rol Admin activo pueden alterar el reloj.');
    return;
  }
  const fechaActual = obtenerFechaSistema();
  const anio = fechaActual.getFullYear();
  const mes = String(fechaActual.getMonth() + 1).padStart(2, '0');
  const dia = String(fechaActual.getDate()).padStart(2, '0');
  const hh = String(fechaActual.getHours()).padStart(2, '0');
  const mm = String(fechaActual.getMinutes()).padStart(2, '0');
  const actualStr = `${anio}-${mes}-${dia}T${hh}:${mm}`;

  const nuevaStr = prompt('Establecer Fecha y Hora exacta (formato: YYYY-MM-DDTHH:MM):', actualStr);
  if (!nuevaStr) return;

  const nuevaFecha = new Date(nuevaStr);
  if (isNaN(nuevaFecha.getTime())) {
    alert('Formato de fecha u hora no válido.');
    return;
  }

  const ahoraReal = new Date();
  desfaseTiempoAdminMs = nuevaFecha.getTime() - ahoraReal.getTime();
  localStorage.setItem('teatro_admin_desfase_ms', String(desfaseTiempoAdminMs));
  actualizarUIHoraAdmin();
  iniciarRelojNavbar();
  if (typeof aplicarEstadoSesion === 'function') aplicarEstadoSesion(false);
  if (typeof renderizarCatalogo === 'function') renderizarCatalogo();
  if (typeof renderizarFormularioResenaDinamico === 'function' && obraSeleccionadaResenas) {
    renderizarFormularioResenaDinamico();
  }
  mostrarNotificacion('Hora Exacta Establecida', `Nueva fecha/hora del sistema: ${nuevaFecha.toLocaleString('es-BO')}`);
}

function adminRestablecerHoraReal() {
  if (!usuarioActual || usuarioActual.admin !== true) {
    mostrarNotificacion('Acceso Denegado', 'Solo usuarios con rol Admin activo pueden alterar el reloj.');
    return;
  }
  desfaseTiempoAdminMs = 0;
  localStorage.removeItem('teatro_admin_desfase_ms');
  actualizarUIHoraAdmin();
  iniciarRelojNavbar();
  if (typeof aplicarEstadoSesion === 'function') aplicarEstadoSesion(false);
  if (typeof renderizarCatalogo === 'function') renderizarCatalogo();
  if (typeof renderizarFormularioResenaDinamico === 'function' && obraSeleccionadaResenas) {
    renderizarFormularioResenaDinamico();
  }
  mostrarNotificacion('Hora Restaurada', 'El reloj ha vuelto a la hora oficial de Bolivia en tiempo real.');
}

function actualizarUIHoraAdmin() {
  const labelActual = document.getElementById('admin-tiempo-actual-label');
  const inputManual = document.getElementById('admin-time-input');
  if (labelActual) {
    const d = obtenerFechaSistema();
    labelActual.textContent = d.toLocaleString('es-BO');
  }
  if (inputManual) {
    const d = obtenerFechaSistema();
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const dia = String(d.getDate()).padStart(2, '0');
    const hh = String(d.getHours()).padStart(2, '0');
    const mm = String(d.getMinutes()).padStart(2, '0');
    inputManual.value = `${y}-${m}-${dia}T${hh}:${mm}`;
  }
}

function inicializarSesion() {
  const guardado = localStorage.getItem('teatro_usuario');
  if (guardado) {
    try {
      usuarioActual = JSON.parse(guardado);
    } catch (e) {
      usuarioActual = USUARIOS_DEMO[2];
    }
  } else {

    usuarioActual = null;
  }
  aplicarEstadoSesion(false);
}

function aplicarEstadoSesion(mostrarToast = false) {
  const btnLogin = document.getElementById('header-login-btn');
  const userSession = document.getElementById('header-user-session');
  const avatarEl = document.getElementById('header-user-avatar');
  const nameEl = document.getElementById('header-user-name');

  const ddName = document.getElementById('dd-user-name');
  const ddEmail = document.getElementById('dd-user-email');
  const ddBadge = document.getElementById('dd-user-badge');
  const ddTipo = document.getElementById('dd-user-tipo');
  const ddFavCount = document.getElementById('dd-fav-count');

  const directorBar = document.getElementById('director-tools-bar');
  const adminDbBtn = document.getElementById('navbar-admin-db-btn');

  if (usuarioActual) {
    if (btnLogin) btnLogin.style.display = 'none';
    if (userSession) userSession.style.display = 'flex';
    const nombreLimpio = usuarioActual.nombre.split('—')[0].trim();
    if (nameEl) nameEl.textContent = nombreLimpio;
    if (avatarEl) avatarEl.textContent = usuarioActual.avatar || 'AV';


    const infoRol = reconocerRolPorCorreo(usuarioActual.email, usuarioActual.rol);
    usuarioActual.rol = infoRol.rol;
    usuarioActual.tipo_usuario = infoRol.tipo_usuario;
    const esDirector = infoRol.esDirector;
    const esAdmin = esUsuarioAdmin(usuarioActual);
    usuarioActual.admin = esAdmin;


    const vigencia = typeof verificarVigenciaMembresia === 'function' ? verificarVigenciaMembresia(usuarioActual) : { vigente: true };
    const tieneMembresia = vigencia.vigente === true;
    usuarioActual.tiene_membresia_vigente = tieneMembresia;


    if (adminDbBtn) {
      adminDbBtn.style.display = esAdmin ? 'inline-flex' : 'none';
    }

    if (ddName) ddName.textContent = usuarioActual.nombre;
    if (ddEmail) ddEmail.textContent = usuarioActual.email;
    if (ddTipo) {
      ddTipo.innerHTML = `<span style="display:inline-flex; align-items:center; gap:6px; color:${infoRol.color};">${infoRol.icono} <strong>${infoRol.tipo_usuario}</strong></span>`;
    }
    if (ddBadge) {
      if (tieneMembresia) {
        ddBadge.style.display = 'inline-block';
        ddBadge.textContent = `🟢 ${usuarioActual.tipo_membresia || usuarioActual.plan || 'Membresía Vigente'} (${vigencia.tiempoRestanteTexto || 'Activa'})`;
        ddBadge.style.background = '#005289';
        ddBadge.style.color = '#F2C230';
        ddBadge.style.border = 'none';
      } else {

        ddBadge.style.display = 'none';
        ddBadge.textContent = '';
      }
    }
    if (ddFavCount) ddFavCount.textContent = favoritosUsuario.size;

    if (directorBar) {
      directorBar.style.display = esDirector ? 'flex' : 'none';
    }

    const relojBox = document.getElementById('navbar-reloj-box');
    if (relojBox) {
      relojBox.style.cursor = esAdmin ? 'pointer' : 'default';
      relojBox.title = esAdmin ? 'Hacer clic para manipular la fecha y hora del sistema (Modo Admin)' : 'Hora oficial de Bolivia';
    }

    if (mostrarToast) {
      mostrarNotificacion(`Bienvenido, ${nombreLimpio}`, `Sesión activa · ${tieneMembresia ? (usuarioActual.tipo_membresia || usuarioActual.plan || 'Membresía Vigente') : 'Sin Membresía'}`);
    }
  } else {
    if (btnLogin) btnLogin.style.display = 'inline-flex';
    if (userSession) userSession.style.display = 'none';
    if (directorBar) directorBar.style.display = 'none';
    if (adminDbBtn) adminDbBtn.style.display = 'none';
    const relojBox = document.getElementById('navbar-reloj-box');
    if (relojBox) {
      relojBox.style.cursor = 'default';
      relojBox.title = 'Hora oficial de Bolivia';
    }

    if (mostrarToast) {
      mostrarNotificacion('Sesión Finalizada', 'Has salido de tu cuenta');
    }
  }

  if (typeof renderizarCalendario === 'function') {
    renderizarCalendario();
  }
  actualizarNotificacionesRecordatorio();
  actualizarVisibilidadPlanesMembresia();
}

function actualizarVisibilidadPlanesMembresia() {
  const cardPlatea = document.getElementById('card-plan-platea-estudiantil');
  if (!cardPlatea) return;



  const emailNorm = (usuarioActual?.email || '').trim().toLowerCase();
  const esEstudiante = emailNorm.endsWith('@ucb.edu.bo') && usuarioActual?.rol === 'espectador_universitario';
  const esNoEstudiante = usuarioActual && (!emailNorm.endsWith('@ucb.edu.bo') || emailNorm.endsWith('@gmail.com'));

  if (esNoEstudiante) {
    cardPlatea.style.display = 'none';
  } else {
    cardPlatea.style.display = '';
  }
}

function iniciarSesionComo(idUsuario) {
  const tabla = obtenerTablaUsuarios();
  const usuario = tabla.find(u => u.id_usuario === idUsuario) || USUARIOS_SEMILLA.find(u => u.id_usuario === idUsuario);
  if (usuario) {
    usuarioActual = Object.assign({}, usuario);
    const infoRol = reconocerRolPorCorreo(usuarioActual.email, usuarioActual.rol);
    usuarioActual.rol = infoRol.rol;
    usuarioActual.tipo_usuario = infoRol.tipo_usuario;
    localStorage.setItem('teatro_usuario', JSON.stringify(usuarioActual));
    localStorage.setItem('teatro_token', `jwt-demo-${usuario.email}`);


    favoritosUsuario = new Set();







    const dropdown = document.getElementById('user-dropdown');
    if (dropdown) dropdown.classList.remove('open');

    aplicarEstadoSesion(true);
    renderizarCatalogo();


    if (obraPendienteReserva) {
      const p = obraPendienteReserva;
      obraPendienteReserva = null;
      setTimeout(() => iniciarReservaPlaza(p.id_obra), 500);
    }
  }
}

let emailFallidoParaRegistro = '';

function cambiarAuthTab(tab) {
  const viewLogin = document.getElementById('view-login');
  const viewRegister = document.getElementById('view-register');
  const btnLogin = document.getElementById('tab-btn-login');
  const btnRegister = document.getElementById('tab-btn-register');

  if (tab === 'login') {
    if (viewLogin) viewLogin.style.display = 'block';
    if (viewRegister) viewRegister.style.display = 'none';
    if (btnLogin) btnLogin.classList.add('active');
    if (btnRegister) btnRegister.classList.remove('active');
    actualizarDeteccionRolLogin();
  } else {
    if (viewLogin) viewLogin.style.display = 'none';
    if (viewRegister) viewRegister.style.display = 'block';
    if (btnLogin) btnLogin.classList.remove('active');
    if (btnRegister) btnRegister.classList.add('active');
    if (emailFallidoParaRegistro) {
      const regEmail = document.getElementById('reg-email');
      if (regEmail) regEmail.value = emailFallidoParaRegistro;
    }
    actualizarDeteccionRolRegister();
  }
}

function iniciarComoInvitado() {
  usuarioActual = {
    id_usuario: 0,
    nombre: 'Invitado Cultural',
    email: 'invitado@teatro.ucb.edu.bo',
    rol: 'invitado',
    avatar: 'IN',
    plan: 'Acceso Público'
  };
  localStorage.setItem('teatro_usuario', JSON.stringify(usuarioActual));
  localStorage.setItem('teatro_token', 'jwt-invitado-demo');
  cerrarModalLogin();
  aplicarEstadoSesion(true);
  renderizarCatalogo();
  mostrarNotificacion('Modo Invitado Activo', 'Acceso a funciones y catálogo público.');
}

async function handleLoginSubmit(event) {
  event.preventDefault();
  const emailInput = document.getElementById('login-email');
  const passInput = document.getElementById('login-password');
  const email = emailInput ? emailInput.value.trim() : '';
  const pass = passInput ? passInput.value : '';


  try {
    const res = await fetch('http://localhost:3000/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password: pass })
    });
    if (res.ok) {
      const data = await res.json();
      usuarioActual = data.usuario;
      if (planPendienteMembresia) {
        usuarioActual.plan = planPendienteMembresia.nombre;
      }
      localStorage.setItem('teatro_token', data.token);
      localStorage.setItem('teatro_usuario', JSON.stringify(usuarioActual));
      const planActivado = planPendienteMembresia ? planPendienteMembresia.nombre : null;
      planPendienteMembresia = null;
      cerrarModalLogin();
      aplicarEstadoSesion(true);
      if (planActivado) {
        setTimeout(() => {
          mostrarNotificacion('¡Membresía Activada!', `Se ha asignado el plan "${planActivado}" a tu cuenta.`);
        }, 1000);
      }
      return;
    }
  } catch (e) {

  }


  const usuarios = obtenerTablaUsuarios();
  const emailNorm = typeof normalizarEmail === 'function' ? normalizarEmail(email) : email.toLowerCase().trim();
  const match = usuarios.find(u => {
    const uNorm = typeof normalizarEmail === 'function' ? normalizarEmail(u.email) : (u.email || '').toLowerCase().trim();
    return uNorm === emailNorm;
  });

  if (!match) {
    emailFallidoParaRegistro = email;
    mostrarAlertaUsuarioNoRegistrado(email);
    return;
  }

  const passTrim = (pass || '').trim();
  const esDylan = (match.email && normalizarEmail(match.email).includes('dylan')) || emailNorm.includes('dylan');
  const passValido = (match.password && passTrim === match.password) ||
    (match.passAlt && passTrim === match.passAlt) ||
    (esDylan && (passTrim === 'ortuno123' || passTrim === 'ortuño123')) ||
    (passTrim === 'password123');

  if (!passValido) {
    alert('Contraseña incorrecta. Por favor verifica tus credenciales para ingresar.');
    return;
  }


  const infoRol = reconocerRolPorCorreo(match.email, match.rol);
  match.rol = infoRol.rol;
  match.tipo_usuario = infoRol.tipo_usuario;
  match.admin = esUsuarioAdmin(match);
  const emailMatchNorm = (match.email || '').trim().toLowerCase();
  const esEstudianteMatch = emailMatchNorm.endsWith('@ucb.edu.bo');
  if (!match.tipo_membresia) {
    match.tipo_membresia = match.plan || (match.tiene_membresia_vigente ? (esEstudianteMatch ? 'Platea Estudiantil' : 'Pase Función PPV') : 'Sin Membresía Activa');
  }
  usuarioActual = match;

  if (planPendienteMembresia) {

    if (planPendienteMembresia.id === 1 && !esEstudianteMatch) {
      planPendienteMembresia = null;
      mostrarNotificacion('Plan Exclusivo Estudiantes', 'La Platea Estudiantil está reservada para estudiantes con correo @ucb.edu.bo. Tu plan no ha sido modificado.');
    } else {
      const cadInfo = typeof calcularCaducidadPlan === 'function' ? calcularCaducidadPlan(planPendienteMembresia.nombre) : null;
      usuarioActual.plan = planPendienteMembresia.nombre;
      usuarioActual.tipo_membresia = planPendienteMembresia.nombre;
      usuarioActual.tiene_membresia_vigente = true;
      if (cadInfo) {
        usuarioActual.fecha_inicio_membresia = cadInfo.fechaInicioIso;
        usuarioActual.fecha_fin_membresia = cadInfo.fechaFinIso;
      }
      const idx = usuarios.findIndex(u => u.id_usuario === match.id_usuario);
      if (idx !== -1) {
        usuarios[idx].plan = planPendienteMembresia.nombre;
        usuarios[idx].tipo_membresia = planPendienteMembresia.nombre;
        usuarios[idx].tiene_membresia_vigente = true;
        if (cadInfo) {
          usuarios[idx].fecha_inicio_membresia = cadInfo.fechaInicioIso;
          usuarios[idx].fecha_fin_membresia = cadInfo.fechaFinIso;
        }
        usuarios[idx].rol = infoRol.rol;
        usuarios[idx].tipo_usuario = infoRol.tipo_usuario;
        usuarios[idx].admin = match.admin;
        localStorage.setItem('teatro_usuarios_db_v6', JSON.stringify(usuarios));
      }
    }
  }
  localStorage.setItem('teatro_usuario', JSON.stringify(usuarioActual));
  localStorage.setItem('teatro_token', 'jwt-token-' + match.id_usuario);
  const planActivado = planPendienteMembresia ? planPendienteMembresia.nombre : null;
  planPendienteMembresia = null;
  cerrarModalLogin();
  aplicarEstadoSesion(true);
  renderizarCatalogo();
  if (planActivado) {
    setTimeout(() => {
      mostrarNotificacion('¡Membresía Activada!', `Se ha asignado el plan "${planActivado}" a tu cuenta.`);
    }, 1000);
  }

  if (obraPendienteReserva) {
    const ob = obraPendienteReserva;
    obraPendienteReserva = null;
    setTimeout(() => iniciarReservaPlaza(ob.id_obra), 500);
  }
}

function handleRegisterSubmit(event) {
  event.preventDefault();
  const nombre = document.getElementById('reg-nombre').value.trim();
  const email = document.getElementById('reg-email').value.trim();
  const selectRol = document.getElementById('reg-rol').value;
  const pass = document.getElementById('reg-password').value;
  const confirm = document.getElementById('reg-confirm').value;

  if (pass !== confirm) {
    alert('Las contraseñas no coinciden. Por favor ingresa la misma contraseña en ambos campos.');
    return;
  }

  const usuarios = obtenerTablaUsuarios();
  const emailNorm = typeof normalizarEmail === 'function' ? normalizarEmail(email) : email.toLowerCase().trim();
  const existe = usuarios.find(u => {
    const uNorm = typeof normalizarEmail === 'function' ? normalizarEmail(u.email) : (u.email || '').toLowerCase().trim();
    return uNorm === emailNorm;
  });
  if (existe) {
    alert('Este correo electrónico ya se encuentra registrado en Primer Acto. Por favor inicia sesión.');
    cambiarAuthTab('login');
    const lEmail = document.getElementById('login-email');
    if (lEmail) {
      lEmail.value = email;
      actualizarDeteccionRolLogin();
    }
    return;
  }




  let rolFinal = 'espectador_regular';
  let tipoUsuarioFinal = 'Usuario Espectador Regular';

  if (emailNorm.endsWith('@ucb.edu.bo')) {
    if (emailNorm === 'admin@teatro.ucb.edu.bo' || emailNorm.startsWith('director@teatro.ucb.edu.bo')) {
      rolFinal = 'director';
      tipoUsuarioFinal = 'Director';
    } else {
      rolFinal = 'espectador_universitario';
      tipoUsuarioFinal = 'Espectador Universitario / Estudiante Regular UCB';
    }
  } else if (emailNorm.endsWith('@gmail.com')) {
    if (selectRol === 'director' || emailNorm === 'direc.teatro1@gmail.com' || emailNorm.startsWith('direc.teatro')) {
      rolFinal = 'director';
      tipoUsuarioFinal = 'Director';
    } else if (selectRol === 'critico') {
      rolFinal = 'critico';
      tipoUsuarioFinal = 'Crítico Teatral / Prensa Especializada';
    } else {
      rolFinal = 'espectador_regular';
      tipoUsuarioFinal = 'Usuario Espectador Regular';
    }
  } else {
    const infoRol = reconocerRolPorCorreo(email, selectRol);
    rolFinal = infoRol.rol;
    tipoUsuarioFinal = infoRol.tipo_usuario;
  }

  const esDirector = rolFinal === 'director';
  const esEstudianteUcb = rolFinal === 'espectador_universitario';
  const esCritico = rolFinal === 'critico';


  let planElegido = planPendienteMembresia ? planPendienteMembresia.nombre : null;
  if (planElegido === 'Platea Estudiantil' && !esEstudianteUcb) {
    planElegido = null;
  }
  const planAsignado = planElegido || (esDirector ? 'Plan Anual' : (esEstudianteUcb ? 'Platea Estudiantil' : (esCritico ? 'Prensa & Crítica Cultural' : null)));
  const tienePlanVigente = !!planAsignado;
  const caducidadReg = (tienePlanVigente && typeof calcularCaducidadPlan === 'function') ? calcularCaducidadPlan(planAsignado) : null;

  const esAdminUser = esUsuarioAdmin({ email: email });


  let nombreFormateado = nombre;
  if (esEstudianteUcb && !nombreFormateado.includes('Estudiante UCB')) {
    nombreFormateado = `${nombreFormateado.split('—')[0].trim()} — Estudiante UCB`;
  }

  const nuevoUsuario = {
    id_usuario: usuarios.length + 1,
    nombre: nombreFormateado,
    email: email,
    password: pass,
    passAlt: 'password123',
    rol: rolFinal,
    tipo_usuario: tipoUsuarioFinal,
    tipo_membresia: planAsignado || 'Sin Membresía Activa',
    tiene_membresia_vigente: tienePlanVigente,
    fecha_inicio_membresia: caducidadReg ? caducidadReg.fechaInicioIso : null,
    fecha_fin_membresia: caducidadReg ? caducidadReg.fechaFinIso : null,
    admin: esAdminUser,
    avatar: nombre.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase() || 'US',
    plan: planAsignado
  };

  guardarUsuarioEnTabla(nuevoUsuario);


  usuarioActual = nuevoUsuario;
  localStorage.setItem('teatro_usuario', JSON.stringify(usuarioActual));
  localStorage.setItem('teatro_token', 'jwt-token-' + nuevoUsuario.id_usuario);

  const planActivado = planPendienteMembresia ? planPendienteMembresia.nombre : null;
  planPendienteMembresia = null;

  cerrarModalLogin();
  aplicarEstadoSesion(true);
  renderizarCatalogo();
  mostrarNotificacion('¡Registro Exitoso!', `Bienvenido a Primer Acto, ${nombre}.`);
  if (planActivado) {
    setTimeout(() => {
      mostrarNotificacion('¡Membresía Activada!', `Se ha activado el plan "${planActivado}" para tu nueva cuenta.`);
    }, 1200);
  }
}

function mostrarAlertaUsuarioNoRegistrado(email) {
  const alertModal = document.getElementById('alert-not-found-modal');
  const msgEl = document.getElementById('alert-not-found-msg');
  if (msgEl) {
    msgEl.innerHTML = `El correo <strong>${email}</strong> no está registrado en la tabla de usuarios de Primer Acto.<br><br>¿Deseas registrar una nueva cuenta con estos datos ahora mismo o continuar como invitado?`;
  }
  if (alertModal) alertModal.classList.remove('is-hidden');
}

function cerrarAlertModal() {
  const alertModal = document.getElementById('alert-not-found-modal');
  if (alertModal) alertModal.classList.add('is-hidden');
}

function procederConRegistroDesdeAlerta() {
  cerrarAlertModal();
  abrirModalLogin();
  cambiarAuthTab('register');
}

function toggleVisibilidadPassword(inputId, btn) {
  const input = document.getElementById(inputId);
  if (!input) return;
  const svgEyeOpen = `<svg class="eye-icon" width="${inputId === 'login-password' ? '19' : '16'}" height="${inputId === 'login-password' ? '19' : '16'}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle></svg>`;
  const svgEyeClosed = `<svg class="eye-icon" width="${inputId === 'login-password' ? '19' : '16'}" height="${inputId === 'login-password' ? '19' : '16'}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"></path><line x1="1" y1="1" x2="23" y2="23"></line></svg>`;

  if (input.type === 'password') {
    input.type = 'text';
    btn.innerHTML = svgEyeClosed;
    btn.title = 'Ocultar contraseña';
    btn.style.color = '#F2C230';
  } else {
    input.type = 'password';
    btn.innerHTML = svgEyeOpen;
    btn.title = 'Mostrar contraseña';
    btn.style.color = '#94A3B8';
  }
}

function cerrarSesion() {
  usuarioActual = null;
  localStorage.removeItem('teatro_usuario');
  localStorage.removeItem('teatro_token');
  const dropdown = document.getElementById('user-dropdown');
  if (dropdown) dropdown.classList.remove('open');
  const adminDbBtn = document.getElementById('navbar-admin-db-btn');
  if (adminDbBtn) adminDbBtn.style.display = 'none';
  cerrarModalAdminDB();
  cerrarModalTiempoSistema();
  aplicarEstadoSesion(false);
  renderizarCatalogo();
}

let modoAdminActivo = false;
let pestanaAdminActual = 'usuarios';

function handleClickBrandUCB(event) {
  if (event) event.preventDefault();
  if (esUsuarioAdmin(usuarioActual)) {
    abrirModalAdminDB();
  } else {
    navegarAPantalla('inicio');
  }
}

function toggleModoAdmin() {
  if (!esUsuarioAdmin(usuarioActual)) {
    mostrarNotificacion('Acceso Denegado', 'Esta función es exclusiva para administradores autorizados de Primer Acto.');
    return;
  }
  abrirModalAdminDB();
}

function abrirModalAdminDB() {
  const modal = document.getElementById('modal-admin-db');
  if (modal) {
    modal.classList.remove('is-hidden');
    renderizarPestanaAdmin();
  }
}

function cerrarModalAdminDB() {
  const modal = document.getElementById('modal-admin-db');
  if (modal) modal.classList.add('is-hidden');
}

function abrirControlTiempoNavbar() {

  if (!usuarioActual || usuarioActual.admin !== true) {
    return;
  }
  abrirModalTiempoSistema();
}

function abrirModalTiempoSistema() {
  const modal = document.getElementById('modal-tiempo-sistema');
  if (modal) {
    modal.classList.remove('is-hidden');
    renderizarModalTiempo();
  }
}

function cerrarModalTiempoSistema() {
  const modal = document.getElementById('modal-tiempo-sistema');
  if (modal) modal.classList.add('is-hidden');
}

function renderizarModalTiempo() {
  const cont = document.getElementById('tiempo-modal-body');
  const badge = document.getElementById('badge-tiempo-desfase');
  if (!cont) return;

  const fechaActual = obtenerFechaSistema();
  const desfaseMins = Math.round(desfaseTiempoAdminMs / 60000);
  const y = fechaActual.getFullYear();
  const m = String(fechaActual.getMonth() + 1).padStart(2, '0');
  const dia = String(fechaActual.getDate()).padStart(2, '0');
  const hh = String(fechaActual.getHours()).padStart(2, '0');
  const mm = String(fechaActual.getMinutes()).padStart(2, '0');
  const valInput = `${y}-${m}-${dia}T${hh}:${mm}`;

  if (badge) {
    if (desfaseMins !== 0 && desfaseTiempoAdminMs !== 0) {
      badge.style.display = 'inline-block';
      badge.style.background = '#EF4444';
      badge.textContent = `DESFASE: ${desfaseMins > 0 ? '+' : ''}${desfaseMins} MIN`;
    } else {
      badge.style.display = 'inline-block';
      badge.style.background = '#22C55E';
      badge.textContent = 'TIEMPO REAL';
    }
  }

  cont.innerHTML = `
        <div style="background:rgba(255,255,255,0.02); border:1px solid rgba(255,255,255,0.08); border-radius:12px; padding:20px; max-width:850px; margin:0 auto;">
          <div style="text-align:center; padding:18px; background:#070B16; border-radius:10px; margin-bottom:20px; border:1px solid rgba(242,194,48,0.25);">
            <span style="font-size:11px; color:#94A3B8; text-transform:uppercase; letter-spacing:1px; font-weight:700;">Hora y Fecha Simulada Actual</span>
            <div id="admin-tiempo-actual-label" style="font-family:'JetBrains Mono',monospace; font-size:30px; font-weight:900; color:#F8FAFC; margin-top:6px;">
              ${fechaActual.toLocaleString('es-BO')}
            </div>
          </div>

          
          <div style="margin-bottom:22px;">
            <label style="display:block; font-size:12px; color:#CBD5E1; font-weight:700; margin-bottom:8px;">
              Ajustes Rápidos (Adelantar / Retroceder Tiempo):
            </label>
            <div style="display:flex; gap:8px; flex-wrap:wrap;">
              <button type="button" class="btn btn--outline" onclick="adminAjustarTiempoMinutos(-60); renderizarModalTiempo();" style="font-size:12px; padding:8px 12px; border-color:rgba(239,68,68,0.4); color:#fca5a5;">
                ⏪ -1 Hora
              </button>
              <button type="button" class="btn btn--outline" onclick="adminAjustarTiempoMinutos(-30); renderizarModalTiempo();" style="font-size:12px; padding:8px 12px; border-color:rgba(239,68,68,0.4); color:#fca5a5;">
                ◀ -30 Min
              </button>
              <button type="button" class="btn btn--outline" onclick="adminAjustarTiempoMinutos(-15); renderizarModalTiempo();" style="font-size:12px; padding:8px 12px; border-color:rgba(239,68,68,0.4); color:#fca5a5;">
                ◀ -15 Min
              </button>
              <button type="button" class="btn btn--outline" onclick="adminAjustarTiempoMinutos(15); renderizarModalTiempo();" style="font-size:12px; padding:8px 12px; border-color:rgba(34,197,94,0.4); color:#86efac;">
                ▶ +15 Min
              </button>
              <button type="button" class="btn btn--outline" onclick="adminAjustarTiempoMinutos(30); renderizarModalTiempo();" style="font-size:12px; padding:8px 12px; border-color:rgba(34,197,94,0.4); color:#86efac;">
                ▶ +30 Min
              </button>
              <button type="button" class="btn btn--outline" onclick="adminAjustarTiempoMinutos(60); renderizarModalTiempo();" style="font-size:12px; padding:8px 12px; border-color:rgba(34,197,94,0.4); color:#86efac;">
                ⏩ +1 Hora
              </button>
              <button type="button" class="btn btn--outline" onclick="adminAjustarTiempoHoras(24); renderizarModalTiempo();" style="font-size:12px; padding:8px 12px; border-color:rgba(242,194,48,0.4); color:#F2C230;">
                📅 +1 Día
              </button>
              <button type="button" class="btn btn--outline" onclick="adminAjustarTiempoHoras(24 * 31); renderizarModalTiempo();" style="font-size:12px; padding:8px 12px; border-color:rgba(239,68,68,0.5); color:#FCA5A5;" title="Avanzar 1 mes para simular caducidad de membresía">
                ⏳ +1 Mes (Caducar)
              </button>
              <button type="button" class="btn btn--outline" onclick="adminRestablecerHoraReal(); renderizarModalTiempo();" style="font-size:12px; padding:8px 12px; border-color:rgba(255,255,255,0.3); color:#fff;">
                🔄 Hora Real
              </button>
            </div>
          </div>

          
          <div style="background:rgba(255,255,255,0.03); border-radius:10px; padding:14px; border:1px solid rgba(255,255,255,0.08); display:flex; gap:12px; align-items:center; justify-content:space-between; flex-wrap:wrap;">
            <div>
              <strong style="color:#F8FAFC; font-size:13px; display:block;">Establecer Fecha y Hora Específica</strong>
              <span style="color:#94A3B8; font-size:11.5px;">Selecciona la fecha y hora exacta que desees:</span>
            </div>
            <div style="display:flex; gap:8px; align-items:center;">
              <input type="datetime-local" id="admin-time-input" value="${valInput}" style="background:#0B1020; border:1px solid rgba(255,255,255,0.2); border-radius:6px; color:#F8FAFC; padding:7px 10px; font-size:13px;">
              <button type="button" class="btn btn--gold" onclick="const v = document.getElementById('admin-time-input').value; if(v){ const nueva = new Date(v); const ahora = new Date(); desfaseTiempoAdminMs = nueva.getTime() - ahora.getTime(); localStorage.setItem('teatro_admin_desfase_ms', String(desfaseTiempoAdminMs)); actualizarUIHoraAdmin(); iniciarRelojNavbar(); if (typeof aplicarEstadoSesion === 'function') aplicarEstadoSesion(false); if (typeof renderizarCatalogo === 'function') renderizarCatalogo(); if (typeof renderizarFormularioResenaDinamico === 'function' && obraSeleccionadaResenas) renderizarFormularioResenaDinamico(); mostrarNotificacion('Hora Actualizada', 'Reloj sincronizado con: ' + nueva.toLocaleString('es-BO')); renderizarModalTiempo(); }" style="padding:8px 14px; font-size:12px; font-weight:700;">
                Aplicar
              </button>
            </div>
          </div>
        </div>
      `;
}

function cambiarPestanaAdmin(pestana) {
  pestanaAdminActual = pestana;
  ['usuarios', 'obras', 'reservas', 'funciones', 'asistencias', 'resenas'].forEach(p => {
    const btn = document.getElementById(`admin-tab-btn-${p}`);
    if (btn) {
      if (p === pestana) btn.classList.add('is-active');
      else btn.classList.remove('is-active');
    }
  });
  renderizarPestanaAdmin();
}


/* Bloque responsive admin: convierte filas de tablas en botones desplegables para móvil y tablet */
function construirAcordeonMovilAdmin(cont) {
  if (!cont) return;
  const table = cont.querySelector('table');
  if (!table) return;
  const headers = Array.from(table.querySelectorAll('thead th')).map(th => th.textContent.trim());
  const rows = Array.from(table.querySelectorAll('tbody tr'));
  if (rows.length === 0) return;

  const wrap = document.createElement('div');
  wrap.className = 'admin-mobile-accordion';

  rows.forEach(tr => {
    const cells = Array.from(tr.querySelectorAll('td'));
    if (cells.length === 0) return;

    const details = document.createElement('details');
    details.className = 'admin-tupla-dropdown';

    const summary = document.createElement('summary');
    summary.className = 'admin-tupla-btn';
    const c0 = cells[0] ? cells[0].textContent.trim() : '';
    const c1 = cells[1] ? cells[1].textContent.trim() : '';
    summary.innerHTML = `<span><strong style="color:#F2C230;">${c0}</strong>${c1 ? ' · ' + c1 : ''}</span><span class="admin-tupla-chevron">▾</span>`;
    details.appendChild(summary);

    const body = document.createElement('div');
    body.className = 'admin-tupla-summary';

    cells.forEach((td, idx) => {
      const label = headers[idx] || `Campo ${idx + 1}`;
      if (label.toLowerCase().includes('acci')) {
        const actDiv = document.createElement('div');
        actDiv.className = 'admin-tupla-actions';
        actDiv.innerHTML = td.innerHTML;
        body.appendChild(actDiv);
      } else {
        const rowDiv = document.createElement('div');
        rowDiv.className = 'admin-tupla-row';
        rowDiv.innerHTML = `<span class="admin-tupla-label">${label}:</span><span>${td.innerHTML}</span>`;
        body.appendChild(rowDiv);
      }
    });

    details.appendChild(body);
    wrap.appendChild(details);
  });

  cont.appendChild(wrap);
}

/* Módulo administrador de BD: renderiza tablas de usuarios, obras, reservas, funciones, asistencias y reseñas */
function renderizarPestanaAdmin() {
  const cont = document.getElementById('admin-tabla-contenido');
  if (!cont) return;

  if (pestanaAdminActual === 'usuarios') {
    const usuarios = obtenerTablaUsuarios();
    cont.innerHTML = `
      <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px;">
        <span style="font-size:13px; color:#94A3B8;">Mostrando <strong>${usuarios.length}</strong> tuplas en <code>teatro.usuarios</code></span>
        <button type="button" class="btn btn--gold" onclick="adminCrearTupla('usuarios')" style="font-size:12px; padding:6px 12px;">+ Nueva Tupla Usuario</button>
      </div>
      <table style="width:100%; border-collapse:collapse; font-size:12px; color:#CBD5E1; text-align:left;">
        <thead>
          <tr style="background:rgba(255,255,255,0.06); border-bottom:1px solid rgba(255,255,255,0.12); color:#F2C230;">
            <th style="padding:8px 10px;">ID</th>
            <th style="padding:8px 10px;">Nombre</th>
            <th style="padding:8px 10px;">Email</th>
            <th style="padding:8px 10px;">Rol</th>
            <th style="padding:8px 10px;">Membresía</th>
            <th style="padding:8px 10px;">Admin</th>
            <th style="padding:8px 10px; text-align:center;">Acciones</th>
          </tr>
        </thead>
        <tbody>
          ${usuarios.map(u => `
            <tr style="border-bottom:1px solid rgba(255,255,255,0.04);">
              <td style="padding:8px 10px; font-weight:700; color:#fff;">${u.id_usuario}</td>
              <td style="padding:8px 10px;">${u.nombre}</td>
              <td style="padding:8px 10px; color:#38BDF8;">${u.email}</td>
              <td style="padding:8px 10px;"><span style="background:rgba(255,255,255,0.08); padding:2px 6px; border-radius:4px;">${u.rol}</span></td>
              <td style="padding:8px 10px; color:#F2C230;">${u.tipo_membresia || u.plan || 'Sin Membresía'}</td>
              <td style="padding:8px 10px;">${u.admin ? '<span style="color:#22C55E; font-weight:bold;">SÍ</span>' : '<span style="color:#64748B;">NO</span>'}</td>
              <td style="padding:8px 10px; text-align:center; white-space:nowrap;">
                <button type="button" onclick="adminEditarTupla('usuarios', ${u.id_usuario})" style="background:#005289; color:#fff; border:none; padding:4px 8px; border-radius:4px; cursor:pointer; font-size:11px; margin-right:4px;">Editar</button>
                <button type="button" onclick="adminEliminarTupla('usuarios', ${u.id_usuario})" style="background:#EF4444; color:#fff; border:none; padding:4px 8px; border-radius:4px; cursor:pointer; font-size:11px;">Eliminar</button>
              </td>
            </tr>
          `).join('')}
        </tbody>
      </table>
    `;
  } else if (pestanaAdminActual === 'obras') {
    const obras = typeof obtenerObrasDb === 'function' ? obtenerObrasDb() : OBRAS;
    cont.innerHTML = `
      <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px;">
        <span style="font-size:13px; color:#94A3B8;">Mostrando <strong>${obras.length}</strong> tuplas en <code>teatro.obras</code></span>
        <button type="button" class="btn btn--gold" onclick="abrirModalRegistrarObra()" style="font-size:12px; padding:6px 12px;">+ Nueva Obra</button>
      </div>
      <table style="width:100%; border-collapse:collapse; font-size:12px; color:#CBD5E1; text-align:left;">
        <thead>
          <tr style="background:rgba(255,255,255,0.06); border-bottom:1px solid rgba(255,255,255,0.12); color:#F2C230;">
            <th style="padding:8px 10px;">ID</th>
            <th style="padding:8px 10px;">Título</th>
            <th style="padding:8px 10px;">Género</th>
            <th style="padding:8px 10px;">Director</th>
            <th style="padding:8px 10px;">Duración</th>
            <th style="padding:8px 10px;">Veces Emitida</th>
            <th style="padding:8px 10px; text-align:center;">Acciones</th>
          </tr>
        </thead>
        <tbody>
          ${obras.map(o => `
            <tr style="border-bottom:1px solid rgba(255,255,255,0.04);">
              <td style="padding:8px 10px; font-weight:700; color:#fff;">${o.id_obra}</td>
              <td style="padding:8px 10px; font-weight:600; color:#F8FAFC;">${o.titulo}</td>
              <td style="padding:8px 10px;">${o.categoriaNombre || o.categoria}</td>
              <td style="padding:8px 10px;">${o.director}</td>
              <td style="padding:8px 10px;">${o.duracion_min} min</td>
              <td style="padding:8px 10px; color:#F2C230; font-weight:700;">${o.veces_interpretada || 12}</td>
              <td style="padding:8px 10px; text-align:center; white-space:nowrap;">
                <button type="button" onclick="adminEditarTupla('obras', ${o.id_obra})" style="background:#005289; color:#fff; border:none; padding:4px 8px; border-radius:4px; cursor:pointer; font-size:11px; margin-right:4px;">Editar</button>
                <button type="button" onclick="adminEliminarTupla('obras', ${o.id_obra})" style="background:#EF4444; color:#fff; border:none; padding:4px 8px; border-radius:4px; cursor:pointer; font-size:11px;">Eliminar</button>
              </td>
            </tr>
          `).join('')}
        </tbody>
      </table>
    `;
  } else if (pestanaAdminActual === 'reservas') {
    const reservas = typeof obtenerTablaReservas === 'function' ? obtenerTablaReservas() : [];
    cont.innerHTML = `
      <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px;">
        <span style="font-size:13px; color:#94A3B8;">Mostrando <strong>${reservas.length}</strong> tuplas en <code>teatro.reservas_plazas</code></span>
      </div>
      <table style="width:100%; border-collapse:collapse; font-size:12px; color:#CBD5E1; text-align:left;">
        <thead>
          <tr style="background:rgba(255,255,255,0.06); border-bottom:1px solid rgba(255,255,255,0.12); color:#F2C230;">
            <th style="padding:8px 10px;">Código</th>
            <th style="padding:8px 10px;">Obra</th>
            <th style="padding:8px 10px;">Usuario / Titular</th>
            <th style="padding:8px 10px;">Butaca</th>
            <th style="padding:8px 10px;">Función</th>
            <th style="padding:8px 10px; text-align:center;">Acciones</th>
          </tr>
        </thead>
        <tbody>
          ${reservas.map(r => `
            <tr style="border-bottom:1px solid rgba(255,255,255,0.04);">
              <td style="padding:8px 10px; font-weight:700; color:#38BDF8;"><code>${r.codigo}</code></td>
              <td style="padding:8px 10px; color:#fff;">${r.obra}</td>
              <td style="padding:8px 10px;">${r.usuario_nombre || r.asistente_nombre}</td>
              <td style="padding:8px 10px; color:#F2C230; font-weight:600;">${r.butaca}</td>
              <td style="padding:8px 10px; font-size:11px;">${r.funcion}</td>
              <td style="padding:8px 10px; text-align:center;">
                <button type="button" onclick="adminEliminarTupla('reservas', '${r.codigo}')" style="background:#EF4444; color:#fff; border:none; padding:4px 8px; border-radius:4px; cursor:pointer; font-size:11px;">Eliminar</button>
              </td>
            </tr>
          `).join('')}
        </tbody>
      </table>
    `;
  } else if (pestanaAdminActual === 'funciones') {
    const funciones = typeof FUNCIONES_CALENDARIO !== 'undefined' ? FUNCIONES_CALENDARIO : [];
    cont.innerHTML = `
      <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px;">
        <span style="font-size:13px; color:#94A3B8;">Mostrando <strong>${funciones.length}</strong> tuplas en <code>teatro.funciones_teatro</code></span>
      </div>
      <table style="width:100%; border-collapse:collapse; font-size:12px; color:#CBD5E1; text-align:left;">
        <thead>
          <tr style="background:rgba(255,255,255,0.06); border-bottom:1px solid rgba(255,255,255,0.12); color:#F2C230;">
            <th style="padding:8px 10px;">ID</th>
            <th style="padding:8px 10px;">Obra</th>
            <th style="padding:8px 10px;">Fecha y Hora</th>
            <th style="padding:8px 10px;">Sala</th>
            <th style="padding:8px 10px;">Aforo Disp.</th>
            <th style="padding:8px 10px; text-align:center;">Acciones</th>
          </tr>
        </thead>
        <tbody>
          ${funciones.map(f => `
            <tr style="border-bottom:1px solid rgba(255,255,255,0.04);">
              <td style="padding:8px 10px; font-weight:700; color:#fff;">${f.id_funcion}</td>
              <td style="padding:8px 10px; color:#fff;">${f.titulo}</td>
              <td style="padding:8px 10px; color:#F2C230;">${f.fecha} · ${f.hora}</td>
              <td style="padding:8px 10px;">${f.sala}</td>
              <td style="padding:8px 10px; font-weight:700;">${f.aforo_disponible}</td>
              <td style="padding:8px 10px; text-align:center;">
                <button type="button" onclick="adminEditarTupla('funciones', ${f.id_funcion})" style="background:#005289; color:#fff; border:none; padding:4px 8px; border-radius:4px; cursor:pointer; font-size:11px;">Aforo +10</button>
              </td>
            </tr>
          `).join('')}
        </tbody>
      </table>
    `;
  } else if (pestanaAdminActual === 'resenas') {
    const resenas = typeof obtenerTablaResenas === 'function' ? obtenerTablaResenas() : [];
    cont.innerHTML = `
      <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px;">
        <span style="font-size:13px; color:#94A3B8;">Mostrando <strong>${resenas.length}</strong> comentarios/reseñas en <code>teatro.resenas</code></span>
      </div>
      <table style="width:100%; border-collapse:collapse; font-size:12px; color:#CBD5E1; text-align:left;">
        <thead>
          <tr style="background:rgba(255,255,255,0.06); border-bottom:1px solid rgba(255,255,255,0.12); color:#F2C230;">
            <th style="padding:8px 10px;">ID</th>
            <th style="padding:8px 10px;">Obra</th>
            <th style="padding:8px 10px;">Usuario</th>
            <th style="padding:8px 10px;">Calif.</th>
            <th style="padding:8px 10px;">Título y Comentario</th>
            <th style="padding:8px 10px; text-align:center;">Acciones</th>
          </tr>
        </thead>
        <tbody>
          ${resenas.map(r => `
            <tr style="border-bottom:1px solid rgba(255,255,255,0.04);">
              <td style="padding:8px 10px; font-weight:700; color:#fff;">${r.id_resena}</td>
              <td style="padding:8px 10px; color:#F2C230;">${r.obra_titulo || ('Obra #' + r.id_obra)}</td>
              <td style="padding:8px 10px;">${r.usuario_nombre || r.usuario_email || 'Usuario'}</td>
              <td style="padding:8px 10px; white-space:nowrap; color:#F2C230;">★ ${r.calificacion}/5</td>
              <td style="padding:8px 10px; max-width:360px;">
                <strong style="color:#F8FAFC; display:block;">${r.titulo || ''}</strong>
                <span style="color:#94A3B8; font-size:11.5px;">${r.comentario || ''}</span>
              </td>
              <td style="padding:8px 10px; text-align:center; white-space:nowrap;">
                <button type="button" onclick="adminEditarTupla('resenas', ${r.id_resena})" style="background:#005289; color:#fff; border:none; padding:4px 8px; border-radius:4px; cursor:pointer; font-size:11px; margin-right:4px;">Editar</button>
                <button type="button" onclick="adminEliminarTupla('resenas', ${r.id_resena})" style="background:#EF4444; color:#fff; border:none; padding:4px 8px; border-radius:4px; cursor:pointer; font-size:11px;">Eliminar</button>
              </td>
            </tr>
          `).join('')}
        </tbody>
      </table>
    `;
  } else if (pestanaAdminActual === 'asistencias') {
    const asistencias = typeof obtenerTablaAsistencias === 'function' ? obtenerTablaAsistencias() : [];
    cont.innerHTML = `
      <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px;">
        <span style="font-size:13px; color:#94A3B8;">Mostrando <strong>${asistencias.length}</strong> evidencias de asistencia en <code>teatro.asistencias</code></span>
        <button type="button" class="btn btn--gold" onclick="adminRegistrarAsistenciaRapida()" style="font-size:12px; padding:6px 12px;">+ Registrar Asistencia en Sala</button>
      </div>
      <table style="width:100%; border-collapse:collapse; font-size:12px; color:#CBD5E1; text-align:left;">
        <thead>
          <tr style="background:rgba(255,255,255,0.06); border-bottom:1px solid rgba(255,255,255,0.12); color:#F2C230;">
            <th style="padding:8px 10px;">ID</th>
            <th style="padding:8px 10px;">Usuario / Espectador</th>
            <th style="padding:8px 10px;">Email</th>
            <th style="padding:8px 10px;">Obra Asistida</th>
            <th style="padding:8px 10px;">Butaca</th>
            <th style="padding:8px 10px;">Método Evidencia</th>
            <th style="padding:8px 10px;">Fecha y Hora</th>
            <th style="padding:8px 10px; text-align:center;">Acciones</th>
          </tr>
        </thead>
        <tbody>
          ${asistencias.map(a => `
            <tr style="border-bottom:1px solid rgba(255,255,255,0.04);">
              <td style="padding:8px 10px; font-weight:700; color:#fff;">${a.id_asistencia}</td>
              <td style="padding:8px 10px; color:#fff; font-weight:600;">${a.usuario_nombre || 'Usuario #' + a.id_usuario}</td>
              <td style="padding:8px 10px; color:#38BDF8;">${a.usuario_email || '--'}</td>
              <td style="padding:8px 10px; color:#F2C230;">${a.obra_titulo || 'Obra #' + a.id_obra}</td>
              <td style="padding:8px 10px;"><code>${a.asiento || 'General'}</code></td>
              <td style="padding:8px 10px;"><span style="background:rgba(34,197,94,0.15); color:#22C55E; padding:2px 6px; border-radius:4px; font-weight:700; font-size:11px;">✓ ${a.metodo_verificacion || 'QR Sala'}</span></td>
              <td style="padding:8px 10px; font-size:11px; color:#94A3B8;">${a.fecha_texto || new Date(a.fecha_asistencia || Date.now()).toLocaleDateString('es-BO')}</td>
              <td style="padding:8px 10px; text-align:center;">
                <button type="button" onclick="adminEliminarTupla('asistencias', ${a.id_asistencia})" style="background:#EF4444; color:#fff; border:none; padding:4px 8px; border-radius:4px; cursor:pointer; font-size:11px;">Eliminar</button>
              </td>
            </tr>
          `).join('')}
        </tbody>
      </table>
    `;
  }
  construirAcordeonMovilAdmin(cont);
}

function adminCrearTupla(tabla) {
  if (tabla === 'usuarios') {
    const nombre = prompt('Ingrese Nombre Completo del nuevo usuario:');
    if (!nombre) return;
    const email = prompt('Ingrese Correo Electrónico (@ucb.edu.bo o @gmail.com):');
    if (!email) return;
    const clave = prompt('Ingrese Contraseña:', 'password123');
    const membresiaOpciones = email.endsWith('@ucb.edu.bo')
      ? 'Tipo de Membresía (Platea Estudiantil, Plan Anual, Pase Función PPV, Sin Membresía):'
      : 'Tipo de Membresía (Plan Anual, Pase Función PPV, Sin Membresía): [Platea Estudiantil exclusiva para @ucb.edu.bo]';
    let membresia = prompt(membresiaOpciones, email.endsWith('@ucb.edu.bo') ? 'Platea Estudiantil' : 'Plan Anual');
    if (membresia && membresia.trim().toLowerCase().includes('platea') && !email.endsWith('@ucb.edu.bo')) {
      alert('🚫 La Platea Estudiantil es exclusiva para cuentas de estudiantes con correo institucional @ucb.edu.bo. Se asignará Plan Anual.');
      membresia = 'Plan Anual';
    }
    const esAdm = confirm('¿Desea otorgar permisos de Administrador a este usuario?');

    const esEstudianteUcbNuevo = email.endsWith('@ucb.edu.bo');
    let nombreNuevoFormateado = nombre;
    if (esEstudianteUcbNuevo && !nombreNuevoFormateado.includes('Estudiante UCB')) {
      nombreNuevoFormateado = `${nombreNuevoFormateado.split('—')[0].trim()} — Estudiante UCB`;
    }

    const lista = obtenerTablaUsuarios();
    const nuevo = {
      id_usuario: lista.length + 1,
      nombre: nombreNuevoFormateado,
      email: email,
      password: clave || 'password123',
      passAlt: 'password123',
      rol: email.endsWith('@ucb.edu.bo') ? 'espectador_universitario' : 'espectador_regular',
      tipo_usuario: email.endsWith('@ucb.edu.bo') ? 'Espectador Universitario / Estudiante Regular UCB' : 'Usuario Espectador Regular',
      tipo_membresia: membresia || 'Platea Estudiantil',
      tiene_membresia_vigente: (membresia && !membresia.toLowerCase().includes('sin')),
      admin: esAdm,
      avatar: nombre.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase() || 'US',
      plan: membresia
    };
    guardarUsuarioEnTabla(nuevo);
    renderizarPestanaAdmin();
    mostrarNotificacion('Tupla Creada', `Usuario "${nombre}" guardado en la base de datos.`);
  }
}

function adminEditarTupla(tabla, id) {
  if (tabla === 'usuarios') {
    const usuarios = obtenerTablaUsuarios();
    const u = usuarios.find(x => x.id_usuario === id);
    if (!u) return;


    const nuevoNombre = prompt(`Editar Nombre del Usuario (ID ${id}):`, u.nombre);
    if (nuevoNombre === null) return;
    const nombreLimpio = nuevoNombre.trim();
    if (!nombreLimpio) {
      alert('El nombre no puede quedar vacío.');
      return;
    }

    u.nombre = nombreLimpio;
    u.avatar = nombreLimpio.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase() || 'US';

    localStorage.setItem('teatro_usuarios_db_v6', JSON.stringify(usuarios));
    if (usuarioActual && usuarioActual.id_usuario === u.id_usuario) {
      usuarioActual = Object.assign({}, u);
      localStorage.setItem('teatro_usuario', JSON.stringify(usuarioActual));
      aplicarEstadoSesion(false);
    }
    renderizarPestanaAdmin();
    mostrarNotificacion('Nombre Actualizado', `Usuario ID ${id}: nombre modificado a "${u.nombre}".`);
  } else if (tabla === 'obras') {
    const obras = typeof obtenerObrasDb === 'function' ? obtenerObrasDb() : OBRAS;
    const o = obras.find(x => x.id_obra === id);
    if (!o) return;
    const nuevoTitulo = prompt(`Editar Nombre/Título de la Obra (ID ${id}):`, o.titulo);
    if (nuevoTitulo === null) return;
    const tituloLimpio = nuevoTitulo.trim();
    if (!tituloLimpio) {
      alert('El título/nombre no puede quedar vacío.');
      return;
    }
    o.titulo = tituloLimpio;
    localStorage.setItem('teatro_obras_db_v3', JSON.stringify(obras));
    localStorage.setItem('teatro_obras_db_v2', JSON.stringify(obras));
    OBRAS = obras;
    renderizarPestanaAdmin();
    renderizarCatalogo();
    mostrarNotificacion('Nombre Actualizado', `Obra ID ${id}: nombre modificado a "${o.titulo}".`);
  } else if (tabla === 'funciones') {
    const f = FUNCIONES_CALENDARIO.find(x => x.id_funcion === id);
    if (f) {
      const nuevoNombre = prompt(`Editar Nombre/Título de la Función (ID ${id}):`, f.titulo);
      if (nuevoNombre === null) return;
      const nombreLimpio = nuevoNombre.trim();
      if (nombreLimpio) {
        f.titulo = nombreLimpio;
        renderizarPestanaAdmin();
        if (typeof renderizarCalendario === 'function') renderizarCalendario();
        mostrarNotificacion('Nombre Actualizado', `Función ID ${id}: nombre modificado a "${f.titulo}".`);
      }
    }
  } else if (tabla === 'resenas') {
    const resenas = typeof obtenerTablaResenas === 'function' ? obtenerTablaResenas() : [];
    const r = resenas.find(x => Number(x.id_resena) === Number(id));
    if (!r) return;

    const nuevoTitulo = prompt(`Editar Título de la Reseña (ID ${id}):`, r.titulo || '');
    if (nuevoTitulo === null) return;
    const nuevoComentario = prompt(`Editar Comentario de "${r.usuario_nombre || 'Usuario'}" en "${r.obra_titulo || ''}":`, r.comentario || '');
    if (nuevoComentario === null) return;
    const nuevaCalifStr = prompt(`Editar Calificación (1 a 5):`, String(r.calificacion || 5));
    if (nuevaCalifStr === null) return;

    const califNum = Math.min(5, Math.max(1, parseInt(nuevaCalifStr, 10) || r.calificacion || 5));
    if (nuevoTitulo.trim()) r.titulo = nuevoTitulo.trim();
    if (nuevoComentario.trim()) r.comentario = nuevoComentario.trim();
    r.calificacion = califNum;

    localStorage.setItem('teatro_resenas_db', JSON.stringify(resenas));
    renderizarPestanaAdmin();
    if (typeof renderizarCatalogo === 'function') renderizarCatalogo();
    if (typeof obraSeleccionadaResenas !== 'undefined' && obraSeleccionadaResenas && Number(obraSeleccionadaResenas.id_obra) === Number(r.id_obra)) {
      if (typeof actualizarCajaMediaModal === 'function') actualizarCajaMediaModal(r.id_obra);
      if (typeof renderizarListaResenasPublicas === 'function') renderizarListaResenasPublicas();
    }
    mostrarNotificacion('Comentario Editado', `Reseña ID ${id} actualizada correctamente en la base de datos.`);
  }
}

function adminEliminarTupla(tabla, id) {
  if (!confirm(`¿Estás seguro de eliminar este registro (${id}) de la base de datos?`)) return;

  if (tabla === 'usuarios') {
    let usuarios = obtenerTablaUsuarios();
    usuarios = usuarios.filter(x => x.id_usuario !== id);
    localStorage.setItem('teatro_usuarios_db_v6', JSON.stringify(usuarios));
    renderizarPestanaAdmin();
    mostrarNotificacion('Registro Eliminado', `Usuario ID ${id} eliminado de la base de datos.`);
  } else if (tabla === 'obras') {
    let obras = typeof obtenerObrasDb === 'function' ? obtenerObrasDb() : OBRAS;
    obras = obras.filter(x => x.id_obra !== id);
    localStorage.setItem('teatro_obras_db_v2', JSON.stringify(obras));
    OBRAS = obras;
    renderizarPestanaAdmin();
    renderizarCatalogo();
    mostrarNotificacion('Registro Eliminado', `Obra ID ${id} eliminada del sistema.`);
  } else if (tabla === 'reservas') {
    let reservas = typeof obtenerTablaReservas === 'function' ? obtenerTablaReservas() : [];
    reservas = reservas.filter(x => x.codigo !== id);
    localStorage.setItem('teatro_reservas_db', JSON.stringify(reservas));
    renderizarPestanaAdmin();
    actualizarNotificacionesRecordatorio();
    if (typeof renderizarMapaButacas === 'function') renderizarMapaButacas();
    mostrarNotificacion('Reserva Cancelada', `Boleto ${id} eliminado de reservas.`);
  } else if (tabla === 'asistencias') {
    let asistencias = typeof obtenerTablaAsistencias === 'function' ? obtenerTablaAsistencias() : [];
    asistencias = asistencias.filter(x => x.id_asistencia !== id);
    localStorage.setItem('teatro_asistencias_db', JSON.stringify(asistencias));
    renderizarPestanaAdmin();
    mostrarNotificacion('Asistencia Eliminada', `Evidencia de asistencia ID ${id} retirada de la base de datos.`);
  } else if (tabla === 'resenas') {
    let resenas = typeof obtenerTablaResenas === 'function' ? obtenerTablaResenas() : [];
    resenas = resenas.filter(x => Number(x.id_resena) !== Number(id));
    localStorage.setItem('teatro_resenas_db', JSON.stringify(resenas));
    renderizarPestanaAdmin();
    if (typeof renderizarCatalogo === 'function') renderizarCatalogo();
    mostrarNotificacion('Comentario Eliminado', `Reseña ID ${id} eliminada de la base de datos.`);
  }
}

function adminRegistrarAsistenciaRapida() {
  const usuarios = typeof obtenerTablaUsuarios === 'function' ? obtenerTablaUsuarios() : [];
  const obras = typeof obtenerObrasDb === 'function' ? obtenerObrasDb() : OBRAS;

  const userEmail = prompt('Ingresa el correo electrónico del usuario espectador:', usuarioActual ? usuarioActual.email : 'rodrigo.silva@ucb.edu.bo');
  if (!userEmail) return;

  const usr = usuarios.find(u => u.email.toLowerCase() === userEmail.trim().toLowerCase());
  const idUsuario = usr ? usr.id_usuario : 2;
  const nombreUsuario = usr ? usr.nombre : 'Espectador UCB';

  const obraPrompt = prompt('Ingresa el ID de la obra asistida (1 a ' + obras.length + '):', '1');
  if (!obraPrompt) return;
  const idObra = parseInt(obraPrompt, 10);
  const obra = obras.find(o => o.id_obra === idObra) || obras[0];

  const asiento = prompt('Butaca o Asiento en Sala:', 'Fila A - Asiento 7') || 'General';
  const metodo = prompt('Método de Verificación (escaneo_qr_sala, registro_boleteria, acreditacion_prensa, asistencia_confirmada):', 'escaneo_qr_sala') || 'escaneo_qr_sala';

  registrarAsistenciaUsuario(idUsuario, nombreUsuario, userEmail.trim(), obra.id_obra, obra.titulo, asiento, metodo);
  renderizarPestanaAdmin();
  mostrarNotificacion('Asistencia Registrada', `Asistencia de ${nombreUsuario} a "${obra.titulo}" registrada con éxito.`);
}

function reiniciarDatosAdmin() {
  if (confirm('¿Restablecer todas las tablas a sus valores semilla iniciales de Primer Acto?')) {
    localStorage.removeItem('teatro_usuarios_db_v6');
    localStorage.removeItem('teatro_usuarios_db_v5');
    localStorage.removeItem('teatro_usuarios_db_v4');
    localStorage.removeItem('teatro_usuarios_db_v3');
    localStorage.removeItem('teatro_obras_db_v2');
    localStorage.removeItem('teatro_reservas_db');
    location.reload();
  }
}

function toggleUserDropdown() {
  const dropdown = document.getElementById('user-dropdown');
  if (dropdown) dropdown.classList.toggle('open');

  const notifDd = document.getElementById('dropdown-notificaciones');
  if (notifDd) notifDd.style.display = 'none';
}

function toggleDropdownNotificaciones(e) {
  if (e) e.stopPropagation();
  const dropdown = document.getElementById('dropdown-notificaciones');
  if (!dropdown) return;


  const userDd = document.getElementById('user-dropdown');
  if (userDd) userDd.classList.remove('open');

  const visible = dropdown.style.display === 'block';
  if (visible) {
    dropdown.style.display = 'none';
  } else {
    actualizarNotificacionesRecordatorio();
    dropdown.style.display = 'block';
  }
}

function cerrarDropdownNotificaciones() {
  const dropdown = document.getElementById('dropdown-notificaciones');
  if (dropdown) dropdown.style.display = 'none';
}

const NOTIFICACIONES_SEMILLA = [];

function obtenerNotificacionesDB() {
  try {
    const raw = localStorage.getItem('teatro_notificaciones_db');
    if (raw !== null) return JSON.parse(raw);
  } catch (e) { }
  localStorage.setItem('teatro_notificaciones_db', JSON.stringify([]));
  return [];
}

function guardarNotificacionesDB(lista) {
  localStorage.setItem('teatro_notificaciones_db', JSON.stringify(lista));
}

function obtenerNotificacionesVistas() {
  try {
    const raw = localStorage.getItem('teatro_notifs_vistas');
    if (raw) return JSON.parse(raw);
  } catch (e) { }
  return [];
}

function marcarNotificacionVista(id) {
  if (!id) return;
  const vistas = obtenerNotificacionesVistas();
  const idStr = String(id);
  if (!vistas.includes(idStr)) {
    vistas.push(idStr);
    try {
      localStorage.setItem('teatro_notifs_vistas', JSON.stringify(vistas));
    } catch (e) { }
  }
  actualizarNotificacionesRecordatorio();
}

function marcarTodasNotificacionesVistas() {
  const vistas = obtenerNotificacionesVistas();
  const todasReservas = typeof obtenerTablaReservas === 'function' ? obtenerTablaReservas() : [];
  const todasNotifs = typeof obtenerNotificacionesDB === 'function' ? obtenerNotificacionesDB() : [];

  todasReservas.forEach(r => {
    if (r.codigo && !vistas.includes(String(r.codigo))) vistas.push(String(r.codigo));
    if (r.id_reserva && !vistas.includes(String(r.id_reserva))) vistas.push(String(r.id_reserva));
  });
  todasNotifs.forEach(n => {
    if (n.id_notificacion && !vistas.includes(String(n.id_notificacion))) vistas.push(String(n.id_notificacion));
    if (n.codigo && !vistas.includes(String(n.codigo))) vistas.push(String(n.codigo));
  });

  try {
    localStorage.setItem('teatro_notifs_vistas', JSON.stringify(vistas));
  } catch (e) { }
  actualizarNotificacionesRecordatorio();
}

function actualizarNotificacionesRecordatorio() {
  const badgeContador = document.getElementById('notif-badge-contador');
  const badgeHeader = document.getElementById('notif-badge-header');
  const listaContenedor = document.getElementById('notif-lista-contenedor');
  if (!listaContenedor) return;

  const vistas = new Set(obtenerNotificacionesVistas());
  const todasReservas = typeof obtenerTablaReservas === 'function' ? obtenerTablaReservas() : [];
  const todasNotifs = typeof obtenerNotificacionesDB === 'function' ? obtenerNotificacionesDB() : [];

  let misNotificaciones = [];
  let misReservas = [];

  if (usuarioActual) {
    misNotificaciones = todasNotifs.filter(n => {
      const pertenece = n.id_usuario === usuarioActual.id_usuario ||
        (usuarioActual.email && n.email_destinatario && n.email_destinatario.toLowerCase() === usuarioActual.email.toLowerCase());
      const yaVista = vistas.has(String(n.id_notificacion)) || (n.codigo && vistas.has(String(n.codigo)));
      return pertenece && !yaVista;
    });

    misReservas = todasReservas.filter(r => {
      const pertenece = r.id_usuario === usuarioActual.id_usuario ||
        (usuarioActual.email && r.usuario_email && r.usuario_email.toLowerCase() === usuarioActual.email.toLowerCase()) ||
        (usuarioActual.email && r.asistente_email && r.asistente_email.toLowerCase() === usuarioActual.email.toLowerCase());
      const clave = String(r.codigo || r.id_reserva);
      const yaVista = vistas.has(clave) || (r.codigo && vistas.has(String(r.codigo))) || (r.id_reserva && vistas.has(String(r.id_reserva)));
      return pertenece && !yaVista;
    });
  } else {
    misNotificaciones = [];
    misReservas = [];
  }

  const convocatoriasPendientes = misNotificaciones.filter(n => n.tipo === 'convocatoria_obra' && n.estado_confirmacion === 'pendiente');
  const otrasNotificaciones = misNotificaciones.filter(n => !(n.tipo === 'convocatoria_obra' && n.estado_confirmacion === 'pendiente'));
  const totalActivas = convocatoriasPendientes.length + otrasNotificaciones.length + misReservas.length;

  if (badgeContador) {
    if (totalActivas > 0) {
      badgeContador.textContent = totalActivas;
      badgeContador.classList.remove('is-empty');
    } else {
      badgeContador.classList.add('is-empty');
    }
  }

  if (badgeHeader) {
    if (totalActivas > 0) {
      badgeHeader.innerHTML = `${totalActivas === 1 ? '1 activa' : totalActivas + ' activas'} <button type="button" onclick="marcarTodasNotificacionesVistas()" style="margin-left:6px; background:none; border:none; color:var(--color-ucb-dorado); font-size:10px; cursor:pointer; text-decoration:underline; font-weight:700; padding:0;">(Descartar todas)</button>`;
    } else {
      badgeHeader.textContent = '0 activas';
    }
  }

  if (totalActivas === 0) {
    listaContenedor.innerHTML = `
      <div style="text-align:center; padding:22px 12px; color:#94A3B8;">
        <div style="font-size:32px; margin-bottom:8px;">🔔</div>
        <strong style="color:var(--color-ucb-dorado); font-size:14px; display:block; margin-bottom:4px;">
          Bandeja de Notificaciones Vacía
        </strong>
        <p style="font-size:12px; line-height:1.45; margin:0 auto 12px; max-width:270px; color:#94A3B8;">
          No tienes notificaciones pendientes. En este panel encontrarás los recordatorios teatrales de las obras que adquiriste y las invitaciones de confirmación de asistencia.
        </p>
        <button type="button" class="btn btn--gold" style="font-size:12px; padding:7px 14px; width:100%; justify-content:center;" onclick="navegarAPantalla('catalogo'); cerrarDropdownNotificaciones();">
          🎟️ Explorar Catálogo y Reservar
        </button>
      </div>
    `;
    return;
  }

  let html = '';


  convocatoriasPendientes.forEach(n => {
    html += `
      <div class="notif-card-item is-convocatoria" onclick="marcarNotificacionVista('${n.id_notificacion}')" style="border-left:3.5px solid #F59E0B; background:rgba(245,158,11,0.07); padding:13px 14px; cursor:pointer; position:relative;">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:6px;">
          <span class="notif-tag-convocatoria" style="background:rgba(245,158,11,0.2); border:1px solid #F59E0B; color:#F59E0B; font-size:10.5px; font-weight:800; padding:2px 7px; border-radius:6px; letter-spacing:0.5px; text-transform:uppercase;">
            ✉️ Invitación de Asistencia
          </span>
          <div style="display:flex; align-items:center; gap:8px;">
            <span style="font-size:11px; color:#F59E0B; font-weight:700; display:flex; align-items:center; gap:4px;">
              <span style="width:7px; height:7px; border-radius:50%; background:#F59E0B; display:inline-block; animation:pulse-badge 1.5s infinite;"></span>
              Requiere Confirmación
            </span>
            <button type="button" onclick="event.stopPropagation(); marcarNotificacionVista('${n.id_notificacion}');" title="Descartar notificación" style="background:none; border:none; color:#F59E0B; font-size:16px; cursor:pointer; padding:0 3px; line-height:1; font-weight:bold;">✕</button>
          </div>
        </div>

        <h4 class="notif-card-title" style="margin:4px 0 6px; font-size:14px; color:#F8FAFC;">${n.obra_titulo}</h4>

        <div class="notif-card-meta" style="font-size:12px; color:#CBD5E1; display:flex; flex-direction:column; gap:3px;">
          <div>📅 <strong>Función:</strong> ${n.funcion}</div>
          <div>📍 <strong>Lugar:</strong> ${n.sala}</div>
          <div>💺 <strong>Tu Butaca Convocada:</strong> <span class="butacas-highlight" style="color:var(--color-ucb-dorado); font-weight:700;">${n.butaca}</span></div>
          <div>👥 <strong>Convocado/a por:</strong> <strong>${n.anfitrion_nombre || 'Usuario Comprador'}</strong></div>
          <div>🔖 <strong>Código de Reserva:</strong> <code>${n.codigo}</code></div>
        </div>

        <div style="background:rgba(245,158,11,0.12); border:1px solid rgba(245,158,11,0.3); border-radius:8px; padding:8px 10px; margin:10px 0 8px; font-size:12px; color:#FEF3C7; line-height:1.4;">
          ⚠️ <strong>Confirmación Requerida:</strong> Ambos usuarios deben confirmar su asistencia para que el sistema marque los asientos como ocupados en rojo en la sala.
        </div>

        <div style="display:flex; gap:8px; margin-top:10px;">
          <button type="button" class="btn btn-sm btn--gold" onclick="event.stopPropagation(); confirmarAsistenciaConvocatoria('${n.id_notificacion}')" style="flex:1.2; justify-content:center; font-size:11.5px; padding:7px 10px; font-weight:800;">
            ✓ Confirmar Asistencia
          </button>
          <button type="button" class="btn btn-sm btn--outline" onclick="event.stopPropagation(); rechazarAsistenciaConvocatoria('${n.id_notificacion}')" style="flex:0.8; justify-content:center; font-size:11.5px; padding:7px 8px;">
            ✕ Rechazar
          </button>
        </div>
      </div>
    `;
  });


  otrasNotificaciones.forEach(n => {
    html += `
      <div class="notif-card-item" onclick="marcarNotificacionVista('${n.id_notificacion}')" style="border-left:3.5px solid var(--color-ucb-dorado); background:rgba(242,194,48,0.06); padding:12px 14px; cursor:pointer; position:relative;">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:6px;">
          <span style="background:rgba(242,194,48,0.2); border:1px solid var(--color-ucb-dorado); color:var(--color-ucb-dorado); font-size:10.5px; font-weight:800; padding:2px 7px; border-radius:6px; letter-spacing:0.5px; text-transform:uppercase;">
            🔔 Notificación
          </span>
          <button type="button" onclick="event.stopPropagation(); marcarNotificacionVista('${n.id_notificacion}');" title="Descartar notificación" style="background:none; border:none; color:#94A3B8; font-size:16px; cursor:pointer; padding:0 3px; line-height:1; font-weight:bold;" onmouseover="this.style.color='#EF4444'" onmouseout="this.style.color='#94A3B8'">✕</button>
        </div>
        <h4 class="notif-card-title" style="margin:4px 0 6px; font-size:14px; color:#F8FAFC;">${n.titulo || 'Aviso Teatro UCB'}</h4>
        <p style="font-size:12px; color:#CBD5E1; margin:0 0 8px; line-height:1.4;">${n.mensaje || ''}</p>
        <button type="button" class="btn-notif-action primary" onclick="event.stopPropagation(); marcarNotificacionVista('${n.id_notificacion}');" style="width:100%;">
          Entendido / Descartar
        </button>
      </div>
    `;
  });


  const codigosVistos = new Set();
  misReservas.forEach(r => {
    const key = String(r.codigo || r.id_reserva);
    if (codigosVistos.has(key)) return;
    codigosVistos.add(key);

    const esGrupoPendiente = r.estado === 'pendiente_confirmacion_grupo' || r.estado === 'pendiente';
    const butacasEsteCodigo = misReservas.filter(x => x.codigo === r.codigo).map(x => x.butaca).join(', ') || r.butaca;

    html += `
      <div class="notif-card-item is-recordatorio" onclick="marcarNotificacionVista('${key}'); verBoletoDesdeNotificacion('${r.codigo || ''}'); cerrarDropdownNotificaciones();" style="cursor:pointer; position:relative; ${esGrupoPendiente ? 'border-left:3.5px solid #F59E0B; background:rgba(245,158,11,0.04);' : ''}">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:6px;">
          <span class="notif-tag-reserva" style="${esGrupoPendiente ? 'background:rgba(245,158,11,0.15); border-color:#F59E0B; color:#F59E0B;' : ''}">
            🎟️ ${esGrupoPendiente ? 'RESERVA GRUPAL EN ESPERA' : 'RECORDATORIO TEATRAL (OBRA ADQUIRIDA)'}
          </span>
          <div style="display:flex; align-items:center; gap:8px;">
            <span style="font-size:11px; color:${esGrupoPendiente ? '#F59E0B' : '#22C55E'}; font-weight:700; display:flex; align-items:center; gap:4px;">
              <span style="width:7px; height:7px; border-radius:50%; background:${esGrupoPendiente ? '#F59E0B' : '#22C55E'}; display:inline-block;"></span>
              ${esGrupoPendiente ? 'Espera Confirmación' : 'Confirmada (Ocupada)'}
            </span>
            <button type="button" onclick="event.stopPropagation(); marcarNotificacionVista('${key}');" title="Descartar recordatorio" style="background:none; border:none; color:#94A3B8; font-size:16px; cursor:pointer; padding:0 3px; line-height:1; font-weight:bold;" onmouseover="this.style.color='#EF4444'" onmouseout="this.style.color='#94A3B8'">✕</button>
          </div>
        </div>

        <h4 class="notif-card-title">${r.obra || 'Obra Teatral UCB'}</h4>

        <div class="notif-card-meta">
          <div>📅 <strong>Función:</strong> ${r.funcion || 'Próxima Función'}</div>
          <div>📍 <strong>Lugar:</strong> ${r.sala || 'Sala Principal Teatro UCB'}</div>
          <div>💺 <strong>Plaza(s):</strong> <span class="butacas-highlight">${butacasEsteCodigo}</span></div>
          ${r.asistente_nombre ? `<div>👤 <strong>Titular / Asistente:</strong> ${r.asistente_nombre}</div>` : ''}
          ${r.codigo ? `<div>🔖 <strong>Boleto:</strong> <code>${r.codigo}</code></div>` : ''}
        </div>

        <div class="notif-card-alert" style="${esGrupoPendiente ? 'border-color:rgba(245,158,11,0.3); background:rgba(245,158,11,0.08); color:#FEF3C7;' : ''}">
          ${esGrupoPendiente
        ? '⏳ <strong>En espera de confirmación grupal:</strong> Ambos asistentes deben confirmar su asistencia para que los asientos queden marcados en rojo como ocupados en sala.'
        : '⏰ <strong>¡Llega con anticipación!</strong> Recuerda ingresar a sala 15 minutos antes de la tercera llamada. Muestra tu boleto digital al personal de sala.'
      }
        </div>

        <div style="display:flex; gap:8px; margin-top:10px;">
          <button type="button" class="btn-notif-action primary" onclick="event.stopPropagation(); marcarNotificacionVista('${key}'); verBoletoDesdeNotificacion('${r.codigo || ''}'); cerrarDropdownNotificaciones();" title="Ver boleto digital">
            <span>🎟️</span> Ver Boleto
          </button>
          <button type="button" class="btn-notif-action secondary" onclick="event.stopPropagation(); marcarNotificacionVista('${key}'); navegarAPantalla('calendario'); cerrarDropdownNotificaciones();" title="Localizar función en el calendario">
            <span>📅</span> Calendario
          </button>
        </div>
      </div>
    `;
  });

  listaContenedor.innerHTML = html;
}

function confirmarAsistenciaConvocatoria(idNotif) {
  marcarNotificacionVista(idNotif);
  const notifs = obtenerNotificacionesDB();
  const notif = notifs.find(n => String(n.id_notificacion) === String(idNotif));
  if (!notif) return;

  notif.estado_confirmacion = 'confirmada';
  notif.leido = true;
  guardarNotificacionesDB(notifs);


  const todasReservas = typeof obtenerTablaReservas === 'function' ? [...obtenerTablaReservas()] : [];
  let asientosDelGrupo = [];
  let obraTituloGrupo = notif.obra_titulo || 'Obra Teatral';
  let anfitrionId = null;

  const destId = notif.destinatario_id ? Number(notif.destinatario_id) : null;
  const destEmail = (notif.destinatario_email || '').trim().toLowerCase();
  const codTarget = notif.codigo || notif.id_reserva_codigo;
  const sesionId = usuarioActual && usuarioActual.id_usuario ? Number(usuarioActual.id_usuario) : null;
  const sesionEmail = (usuarioActual && usuarioActual.email ? usuarioActual.email : '').trim().toLowerCase();

  if (usuarioActual && ((destId && sesionId && destId !== sesionId) || (destEmail && sesionEmail && destEmail !== sesionEmail))) {
    mostrarNotificacion('Acción denegada', 'Solo puedes confirmar tu propia entrada, no la de otro asistente.');
    return;
  }

  const targetId = sesionId || destId;
  const targetEmail = sesionEmail || destEmail;

  todasReservas.forEach(r => {
    if (r.codigo === codTarget) {
      const matchAsisId = targetId && r.id_usuario_asistente && Number(r.id_usuario_asistente) === targetId;
      const matchAsisEmail = targetEmail && r.asistente_email && r.asistente_email.trim().toLowerCase() === targetEmail;
      const matchTitularId = targetId && r.id_usuario && Number(r.id_usuario) === targetId && !r.id_usuario_asistente;
      if (matchAsisId || matchAsisEmail || matchTitularId) {
        r.confirmacion_asistencia = 'confirmada';
        asientosDelGrupo.push(r.butaca || `${r.fila}-${r.columna}`);
      }
      if (!anfitrionId && r.id_usuario) anfitrionId = r.id_usuario;
    }
  });

  const todasConfirmadas = todasReservas
    .filter(r => r.codigo === codTarget)
    .every(r => r.confirmacion_asistencia === 'confirmada');
  if (todasConfirmadas) {
    todasReservas.forEach(r => {
      if (r.codigo === codTarget) r.estado = 'confirmada';
    });
  }

  try {
    localStorage.setItem('teatro_reservas_db', JSON.stringify(todasReservas));
  } catch (e) { }


  if (anfitrionId && usuarioActual && anfitrionId !== usuarioActual.id_usuario) {
    notifs.push({
      id_notificacion: 'NOTIF-' + Date.now(),
      id_usuario: anfitrionId,
      tipo: 'recordatorio_plaza',
      titulo: '🎉 ¡Grupo de Asistencia Confirmado al 100%!',
      mensaje: `${usuarioActual.nombre} ha confirmado su asistencia para la obra "${obraTituloGrupo}". Las plazas (${asientosDelGrupo.join(', ')}) ahora están marcadas en ROJO como ocupadas en sala.`,
      codigo: notif.codigo,
      obra_titulo: obraTituloGrupo,
      sala: notif.sala,
      funcion: notif.funcion,
      butaca: asientosDelGrupo.join(', '),
      estado_confirmacion: 'confirmada',
      leido: false,
      fecha_creacion: new Date().toISOString()
    });
    guardarNotificacionesDB(notifs);
  }

  actualizarNotificacionesRecordatorio();
  if (typeof renderizarMapaButacas === 'function') {
    renderizarMapaButacas();
  }

  mostrarNotificacion(
    '¡Asistencia Confirmada!',
    `Has confirmado tu asistencia para "${obraTituloGrupo}". El grupo ha confirmado por entero y las plazas (${asientosDelGrupo.join(', ')}) se han marcado en ROJO como ocupadas en sala.`
  );
}

function rechazarAsistenciaConvocatoria(idNotif) {
  marcarNotificacionVista(idNotif);
  const notifs = obtenerNotificacionesDB();
  const notif = notifs.find(n => String(n.id_notificacion) === String(idNotif));
  if (!notif) return;

  notif.estado_confirmacion = 'rechazada';
  notif.leido = true;
  guardarNotificacionesDB(notifs);

  actualizarNotificacionesRecordatorio();
  mostrarNotificacion('Convocatoria Declinada', `Has declinado la asistencia para "${notif.obra_titulo}".`);
}

function confirmarMiEntradaIndividual(codigo, butacaTarget) {
  if (!usuarioActual) {
    mostrarNotificacion('Acción denegada', 'Debes iniciar sesión para confirmar tu propia entrada.');
    return;
  }
  const sesionId = usuarioActual.id_usuario ? Number(usuarioActual.id_usuario) : null;
  const sesionEmail = (usuarioActual.email || '').trim().toLowerCase();
  const todasReservas = typeof obtenerTablaReservas === 'function' ? [...obtenerTablaReservas()] : [];
  let confirmo = false;

  todasReservas.forEach(r => {
    if (r.codigo === codigo && (!butacaTarget || r.butaca === butacaTarget)) {
      const esPropia =
        (sesionId && r.id_usuario_asistente && Number(r.id_usuario_asistente) === sesionId) ||
        (sesionEmail && r.asistente_email && r.asistente_email.trim().toLowerCase() === sesionEmail) ||
        (sesionId && r.id_usuario && Number(r.id_usuario) === sesionId && !r.id_usuario_asistente);
      if (esPropia && r.confirmacion_asistencia !== 'confirmada') {
        r.confirmacion_asistencia = 'confirmada';
        confirmo = true;
      }
    }
  });

  if (!confirmo) {
    mostrarNotificacion('Acción denegada', 'Solo puedes confirmar tu propia entrada, no la de otro asistente.');
    return;
  }

  const todasConfirmadas = todasReservas.filter(r => r.codigo === codigo).every(r => r.confirmacion_asistencia === 'confirmada');
  if (todasConfirmadas) {
    todasReservas.forEach(r => { if (r.codigo === codigo) r.estado = 'confirmada'; });
  }

  try {
    localStorage.setItem('teatro_reservas_db', JSON.stringify(todasReservas));
  } catch (e) { }

  if (typeof actualizarNotificacionesRecordatorio === 'function') actualizarNotificacionesRecordatorio();
  if (typeof renderizarMapaButacas === 'function') renderizarMapaButacas();
  const grupoActualizado = todasReservas.filter(r => r.codigo === codigo);
  if (grupoActualizado.length > 0 && typeof abrirModalTicketConfirmado === 'function') {
    abrirModalTicketConfirmado(codigo, grupoActualizado);
  }
  mostrarNotificacion('¡Entrada Confirmada!', 'Has confirmado tu asistencia de forma individual.');
}

function simularConfirmacionAsistente2(codigo) {
  const notifs = obtenerNotificacionesDB();
  const notif = notifs.find(n => (n.codigo === codigo || n.id_reserva_codigo === codigo) && n.estado_confirmacion === 'pendiente');
  if (notif) {
    confirmarAsistenciaConvocatoria(notif.id_notificacion);
  } else {
    const todasReservas = typeof obtenerTablaReservas === 'function' ? [...obtenerTablaReservas()] : [];
    const sesionId = usuarioActual && usuarioActual.id_usuario ? Number(usuarioActual.id_usuario) : null;
    const sesionEmail = (usuarioActual && usuarioActual.email ? usuarioActual.email : '').trim().toLowerCase();
    let confirmoPropia = false;
    todasReservas.forEach(r => {
      if (r.codigo === codigo) {
        const esPropia =
          (sesionId && r.id_usuario_asistente && Number(r.id_usuario_asistente) === sesionId) ||
          (sesionEmail && r.asistente_email && r.asistente_email.trim().toLowerCase() === sesionEmail);
        if (esPropia) {
          r.confirmacion_asistencia = 'confirmada';
          confirmoPropia = true;
        }
      }
    });
    if (!confirmoPropia) {
      mostrarNotificacion('Acción denegada', 'Solo el titular de esa entrada puede confirmar su propia asistencia.');
      return;
    }
    const todasConfirmadas = todasReservas.filter(r => r.codigo === codigo).every(r => r.confirmacion_asistencia === 'confirmada');
    if (todasConfirmadas) {
      todasReservas.forEach(r => { if (r.codigo === codigo) r.estado = 'confirmada'; });
    }
    try {
      localStorage.setItem('teatro_reservas_db', JSON.stringify(todasReservas));
    } catch (e) { }
    actualizarNotificacionesRecordatorio();
    if (typeof renderizarMapaButacas === 'function') {
      renderizarMapaButacas();
    }
    mostrarNotificacion(
      '¡Asistencia Confirmada!',
      'Se ha completado la confirmación del grupo. Los asientos han quedado marcados como ocupados en rojo en sala.'
    );
  }
}

function verBoletoDesdeNotificacion(codigo) {
  if (codigo) {
    marcarNotificacionVista(codigo);
  }
  const todas = typeof obtenerTablaReservas === 'function' ? obtenerTablaReservas() : [];
  const encontradas = todas.filter(r => r.codigo === codigo);
  if (encontradas.length > 0) {
    if (typeof abrirModalTicketConfirmado === 'function') {
      abrirModalTicketConfirmado(codigo, encontradas);
    } else {
      mostrarNotificacion('Boleto Confirmado', `Boleto: ${codigo} · ${encontradas[0].obra} (${encontradas[0].butaca})`);
    }
  } else {
    mostrarNotificacion('Boleto Digital', `Boleto registrado: ${codigo}. Disponible en el calendario y en tu historial.`);
    navegarAPantalla('calendario');
  }
}

function abrirModalLogin() {
  const alertBanner = document.getElementById('login-membership-alert');
  if (!planPendienteMembresia && alertBanner) alertBanner.style.display = 'none';
  const regAlertBanner = document.getElementById('register-membership-alert');
  if (!planPendienteMembresia && regAlertBanner) regAlertBanner.style.display = 'none';
  const m = document.getElementById('login-modal');
  if (m) m.classList.remove('is-hidden');
  actualizarDeteccionRolLogin();
}

function cerrarModalLogin() {
  const m = document.getElementById('login-modal');
  if (m) m.classList.add('is-hidden');
  const alertBanner = document.getElementById('login-membership-alert');
  if (alertBanner) alertBanner.style.display = 'none';
  const regAlertBanner = document.getElementById('register-membership-alert');
  if (regAlertBanner) regAlertBanner.style.display = 'none';
}

function mostrarNotificacion(titulo, mensaje) {
  const toast = document.getElementById('session-toast');
  const tTitle = document.getElementById('toast-title');
  const tMsg = document.getElementById('toast-msg');
  if (toast && tTitle && tMsg) {
    tTitle.textContent = titulo;
    tMsg.textContent = mensaje;
    toast.classList.add('show');
    setTimeout(() => { toast.classList.remove('show'); }, 4000);
  }
}

function filtrarObras() {
  return OBRAS.filter(obra => {

    const matchCat = (categoriaActiva === 'todos') || (categoriaActiva === 'transcurridas' ? obra.transcurrida === true : obra.categoria === categoriaActiva);


    const matchTxt = !terminoBusqueda ||
      obra.titulo.toLowerCase().includes(terminoBusqueda) ||
      obra.director.toLowerCase().includes(terminoBusqueda) ||
      (obra.dramaturgo && obra.dramaturgo.toLowerCase().includes(terminoBusqueda)) ||
      obra.sinopsis.toLowerCase().includes(terminoBusqueda);


    const matchFav = !soloFavoritos || favoritosUsuario.has(obra.id_obra);

    return matchCat && matchTxt && matchFav;
  });
}

let obraSeleccionadaResenas = null;
let calificacionSeleccionadaForm = 5;
let filtroEstrellasActual = 0;

/* Objeto de reseñas públicas iniciales verificadas por obra teatral */
const RESENAS_SEMILLA = [
  {
    id_resena: 1,
    id_obra: 1,
    obra_titulo: 'Antígona en los Andes',
    id_usuario: 2,
    usuario_nombre: 'Antonio Vargas — Estudiante UCB',
    usuario_email: 'antonio.vargas@ucb.edu.bo',
    usuario_rol: 'espectador_universitario',
    usuario_tipo: 'Espectador Universitario / Estudiante Regular UCB',
    usuario_avatar: 'AV',
    calificacion: 5,
    titulo: 'Puesta en escena sobrecogedora y emotiva',
    comentario: 'La adaptación a las alturas andinas le da una fuerza trágica sublime. Los actores de la UCB lograron conectar profundamente con la audiencia.',
    fecha_texto: '21 de Noviembre de 2026',
    fecha_iso: '2026-11-21T18:30:00Z'
  },
  {
    id_resena: 2,
    id_obra: 1,
    obra_titulo: 'Antígona en los Andes',
    id_usuario: 5,
    usuario_nombre: 'Sofía Romero — Estudiante UCB',
    usuario_email: 'sofia.romero@ucb.edu.bo',
    usuario_rol: 'espectador_universitario',
    usuario_tipo: 'Espectador Universitario / Estudiante Regular UCB',
    usuario_avatar: 'SR',
    calificacion: 5,
    titulo: 'Actuaciones brillantes y música en vivo impecable',
    comentario: 'La interpretación de Antígona es magistral. Orgullo del teatro universitario boliviano.',
    fecha_texto: '21 de Noviembre de 2026',
    fecha_iso: '2026-11-21T21:00:00Z'
  },
  {
    id_resena: 3,
    id_obra: 1,
    obra_titulo: 'Antígona en los Andes',
    id_usuario: 3,
    usuario_nombre: 'Rodrigo Silva — Espectador Regular',
    usuario_email: 'espectador.regular@gmail.com',
    usuario_rol: 'espectador_regular',
    usuario_tipo: 'Usuario Espectador Regular',
    usuario_avatar: 'RS',
    calificacion: 4,
    titulo: 'Excelente drama clásico con identidad boliviana',
    comentario: 'Gran escenografía e iluminación. Recomendada para todo el público paceño.',
    fecha_texto: '22 de Noviembre de 2026',
    fecha_iso: '2026-11-22T10:15:00Z'
  },
  {
    id_resena: 4,
    id_obra: 2,
    obra_titulo: 'El Médico a Palos',
    id_usuario: 6,
    usuario_nombre: 'Andy Burgoa — Estudiante UCB',
    usuario_email: 'andy.burgoa@ucb.edu.bo',
    usuario_rol: 'espectador_universitario',
    usuario_tipo: 'Espectador Universitario / Estudiante Regular UCB',
    usuario_avatar: 'AB',
    calificacion: 5,
    titulo: 'Divertidísima adaptación con picardía paceña',
    comentario: 'No paramos de reír en toda la obra. Sganarelle adaptado a San Pedro fue un acierto total.',
    fecha_texto: '20 de Noviembre de 2026',
    fecha_iso: '2026-11-20T19:40:00Z'
  },
  {
    id_resena: 5,
    id_obra: 2,
    obra_titulo: 'El Médico a Palos',
    id_usuario: 8,
    usuario_nombre: 'Espectador Regular Secundario',
    usuario_email: 'usuario.espectador@gmail.com',
    usuario_rol: 'espectador_regular',
    usuario_tipo: 'Usuario Espectador Regular',
    usuario_avatar: 'ES',
    calificacion: 4,
    titulo: 'Muy buena comedia para disfrutar en familia',
    comentario: 'El ritmo cómico nunca decae y las actuaciones son muy enérgicas.',
    fecha_texto: '21 de Noviembre de 2026',
    fecha_iso: '2026-11-21T16:20:00Z'
  },
  {
    id_resena: 6,
    id_obra: 4,
    obra_titulo: 'La Casa de Bernarda Alba',
    id_usuario: 1,
    usuario_nombre: 'Director Escénico Teatro UCB',
    usuario_email: 'direc.teatro1@gmail.com',
    usuario_rol: 'director',
    usuario_tipo: 'Director',
    usuario_avatar: 'DIR',
    calificacion: 5,
    titulo: 'Fuerza dramática lorquiana de primer nivel',
    comentario: 'La tensión psicológica entre las hermanas y Bernarda se mantiene de inicio a fin. Montaje de referencia.',
    fecha_texto: '22 de Noviembre de 2026',
    fecha_iso: '2026-11-22T14:00:00Z'
  },
  {
    id_resena: 7,
    id_obra: 6,
    obra_titulo: 'Hamlet: Príncipe de Dinamarca',
    id_usuario: 2,
    usuario_nombre: 'Antonio Vargas — Estudiante UCB',
    usuario_email: 'antonio.vargas@ucb.edu.bo',
    usuario_rol: 'espectador_universitario',
    usuario_tipo: 'Espectador Universitario / Estudiante Regular UCB',
    usuario_avatar: 'AV',
    calificacion: 5,
    titulo: 'Un clásico universal con elenco universitario',
    comentario: 'La interpretación de Hamlet fue desgarradora y profunda. Excelente temporada.',
    fecha_texto: '28 de Octubre de 2026',
    fecha_iso: '2026-10-28T20:00:00Z'
  },
  {
    id_resena: 8,
    id_obra: 6,
    obra_titulo: 'Hamlet: Príncipe de Dinamarca',
    id_usuario: 5,
    usuario_nombre: 'Sofía Romero — Estudiante UCB',
    usuario_email: 'sofia.romero@ucb.edu.bo',
    usuario_rol: 'espectador_universitario',
    usuario_tipo: 'Espectador Universitario / Estudiante Regular UCB',
    usuario_avatar: 'SR',
    calificacion: 4,
    titulo: 'Gran ritmo y dirección de arte',
    comentario: 'El vestuario y la puesta lumínica crean una atmósfera inolvidable.',
    fecha_texto: '29 de Octubre de 2026',
    fecha_iso: '2026-10-29T19:30:00Z'
  },
  {
    id_resena: 9,
    id_obra: 3,
    obra_titulo: 'Voces del Altiplano',
    id_usuario: 2,
    usuario_nombre: 'Antonio Vargas — Estudiante UCB',
    usuario_email: 'antonio.vargas@ucb.edu.bo',
    usuario_rol: 'espectador_universitario',
    usuario_tipo: 'Espectador Universitario / Estudiante Regular UCB',
    usuario_avatar: 'AV',
    calificacion: 5,
    titulo: 'Fusión poética y coral de enorme belleza',
    comentario: 'La conjunción de instrumentos autóctonos y arreglos vocales contemporáneos crea una experiencia mística inigualable. Gran orgullo teatral.',
    fecha_texto: '23 de Noviembre de 2026',
    fecha_iso: '2026-11-23T19:30:00Z'
  },
  {
    id_resena: 10,
    id_obra: 3,
    obra_titulo: 'Voces del Altiplano',
    id_usuario: 11,
    usuario_nombre: 'Dylan Ortuno — Estudiante UCB',
    usuario_email: 'dylan.ortuno@ucb.edu.bo',
    usuario_rol: 'espectador_universitario',
    usuario_tipo: 'Espectador Universitario / Estudiante Regular UCB',
    usuario_avatar: 'DO',
    calificacion: 5,
    titulo: 'Profunda identidad andina y emotividad',
    comentario: 'La declamación poética y la escenografía sobria pero potente hacen que cada minuto valga la pena.',
    fecha_texto: '24 de Noviembre de 2026',
    fecha_iso: '2026-11-24T20:15:00Z'
  },
  {
    id_resena: 11,
    id_obra: 5,
    obra_titulo: 'Sueño de una Noche de Verano',
    id_usuario: 5,
    usuario_nombre: 'Sofía Romero — Estudiante UCB',
    usuario_email: 'sofia.romero@ucb.edu.bo',
    usuario_rol: 'espectador_universitario',
    usuario_tipo: 'Espectador Universitario / Estudiante Regular UCB',
    usuario_avatar: 'SR',
    calificacion: 5,
    titulo: 'Comedia brillante, ágil y mágica',
    comentario: 'Puck y los enredos de los amantes son fantásticos. El vestuario y la dirección escénica están a un nivel profesional indiscutible.',
    fecha_texto: '23 de Noviembre de 2026',
    fecha_iso: '2026-11-23T20:45:00Z'
  },
  {
    id_resena: 12,
    id_obra: 5,
    obra_titulo: 'Sueño de una Noche de Verano',
    id_usuario: 6,
    usuario_nombre: 'Andy Burgoa — Estudiante UCB',
    usuario_email: 'andy.burgoa@ucb.edu.bo',
    usuario_rol: 'espectador_universitario',
    usuario_tipo: 'Espectador Universitario / Estudiante Regular UCB',
    usuario_avatar: 'AB',
    calificacion: 4,
    titulo: 'Risas aseguradas y un elenco talentoso',
    comentario: 'Una adaptación muy entretenida y dinámica de Shakespeare. Los momentos cómico-absurdos funcionaron de maravilla.',
    fecha_texto: '24 de Noviembre de 2026',
    fecha_iso: '2026-11-24T18:00:00Z'
  },
  {
    id_resena: 13,
    id_obra: 7,
    obra_titulo: 'Los Miserables en Concierto',
    id_usuario: 11,
    usuario_nombre: 'Dylan Ortuno — Estudiante UCB',
    usuario_email: 'dylan.ortuno@ucb.edu.bo',
    usuario_rol: 'espectador_universitario',
    usuario_tipo: 'Espectador Universitario / Estudiante Regular UCB',
    usuario_avatar: 'DO',
    calificacion: 5,
    titulo: 'Potencia coral sobrecogedora y virtuosismo vocal',
    comentario: 'La interpretación de Valjean y Fantine nos puso los pelos de punta. De las mejores producciones musicales que he visto en la UCB.',
    fecha_texto: '22 de Noviembre de 2026',
    fecha_iso: '2026-11-22T21:30:00Z'
  },
  {
    id_resena: 14,
    id_obra: 7,
    obra_titulo: 'Los Miserables en Concierto',
    id_usuario: 3,
    usuario_nombre: 'Rodrigo Silva — Espectador Regular',
    usuario_email: 'espectador.regular@gmail.com',
    usuario_rol: 'espectador_regular',
    usuario_tipo: 'Usuario Espectador Regular',
    usuario_avatar: 'RS',
    calificacion: 5,
    titulo: 'Un tributo musical imponente y conmovedor',
    comentario: 'La orquesta y los coros sonaron con una sincronía espectacular. Los aplausos de pie al final lo dicen todo.',
    fecha_texto: '23 de Noviembre de 2026',
    fecha_iso: '2026-11-23T22:00:00Z'
  },
  {
    id_resena: 16,
    id_obra: 8,
    obra_titulo: 'Cosas de la Vida y Otros Enredos',
    id_usuario: 8,
    usuario_nombre: 'Espectador Regular Secundario',
    usuario_email: 'usuario.espectador@gmail.com',
    usuario_rol: 'espectador_regular',
    usuario_tipo: 'Usuario Espectador Regular',
    usuario_avatar: 'ES',
    calificacion: 4,
    titulo: 'Fresco humor teatral y personajes entrañables',
    comentario: 'El tiempo pasa volando entre carcajadas y giros cómicos inesperados. Muy amena para toda la familia.',
    fecha_texto: '24 de Noviembre de 2026',
    fecha_iso: '2026-11-24T19:00:00Z'
  }
];

function obtenerTablaResenas() {
  try {
    const raw = localStorage.getItem('teatro_resenas_db');
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        let modificado = false;
        RESENAS_SEMILLA.forEach(sem => {
          if (!parsed.some(r => r.id_resena === sem.id_resena || (r.id_obra === sem.id_obra && r.titulo === sem.titulo))) {
            parsed.push(sem);
            modificado = true;
          }
        });
        if (modificado) {
          localStorage.setItem('teatro_resenas_db', JSON.stringify(parsed));
        }
        return parsed;
      }
    }
  } catch (e) { }
  localStorage.setItem('teatro_resenas_db', JSON.stringify(RESENAS_SEMILLA));
  return RESENAS_SEMILLA;
}

function obraPermiteMostrarResenas(obra) {
  if (!obra) return false;
  if (obra.transcurrida === true) return true;
  const ahora = typeof obtenerFechaSistema === 'function' ? obtenerFechaSistema() : new Date();
  const funciones = typeof FUNCIONES_CALENDARIO_INICIALES !== 'undefined'
    ? FUNCIONES_CALENDARIO_INICIALES.filter(f => Number(f.id_obra) === Number(obra.id_obra))
    : [];
  if (funciones.length > 1) return true;
  if (obra.fecha_estreno_iso) {
    return ahora.getTime() >= new Date(obra.fecha_estreno_iso).getTime();
  }
  return true;
}

function calcularMediaCalificacionObra(idObra) {
  const obraObj = typeof OBRAS !== 'undefined' ? OBRAS.find(o => Number(o.id_obra) === Number(idObra)) : null;
  if (obraObj && !obraPermiteMostrarResenas(obraObj)) {
    return {
      media: 0,
      mediaTexto: '0.0',
      total: 0,
      estrellasHtml: '<span style="color:#64748B;">☆☆☆☆☆</span>',
      distribucion: { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 }
    };
  }
  const todas = obtenerTablaResenas();
  const resenas = todas.filter(r => r.id_obra === idObra);

  if (resenas.length === 0) {
    return {
      media: 0,
      mediaTexto: '0.0',
      total: 0,
      estrellasHtml: '<span style="color:#64748B;">☆☆☆☆☆</span>',
      distribucion: { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 }
    };
  }

  const suma = resenas.reduce((acc, r) => acc + Number(r.calificacion), 0);
  const media = suma / resenas.length;
  const mediaRedondeada = Math.round(media * 10) / 10;

  const distribucion = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 };
  resenas.forEach(r => {
    const val = Math.max(1, Math.min(5, Math.round(r.calificacion)));
    distribucion[val] = (distribucion[val] || 0) + 1;
  });

  return {
    media: mediaRedondeada,
    mediaTexto: mediaRedondeada.toFixed(1),
    total: resenas.length,
    estrellasHtml: generarEstrellasHtml(mediaRedondeada),
    distribucion: distribucion
  };
}

function generarEstrellasHtml(valor) {
  let html = '';
  const enteras = Math.floor(valor);
  const decimal = valor - enteras;
  for (let i = 1; i <= 5; i++) {
    if (i <= enteras) {
      html += '<span style="color:#F59E0B;">★</span>';
    } else if (i === enteras + 1 && decimal >= 0.3) {
      html += '<span style="color:#F59E0B;">★</span>';
    } else {
      html += '<span style="color:#64748B;">☆</span>';
    }
  }
  return html;
}

const ASISTENCIAS_SEMILLA = [
  {
    id_asistencia: 1,
    id_usuario: 2,
    usuario_nombre: 'Antonio Vargas — Estudiante UCB',
    usuario_email: 'antonio.vargas@ucb.edu.bo',
    id_obra: 1,
    obra_titulo: 'Antígona en los Andes',
    id_funcion: 1,
    codigo_reserva: 'RES-UCB-2026-A101',
    asiento: 'Platea Central F-12',
    fecha_texto: '15 de Noviembre de 2026',
    metodo_verificacion: 'Registro en Sala'
  },
  {
    id_asistencia: 2,
    id_usuario: 3,
    usuario_nombre: 'Rodrigo Silva — Espectador Regular',
    usuario_email: 'espectador.regular@gmail.com',
    id_obra: 1,
    obra_titulo: 'Antígona en los Andes',
    id_funcion: 1,
    codigo_reserva: 'RES-UCB-2026-GEN1',
    asiento: 'Platea Baja C-05',
    fecha_texto: '15 de Noviembre de 2026',
    metodo_verificacion: 'Registro en Sala'
  },
  {
    id_asistencia: 3,
    id_usuario: 5,
    usuario_nombre: 'Sofía Romero — Estudiante UCB',
    usuario_email: 'sofia.romero@ucb.edu.bo',
    id_obra: 2,
    obra_titulo: 'El Médico a Palos',
    id_funcion: 3,
    codigo_reserva: 'RES-UCB-2026-SOF1',
    asiento: 'Platea Central D-10',
    fecha_texto: '18 de Noviembre de 2026',
    metodo_verificacion: 'Registro en Sala'
  },
  {
    id_asistencia: 4,
    id_usuario: 2,
    usuario_nombre: 'Antonio Vargas — Estudiante UCB',
    usuario_email: 'antonio.vargas@ucb.edu.bo',
    id_obra: 4,
    obra_titulo: 'La Casa de Bernarda Alba',
    id_funcion: 4,
    codigo_reserva: 'RES-UCB-2026-ANT4',
    asiento: 'Platea Baja B-04',
    fecha_texto: '20 de Noviembre de 2026',
    metodo_verificacion: 'Registro en Sala'
  },
  {
    id_asistencia: 5,
    id_usuario: 2,
    usuario_nombre: 'Antonio Vargas — Estudiante UCB',
    usuario_email: 'antonio.vargas@ucb.edu.bo',
    id_obra: 6,
    obra_titulo: 'Hamlet: Príncipe de Dinamarca',
    id_funcion: null,
    codigo_reserva: 'RES-UCB-2026-HAM1',
    asiento: 'Platea Central E-08',
    fecha_texto: '28 de Octubre de 2026',
    metodo_verificacion: 'Registro Boletería'
  },
  {
    id_asistencia: 6,
    id_usuario: 9,
    usuario_nombre: 'Lic. Marcelo Arduz — Crítico Teatral',
    usuario_email: 'marcelo.arduz@gmail.com',
    id_obra: 1,
    obra_titulo: 'Antígona en los Andes',
    id_funcion: 1,
    codigo_reserva: 'PRENSA-ARDUZ-01',
    asiento: 'Palco de Prensa 01',
    fecha_texto: '15 de Noviembre de 2026',
    metodo_verificacion: 'Acreditación Prensa'
  },
  {
    id_asistencia: 7,
    id_usuario: 10,
    usuario_nombre: 'Dra. Valeria Quiroga — Crítica de Artes',
    usuario_email: 'valeria.quiroga@gmail.com',
    id_obra: 1,
    obra_titulo: 'Antígona en los Andes',
    id_funcion: 1,
    codigo_reserva: 'PRENSA-QUIROGA-02',
    asiento: 'Palco de Prensa 02',
    fecha_texto: '15 de Noviembre de 2026',
    metodo_verificacion: 'Acreditación Prensa'
  }
];

function obtenerTablaAsistencias() {
  try {
    const raw = localStorage.getItem('teatro_asistencias_db');
    if (raw) return JSON.parse(raw);
  } catch (e) { }
  localStorage.setItem('teatro_asistencias_db', JSON.stringify(ASISTENCIAS_SEMILLA));
  return ASISTENCIAS_SEMILLA;
}


function usuarioEvidenciaAsistencia(idUsuario, emailUsuario, idObra) {
  if (!idObra) return { asistio: false };
  const asistencias = obtenerTablaAsistencias();
  const emNorm = (emailUsuario || '').trim().toLowerCase();

  const encontrada = asistencias.find(a => {
    const coincideObra = a.id_obra === idObra;
    const coincideId = idUsuario && a.id_usuario && a.id_usuario === idUsuario;
    const coincideEmail = emNorm && a.usuario_email && a.usuario_email.trim().toLowerCase() === emNorm;
    return coincideObra && (coincideId || coincideEmail);
  });

  if (encontrada) {
    return { asistio: true, asistencia: encontrada };
  }


  const reservas = typeof obtenerTablaReservas === 'function' ? obtenerTablaReservas() : [];
  const resConfirmada = reservas.find(r => {
    const coincideObra = r.id_obra === idObra;
    const coincideId = idUsuario && r.id_usuario && r.id_usuario === idUsuario;
    const coincideEmail = emNorm && (
      (r.usuario_email && r.usuario_email.trim().toLowerCase() === emNorm) ||
      (r.asistente_email && r.asistente_email.trim().toLowerCase() === emNorm)
    );
    const estaAsistidaOConfirmada = r.estado === 'confirmada' || r.estado === 'asistida' || r.confirmacion_asistencia === 'confirmada';
    return coincideObra && estaAsistidaOConfirmada && (coincideId || coincideEmail);
  });

  if (resConfirmada) {
    return {
      asistio: true,
      asistencia: {
        asiento: resConfirmada.butaca || resConfirmada.asiento_plaza || 'Confirmada',
        fecha_texto: resConfirmada.funcion || 'Función Presencial'
      }
    };
  }

  return { asistio: false };
}

function registrarAsistenciaUsuario(idUsuario, nombre, email, idObra, obraTitulo, butaca = 'General', metodo = 'Registro en Sala') {
  const asistencias = obtenerTablaAsistencias();
  const nueva = {
    id_asistencia: asistencias.length + 1,
    id_usuario: idUsuario || 99,
    usuario_nombre: nombre || 'Espectador',
    usuario_email: email || '',
    id_obra: idObra,
    obra_titulo: obraTitulo,
    asiento: butaca,
    fecha_texto: 'Hoy · ' + new Date().toLocaleDateString('es-BO'),
    fecha_asistencia: new Date().toISOString(),
    metodo_verificacion: metodo
  };
  asistencias.unshift(nueva);
  localStorage.setItem('teatro_asistencias_db', JSON.stringify(asistencias));
  return nueva;
}

function simularAutoVerificarAsistencia(idObra) {
  if (!usuarioActual) {
    mostrarNotificacion('Inicio de Sesión Requerido', 'Inicia sesión para registrar tu asistencia.');
    return;
  }
  const obra = OBRAS.find(o => o.id_obra === idObra) || obraSeleccionadaResenas;
  const obraTitulo = obra ? obra.titulo : 'Obra Teatral';
  const asientoAsignado = 'Fila B - Asiento ' + Math.floor(1 + Math.random() * 20);

  registrarAsistenciaUsuario(
    usuarioActual.id_usuario,
    usuarioActual.nombre,
    usuarioActual.email,
    idObra,
    obraTitulo,
    asientoAsignado,
    'escaneo_qr_sala'
  );

  mostrarNotificacion(
    '🎟️ Asistencia en Sala Validada',
    `Se ha comprobado tu presencia en sala para "${obraTitulo}" (${asientoAsignado}). El formulario de comentarios queda habilitado.`
  );

  renderizarFormularioResenaDinamico();
}

let pestanaResenasModalActual = 'audiencia';

/* Objeto de artículos y puntuaciones de crítica teatral especializada */
const ARTICULOS_CRITICA_SEMILLA = [
  {
    id_articulo: 1,
    id_obra: 1,
    obra_titulo: 'Antígona en los Andes',
    id_usuario: 9,
    critico_nombre: 'Lic. Marcelo Arduz — Crítico Teatral',
    critico_email: 'marcelo.arduz@gmail.com',
    critico_avatar: 'MA',
    medio_prensa: 'Revista Escena Cultural UCB',
    titulo_articulo: 'Catarsis andina y rigor dramático insuperable',
    articulo_detalle: 'Una transposición magistral del mito griego a la cosmovisión andina. El coro quechua y la iluminación cenital logran una catarsis de alta factura escénica digna de festivales internacionales. La interpretación protagónica conmueve y estremece hasta el último acto.',
    veredicto_asertivo: 'Aclamación Universal · Puesta en escena imprescindible del teatro boliviano contemporáneo.',
    puntuacion_100: 94,
    fecha_texto: '21 de Noviembre de 2026',
    fecha_iso: '2026-11-21T18:30:00Z'
  },
  {
    id_articulo: 2,
    id_obra: 1,
    obra_titulo: 'Antígona en los Andes',
    id_usuario: 10,
    critico_nombre: 'Dra. Valeria Quiroga — Crítica de Artes',
    critico_email: 'valeria.quiroga@gmail.com',
    critico_avatar: 'VQ',
    medio_prensa: 'Diario Cultural La Paz',
    titulo_articulo: 'Teatro político de vanguardia con profunda identidad boliviana',
    articulo_detalle: 'La dirección artística asume riesgos formales admirables. La cohesión del elenco y el diseño sonoro en vivo transforman el texto clásico en un manifiesto vibrante de resistencia y memoria histórica.',
    veredicto_asertivo: 'Favorable · Excelente trabajo de dirección y escenografía de primer nivel.',
    puntuacion_100: 90,
    fecha_texto: '22 de Noviembre de 2026',
    fecha_iso: '2026-11-22T11:00:00Z'
  },
  {
    id_articulo: 3,
    id_obra: 2,
    obra_titulo: 'El Médico a Palos',
    id_usuario: 9,
    critico_nombre: 'Lic. Marcelo Arduz — Crítico Teatral',
    critico_email: 'marcelo.arduz@gmail.com',
    critico_avatar: 'MA',
    medio_prensa: 'Revista Escena Cultural UCB',
    titulo_articulo: 'Comedia clásica con impecable tempo y despliegue físico',
    articulo_detalle: 'Sganarelle cobra vida con una comicidad física precisa y sin excesos grotescos. La adaptación mantiene la frescura de Molière y conecta de inmediato con la risa y complicidad del público universitario.',
    veredicto_asertivo: 'Favorable · Sólida ejecución actoral y vestuario de época impecable.',
    puntuacion_100: 88,
    fecha_texto: '22 de Noviembre de 2026',
    fecha_iso: '2026-11-22T17:15:00Z'
  },
  {
    id_articulo: 4,
    id_obra: 4,
    obra_titulo: 'La Casa de Bernarda Alba',
    id_usuario: 10,
    critico_nombre: 'Dra. Valeria Quiroga — Crítica de Artes',
    critico_email: 'valeria.quiroga@gmail.com',
    critico_avatar: 'VQ',
    medio_prensa: 'Prensa Cultural Andina',
    titulo_articulo: 'Tensión claustrofóbica y maestría actoral colectiva',
    articulo_detalle: 'Lorca en su máxima potencia dramática. El luto absoluto del escenario y el juego de sombras realzan un clímax trágico devastador. La dirección explora las sutilezas del encierro con una sobriedad ejemplar.',
    veredicto_asertivo: 'Obra Maestra · Interpretación colectiva magistral; referencia obligada en la cartelera nacional.',
    puntuacion_100: 96,
    fecha_texto: '22 de Noviembre de 2026',
    fecha_iso: '2026-11-22T19:30:00Z'
  },
  {
    id_articulo: 5,
    id_obra: 6,
    obra_titulo: 'Hamlet: Príncipe de Dinamarca',
    id_usuario: 9,
    critico_nombre: 'Lic. Marcelo Arduz — Crítico Teatral',
    critico_email: 'marcelo.arduz@gmail.com',
    critico_avatar: 'MA',
    medio_prensa: 'Gaceta Teatral Boliviana',
    titulo_articulo: 'Existencialismo puro y monólogos de sobrecogedora belleza',
    articulo_detalle: 'El dilema shakespeariano abordado con valentía y una cadencia moderna sin perder solemnidad poética. Los soliloquios logran una intimidad desconcertante con el espectador.',
    veredicto_asertivo: 'Aclamación Universal · Hamlet memorable con un magnetismo interpretativo formidable.',
    puntuacion_100: 91,
    fecha_texto: '20 de Noviembre de 2026',
    fecha_iso: '2026-11-20T21:00:00Z'
  },
  {
    id_articulo: 6,
    id_obra: 3,
    obra_titulo: 'Voces del Altiplano',
    id_usuario: 10,
    critico_nombre: 'Dra. Valeria Quiroga — Crítica de Artes',
    critico_email: 'valeria.quiroga@gmail.com',
    critico_avatar: 'VQ',
    medio_prensa: 'Prensa Cultural Andina',
    titulo_articulo: 'Composición musical telúrica de sublime fuerza expresiva',
    articulo_detalle: 'La imbricación de instrumentos autóctonos con la polifonía coral crea pasajes de sobrecogedora belleza mística. Un trabajo interdisciplinario ejemplar de la UCB.',
    veredicto_asertivo: 'Aclamación Universal · Rigor técnico, plasticidad visual y emotividad andina insuperable.',
    puntuacion_100: 94,
    fecha_texto: '23 de Noviembre de 2026',
    fecha_iso: '2026-11-23T20:00:00Z'
  },
  {
    id_articulo: 7,
    id_obra: 5,
    obra_titulo: 'Sueño de una Noche de Verano',
    id_usuario: 9,
    critico_nombre: 'Lic. Marcelo Arduz — Crítico Teatral',
    critico_email: 'marcelo.arduz@gmail.com',
    critico_avatar: 'MA',
    medio_prensa: 'Revista Escena Cultural UCB',
    titulo_articulo: 'Magia shakespeariana con dinamismo juvenil deslumbrante',
    articulo_detalle: 'Una dirección fresca que aprovecha los ritmos de la comedia física sin sacrificar el lirismo del verso. Puck guía la velada con una picardía cautivadora.',
    veredicto_asertivo: 'Muy Favorable · Comedia deliciosa, escenografía funcional y ritmo teatral impecable.',
    puntuacion_100: 89,
    fecha_texto: '24 de Noviembre de 2026',
    fecha_iso: '2026-11-24T21:30:00Z'
  },
  {
    id_articulo: 8,
    id_obra: 7,
    obra_titulo: 'Los Miserables en Concierto',
    id_usuario: 10,
    critico_nombre: 'Dra. Valeria Quiroga — Crítica de Artes',
    critico_email: 'valeria.quiroga@gmail.com',
    critico_avatar: 'VQ',
    medio_prensa: 'Prensa Cultural Andina',
    titulo_articulo: 'Producción colosal y excelencia coral sin precedentes',
    articulo_detalle: 'El despliegue orquestal y la precisión armónica de los solistas universitarios alcanzan momentos de catarsis colectiva inolvidables. Un hito teatral en Bolivia.',
    veredicto_asertivo: 'Obra Maestra · Interpretación vocal excepcional; nivel de producción de categoría internacional.',
    puntuacion_100: 97,
    fecha_texto: '23 de Noviembre de 2026',
    fecha_iso: '2026-11-23T22:15:00Z'
  },
  {
    id_articulo: 9,
    id_obra: 8,
    obra_titulo: 'Cosas de la Vida y Otros Enredos',
    id_usuario: 9,
    critico_nombre: 'Lic. Marcelo Arduz — Crítico Teatral',
    critico_email: 'marcelo.arduz@gmail.com',
    critico_avatar: 'MA',
    medio_prensa: 'Gaceta Teatral Boliviana',
    titulo_articulo: 'Ingenio cotidiano y sátira inteligente del costumbrismo urbano',
    articulo_detalle: 'La dramaturgia conecta con la idiosincrasia local sin caer en clichés vacíos. Los giros en los monólogos sostienen la empatía y la complicidad de la sala.',
    veredicto_asertivo: 'Favorable · Comedia cálida, sincera y con gran solvencia escénica.',
    puntuacion_100: 86,
    fecha_texto: '24 de Noviembre de 2026',
    fecha_iso: '2026-11-24T19:45:00Z'
  }
];

function obtenerTablaArticulosCritica() {
  try {
    const raw = localStorage.getItem('teatro_articulos_critica_db');
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        let modificado = false;
        ARTICULOS_CRITICA_SEMILLA.forEach(sem => {
          if (!parsed.some(a => a.id_articulo === sem.id_articulo || (a.id_obra === sem.id_obra && a.titulo_articulo === sem.titulo_articulo))) {
            parsed.push(sem);
            modificado = true;
          }
        });
        if (modificado) {
          localStorage.setItem('teatro_articulos_critica_db', JSON.stringify(parsed));
        }
        return parsed;
      }
    }
  } catch (e) { }
  localStorage.setItem('teatro_articulos_critica_db', JSON.stringify(ARTICULOS_CRITICA_SEMILLA));
  return ARTICULOS_CRITICA_SEMILLA;
}

function calcularScoreCriticaObra(idObra) {
  const obraObj = typeof OBRAS !== 'undefined' ? OBRAS.find(o => Number(o.id_obra) === Number(idObra)) : null;
  if (obraObj && !obraPermiteMostrarResenas(obraObj)) {
    return {
      total: 0,
      promedio: 0,
      mediaTexto: 'Sin calif.',
      categoria: 'Sin evaluación',
      color: '#94A3B8',
      bgColor: 'rgba(148, 163, 184, 0.15)',
      articulos: []
    };
  }
  const todas = obtenerTablaArticulosCritica();
  const articulos = todas.filter(a => a.id_obra === idObra);

  if (articulos.length === 0) {
    return {
      total: 0,
      promedio: 0,
      mediaTexto: 'Sin calif.',
      categoria: 'Sin evaluación',
      color: '#94A3B8',
      bgColor: 'rgba(148, 163, 184, 0.15)',
      articulos: []
    };
  }

  const suma = articulos.reduce((acc, a) => acc + Number(a.puntuacion_100), 0);
  const prom = suma / articulos.length;
  const promRedondeado = Math.round(prom * 10) / 10;
  const textoRedondeado = Number.isInteger(promRedondeado) ? String(promRedondeado) : promRedondeado.toFixed(1);

  let categoria = 'Aclamación Universal';
  let color = '#22C55E';
  let bgColor = 'rgba(34, 197, 94, 0.18)';

  if (promRedondeado >= 90) {
    categoria = 'Aclamación Universal';
    color = '#22C55E';
    bgColor = 'rgba(34, 197, 94, 0.18)';
  } else if (promRedondeado >= 75) {
    categoria = 'Crítica Muy Favorable';
    color = '#38BDF8';
    bgColor = 'rgba(56, 189, 248, 0.18)';
  } else if (promRedondeado >= 50) {
    categoria = 'Opinión Mixta';
    color = '#F2C230';
    bgColor = 'rgba(242, 194, 48, 0.18)';
  } else {
    categoria = 'Desfavorable';
    color = '#EF4444';
    bgColor = 'rgba(239, 68, 68, 0.18)';
  }

  return {
    total: articulos.length,
    promedio: promRedondeado,
    mediaTexto: textoRedondeado,
    categoria: categoria,
    color: color,
    bgColor: bgColor,
    articulos: articulos
  };
}

function cambiarPestanaResenasModal(tab) {
  pestanaResenasModalActual = tab;
  const secAud = document.getElementById('seccion-tab-audiencia');
  const secCrit = document.getElementById('seccion-tab-criticos');
  const btnAud = document.getElementById('btn-tab-resenas-audiencia');
  const btnCrit = document.getElementById('btn-tab-resenas-criticos');

  if (tab === 'criticos') {
    if (secAud) secAud.style.display = 'none';
    if (secCrit) secCrit.style.display = 'block';
    if (btnAud) {
      btnAud.style.background = 'rgba(255,255,255,0.08)';
      btnAud.style.color = '#CBD5E1';
      btnAud.style.fontWeight = 'normal';
    }
    if (btnCrit) {
      btnCrit.style.background = '#8B5CF6';
      btnCrit.style.color = '#FFFFFF';
      btnCrit.style.fontWeight = '700';
    }
    renderizarListaArticulosCriticos();
  } else {
    if (secAud) secAud.style.display = 'block';
    if (secCrit) secCrit.style.display = 'none';
    if (btnAud) {
      btnAud.style.background = 'var(--color-ucb-dorado)';
      btnAud.style.color = '#0B1020';
      btnAud.style.fontWeight = '700';
    }
    if (btnCrit) {
      btnCrit.style.background = 'rgba(255,255,255,0.08)';
      btnCrit.style.color = '#CBD5E1';
      btnCrit.style.fontWeight = 'normal';
    }
    renderizarListaResenasPublicas();
  }
}

function actualizarCalificacionCriticoRange(val) {
  const numInput = document.getElementById('input-critica-score');
  if (numInput) numInput.value = val;
  actualizarPreviewBadgeCritico(parseInt(val, 10));
}

function actualizarCalificacionCriticoInput(val) {
  let v = parseInt(val, 10);
  if (isNaN(v)) v = 0;
  if (v < 0) v = 0;
  if (v > 100) v = 100;
  const rangeInput = document.getElementById('range-critica-score');
  if (rangeInput) rangeInput.value = v;
  actualizarPreviewBadgeCritico(v);
}

function actualizarPreviewBadgeCritico(val) {
  const el = document.getElementById('preview-critica-categoria');
  if (!el) return;
  if (val >= 90) {
    el.innerHTML = `★ ${val}/100 · <span style="color:#22C55E;">Aclamación Universal / Obra Maestra</span>`;
  } else if (val >= 75) {
    el.innerHTML = `★ ${val}/100 · <span style="color:#38BDF8;">Crítica Altamente Favorable</span>`;
  } else if (val >= 50) {
    el.innerHTML = `★ ${val}/100 · <span style="color:#F2C230;">Opinión Mixta / Promedio</span>`;
  } else {
    el.innerHTML = `★ ${val}/100 · <span style="color:#EF4444;">Desfavorable</span>`;
  }
}

function enviarNuevoArticuloCritico() {
  if (!obraSeleccionadaResenas) return;

  const estadoEstreno = typeof verificarEstadoEstrenoObra === 'function' ? verificarEstadoEstrenoObra(obraSeleccionadaResenas) : null;
  if (estadoEstreno && !estadoEstreno.habilitada) {
    mostrarNotificacion('Comentarios Bloqueados', `🚫 Solo se permite publicar artículos críticos y valoraciones a partir de 3 horas después del estreno (${estadoEstreno.textoDesbloqueo || estadoEstreno.textoEstreno}).`);
    return;
  }

  if (!usuarioActual || usuarioActual.rol !== 'critico') {
    mostrarNotificacion('Rol Crítico Requerido', '⚠️ Debes iniciar sesión con una cuenta de Crítico Teatral / Prensa Especializada para publicar artículos analíticos.');
    return;
  }

  const articulosExistentes = typeof obtenerTablaArticulosCritica === 'function' ? obtenerTablaArticulosCritica() : [];
  const emailCritNorm = (usuarioActual.email || '').trim().toLowerCase();
  const yaCriticoObra = articulosExistentes.some(a =>
    Number(a.id_obra) === Number(obraSeleccionadaResenas.id_obra) && (
      (usuarioActual.id_usuario && a.id_usuario && Number(a.id_usuario) === Number(usuarioActual.id_usuario)) ||
      (emailCritNorm && a.critico_email && a.critico_email.trim().toLowerCase() === emailCritNorm)
    )
  );
  if (yaCriticoObra) {
    mostrarNotificacion('Acción denegada', 'Ya publicaste una reseña crítica para esta obra. Solo se permite una reseña por crítico en cada obra.');
    return;
  }

  const tituloInput = document.getElementById('input-critica-titulo');
  const medioInput = document.getElementById('input-critica-medio');
  const scoreInput = document.getElementById('input-critica-score');
  const ensayoInput = document.getElementById('input-critica-ensayo');
  const veredictoInput = document.getElementById('input-critica-veredicto');

  const titulo = (tituloInput?.value || '').trim();
  const medio = (medioInput?.value || '').trim();
  const scoreVal = parseInt(scoreInput?.value || '90', 10);
  const ensayo = (ensayoInput?.value || '').trim();
  const veredicto = (veredictoInput?.value || '').trim();

  if (!titulo) {
    mostrarNotificacion('Título Requerido', 'Por favor ingresa un título para el artículo crítico.');
    tituloInput?.focus();
    return;
  }
  if (!medio) {
    mostrarNotificacion('Medio Requerido', 'Por favor indica el medio de prensa o publicación.');
    medioInput?.focus();
    return;
  }
  if (isNaN(scoreVal) || scoreVal < 0 || scoreVal > 100) {
    mostrarNotificacion('Puntuación Inválida', 'La calificación del crítico debe ubicarse entre 0 y 100 puntos.');
    scoreInput?.focus();
    return;
  }
  if (!ensayo) {
    mostrarNotificacion('Ensayo Requerido', 'Por favor redacta el análisis o artículo crítico detallado.');
    ensayoInput?.focus();
    return;
  }
  if (!veredicto) {
    mostrarNotificacion('Veredicto Requerido', 'Por favor escribe el veredicto asertivo de cierre.');
    veredictoInput?.focus();
    return;
  }

  const todasCriticas = obtenerTablaArticulosCritica();
  const nuevoArticulo = {
    id_articulo: todasCriticas.length + 1,
    id_obra: obraSeleccionadaResenas.id_obra,
    obra_titulo: obraSeleccionadaResenas.titulo,
    id_usuario: usuarioActual.id_usuario,
    critico_nombre: usuarioActual.nombre,
    critico_email: usuarioActual.email,
    critico_avatar: usuarioActual.avatar || 'MA',
    medio_prensa: medio,
    titulo_articulo: titulo,
    articulo_detalle: ensayo,
    veredicto_asertivo: veredicto,
    puntuacion_100: scoreVal,
    fecha_texto: 'Hoy · ' + new Date().toLocaleDateString('es-BO', { day: 'numeric', month: 'short', year: 'numeric' }),
    fecha_iso: new Date().toISOString()
  };

  todasCriticas.unshift(nuevoArticulo);
  localStorage.setItem('teatro_articulos_critica_db', JSON.stringify(todasCriticas));


  const scoreStats = calcularScoreCriticaObra(obraSeleccionadaResenas.id_obra);


  if (tituloInput) tituloInput.value = '';
  if (ensayoInput) ensayoInput.value = '';
  if (veredictoInput) veredictoInput.value = '';


  actualizarCajaMediaModal(obraSeleccionadaResenas.id_obra);
  cambiarPestanaResenasModal('criticos');


  if (typeof renderizarCatalogo === 'function') renderizarCatalogo();

  mostrarNotificacion(
    '¡Artículo Crítico Publicado!',
    `Se ha registrado tu evaluación de ${scoreVal}/100. El nuevo Metascore de la obra es de ${scoreStats.mediaTexto}/100 (${scoreStats.categoria}).`
  );
}

function renderizarListaArticulosCriticos() {
  const container = document.getElementById('contenedor-lista-articulos-criticos');
  if (!container || !obraSeleccionadaResenas) return;

  const todas = obtenerTablaArticulosCritica();
  const articulos = todas.filter(a => a.id_obra === obraSeleccionadaResenas.id_obra);

  if (articulos.length === 0) {
    container.innerHTML = `
      <div style="text-align:center; padding:2.5rem 1rem; color:#94A3B8; background:rgba(255,255,255,0.02); border-radius:12px; border:1px dashed rgba(192,132,252,0.3);">
        <span style="font-size:32px; display:block; margin-bottom:6px;">🖋️</span>
        <strong style="color:#C084FC; font-size:14px;">Aún no hay artículos de crítica especializada para esta obra.</strong>
        <p style="font-size:12px; margin-top:6px; max-width:480px; margin-left:auto; margin-right:auto;">
          ${obraSeleccionadaResenas.transcurrida
        ? 'Los críticos acreditados y periodistas culturales calificarán esta función con artículos analíticos y puntuación sobre 100.'
        : 'Las evaluaciones de la crítica se habilitarán tras el transcurso de la temporada oficial.'}
        </p>
      </div>
    `;
    return;
  }

  container.innerHTML = articulos.map(art => {
    let scoreColor = '#22C55E';
    let scoreBg = 'rgba(34,197,94,0.18)';
    let scoreCat = 'Aclamación Universal';
    if (art.puntuacion_100 >= 90) {
      scoreColor = '#22C55E'; scoreBg = 'rgba(34,197,94,0.18)'; scoreCat = 'Aclamación Universal';
    } else if (art.puntuacion_100 >= 75) {
      scoreColor = '#38BDF8'; scoreBg = 'rgba(56,189,248,0.18)'; scoreCat = 'Crítica Muy Favorable';
    } else if (art.puntuacion_100 >= 50) {
      scoreColor = '#F2C230'; scoreBg = 'rgba(242,194,48,0.18)'; scoreCat = 'Opinión Mixta';
    } else {
      scoreColor = '#EF4444'; scoreBg = 'rgba(239,68,68,0.18)'; scoreCat = 'Desfavorable';
    }

    return `
      <article class="articulo-critico-card animate__animated animate__fadeIn">
        <div style="display:flex; justify-content:space-between; align-items:flex-start; margin-bottom:10px; flex-wrap:wrap; gap:10px;">
          <div style="display:flex; align-items:center; gap:10px;">
            <div style="width:38px; height:38px; border-radius:50%; background:rgba(192,132,252,0.18); border:1.5px solid #C084FC; display:flex; align-items:center; justify-content:center; font-weight:800; font-size:12px; color:#C084FC;">
              ${art.critico_avatar || 'CR'}
            </div>
            <div>
              <strong style="color:#F8FAFC; font-size:13.5px; display:block;">${art.critico_nombre}</strong>
              <div style="display:flex; align-items:center; gap:6px; margin-top:2px; flex-wrap:wrap;">
                <span style="background:rgba(192,132,252,0.15); border:1px solid #C084FC; color:#C084FC; font-size:10.5px; font-weight:700; padding:1px 6px; border-radius:6px;">🖋️ Crítico Teatral</span>
                <span style="color:#94A3B8; font-size:11.5px; font-weight:600;">📰 ${art.medio_prensa || 'Prensa Especializada'}</span>
                <span style="color:#64748B; font-size:11px;">· ${art.fecha_texto || 'Noviembre 2026'}</span>
              </div>
            </div>
          </div>

          
          <div style="display:flex; flex-direction:column; align-items:flex-end;">
            <div style="display:inline-flex; align-items:baseline; gap:3px; background:${scoreBg}; border:1.5px solid ${scoreColor}; padding:4px 10px; border-radius:10px;">
              <span style="font-size:1.4rem; font-weight:900; color:${scoreColor}; line-height:1;">${art.puntuacion_100}</span>
              <span style="font-size:11px; font-weight:700; color:#CBD5E1;">/100</span>
            </div>
            <span style="font-size:10.5px; color:${scoreColor}; font-weight:700; margin-top:2px;">${scoreCat}</span>
          </div>
        </div>

        <h4 style="color:#F8FAFC; font-size:14.5px; font-weight:800; margin:0 0 8px; line-height:1.4;">
          «${art.titulo_articulo}»
        </h4>

        <div style="background:rgba(0,0,0,0.25); border-radius:8px; padding:12px 14px; margin-bottom:10px;">
          <p style="color:#CBD5E1; font-size:12.8px; line-height:1.65; margin:0; font-family:serif; letter-spacing:0.2px;">
            ${art.articulo_detalle}
          </p>
        </div>

        <div style="background:rgba(192,132,252,0.08); border-left:3px solid #C084FC; padding:8px 12px; border-radius:0 8px 8px 0; font-size:12px; color:#F8FAFC; display:flex; align-items:center; gap:6px;">
          <strong style="color:#C084FC; white-space:nowrap;">⚖️ Veredicto Asertivo:</strong>
          <span style="color:#E2E8F0;">${art.veredicto_asertivo}</span>
        </div>
      </article>
    `;
  }).join('');
}

function abrirExploradorTodasResenas() {
  const trans = OBRAS.find(o => o.transcurrida === true) || OBRAS[0];
  if (trans) {
    abrirModalResenasObra(trans.id_obra);
  }
}

function mostrarAlertaAccesoResena(titulo, motivo, icono = '🚫') {
  const m = document.getElementById('alert-resena-acceso-modal');
  const tEl = document.getElementById('alert-resena-titulo');
  const msgEl = document.getElementById('alert-resena-msg');
  const icoEl = document.getElementById('alert-resena-icon');
  if (tEl) tEl.textContent = titulo;
  if (msgEl) msgEl.textContent = motivo;
  if (icoEl) icoEl.textContent = icono;
  if (m) m.classList.remove('is-hidden');
  mostrarNotificacion(titulo, motivo);
}

function cerrarModalAlertaResena() {
  const m = document.getElementById('alert-resena-acceso-modal');
  if (m) m.classList.add('is-hidden');
}

/* Módulo de reseñas: abre la ventana de calificaciones y bloquea obras aún no estrenadas */
function abrirModalResenasObra(idObra) {
  const obra = OBRAS.find(o => o.id_obra === idObra);
  if (!obra) return;

  const estInicio = typeof verificarEstadoEstrenoObra === 'function' ? verificarEstadoEstrenoObra(obra) : null;
  if (estInicio && !estInicio.estrenada && typeof obraPermiteMostrarResenas === 'function' && !obraPermiteMostrarResenas(obra)) {
    mostrarAlertaAccesoResena('Acción denegada', `${obra.titulo} aún no se ha estrenado`, '⏱️ 🔒');
    return;
  }

  obraSeleccionadaResenas = obra;
  calificacionSeleccionadaForm = 5;
  filtroEstrellasActual = 0;

  const modal = document.getElementById('modal-resenas-obra');
  if (!modal) return;


  const titEl = document.getElementById('resenas-modal-obra-titulo');
  const metaEl = document.getElementById('resenas-modal-obra-meta');
  const badgeEl = document.getElementById('resenas-modal-estado-badge');

  if (titEl) titEl.textContent = `Reseñas: ${obra.titulo}`;
  if (metaEl) metaEl.textContent = `Dir. ${obra.director} · ${obra.categoriaNombre} (${obra.duracion_min} min)`;


  if (badgeEl) {
    badgeEl.innerHTML = '';
    badgeEl.style.display = 'none';
  }

  actualizarCajaMediaModal(obra.id_obra);


  renderizarFormularioResenaDinamico();


  if (usuarioActual && usuarioActual.rol === 'critico') {
    cambiarPestanaResenasModal('criticos');
  } else {
    cambiarPestanaResenasModal('audiencia');
  }

  modal.classList.remove('is-hidden');

  const estModal = typeof verificarEstadoEstrenoObra === 'function' ? verificarEstadoEstrenoObra(obra) : null;
  const emailModal = usuarioActual ? usuarioActual.email : '';
  const idModal = usuarioActual ? usuarioActual.id_usuario : null;
  const evModal = typeof usuarioEvidenciaAsistencia === 'function'
    ? usuarioEvidenciaAsistencia(idModal, emailModal, obra.id_obra)
    : { asistio: false };
  const vioModal = typeof progresosVideo !== 'undefined' && Number(progresosVideo[obra.id_obra] || 0) > 0;
  const esAdminModal = usuarioActual && (usuarioActual.admin === true);

  if (estModal && !estModal.habilitada) {
    const motivoModal = estModal.estrenada
      ? `Aún no han pasado 3 horas desde el estreno de "${obra.titulo}" (faltan ${estModal.detalleTiempo || 'unos minutos'}).`
      : `${obra.titulo} aún no se ha estrenado`;
    mostrarAlertaAccesoResena('Acción denegada', motivoModal, '⏱️ 🔒');
  } else if (!evModal.asistio && !vioModal && !esAdminModal) {
    mostrarAlertaAccesoResena('Acción denegada', `Debes haber visto "${obra.titulo}" o asistido a su función para poder comentar.`, '🎟️ 🚫');
  }
}

function cerrarModalResenasObra() {
  const modal = document.getElementById('modal-resenas-obra');
  if (modal) modal.classList.add('is-hidden');
}

function cerrarModalResenas() {
  cerrarModalResenasObra();
}

function actualizarCajaMediaModal(idObra) {
  const stats = calcularMediaCalificacionObra(idObra);
  const statsCritica = calcularScoreCriticaObra(idObra);


  const numEl = document.getElementById('media-grande-numero');
  const estEl = document.getElementById('media-grande-estrellas');
  const totEl = document.getElementById('media-grande-total');

  if (numEl) numEl.textContent = stats.total > 0 ? stats.mediaTexto : '0.0';
  if (estEl) estEl.innerHTML = stats.estrellasHtml;
  if (totEl) {
    totEl.innerHTML = stats.total > 0
      ? `Media del Público General`
      : `Media del Público General<br><em>Aún sin calificaciones</em>`;
  }


  const scoreCritNum = document.getElementById('score-critica-numero');
  const scoreCritBadge = document.getElementById('badge-critica-categoria');
  const scoreCritTot = document.getElementById('score-critica-total');

  if (scoreCritNum) {
    scoreCritNum.textContent = statsCritica.total > 0 ? statsCritica.mediaTexto : '--';
    scoreCritNum.style.color = statsCritica.total > 0 ? statsCritica.color : '#94A3B8';
  }
  if (scoreCritBadge) {
    scoreCritBadge.textContent = '';
    scoreCritBadge.style.display = 'none';
  }
  if (scoreCritTot) {
    scoreCritTot.innerHTML = statsCritica.total > 0
      ? `Promedio de Críticos Especializados`
      : `Promedio de Críticos Especializados<br><em>Sin artículos registrados</em>`;
  }


  const contAud = document.getElementById('contador-tab-audiencia');
  const contCrit = document.getElementById('contador-tab-criticos');
  if (contAud) contAud.textContent = `(${stats.total})`;
  if (contCrit) contCrit.textContent = `(${statsCritica.total})`;
}

const DESCRIPCIONES_ESTRELLAS = {
  1: '1/5 · Deficiente',
  2: '2/5 · Regular',
  3: '3/5 · Buena',
  4: '4/5 · Muy Buena',
  5: '5/5 · Obra Maestra'
};

function renderizarFormularioResenaDinamico() {
  const container = document.getElementById('contenedor-formulario-resena-dinamico');
  if (!container || !obraSeleccionadaResenas) return;

  const autorNombre = usuarioActual ? usuarioActual.nombre : '';
  const autorEmail = usuarioActual ? usuarioActual.email : '';
  const autorRol = usuarioActual ? usuarioActual.rol : 'espectador_regular';

  if (usuarioActual && usuarioActual.rol === 'critico') {
    const medioDefecto = usuarioActual.medio_prensa || 'Revista Escena Cultural UCB';
    container.innerHTML = `
      <div id="seccion-formulario-critico" style="background:rgba(192,132,252,0.06); border:1.5px solid rgba(192,132,252,0.35); border-radius:14px; padding:18px 20px; margin-bottom:1.5rem;">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px; flex-wrap:wrap; gap:8px;">
          <strong style="color:#F8FAFC; font-size:14.5px; display:flex; align-items:center; gap:8px;">
            <span style="font-size:18px;">🖋️</span> Redactar Artículo Crítico & Calificación Asertiva
          </strong>
          <span style="color:#C084FC; font-size:11.5px; font-weight:700; background:rgba(192,132,252,0.18); border:1px solid #C084FC; padding:3px 10px; border-radius:12px;">
            🖋️ Rol Crítico Teatral / Prensa Especializada
          </span>
        </div>

        <p style="color:#CBD5E1; font-size:12px; line-height:1.5; margin:0 0 14px;">
          Como <strong>Crítico Teatral / Prensa Especializada</strong>, tu rol te permite redactar un <strong>artículo analítico detallado</strong> sobre la puesta en escena y calificar de forma asertiva sobre una <strong>escala de 0 a 100 puntos</strong> que se promedia en el Metascore oficial.
        </p>

        
        <div style="margin-bottom:10px;">
          <label style="display:block; font-size:11.5px; color:#CBD5E1; margin-bottom:4px; font-weight:700;">
            Título del Artículo Crítico *:
          </label>
          <input type="text" id="input-critica-titulo" placeholder="Ej. Catarsis andina y rigor dramático insuperable en Antígona"
                 style="width:100%; padding:9px 12px; background:#0B1020; border:1px solid rgba(255,255,255,0.18); border-radius:8px; color:#F8FAFC; font-size:13px;">
        </div>

        
        <div style="display:grid; grid-template-columns:1fr 1fr; gap:12px; margin-bottom:12px;">
          <div>
            <label style="display:block; font-size:11.5px; color:#CBD5E1; margin-bottom:4px; font-weight:700;">
              Medio de Prensa / Publicación Especializada *:
            </label>
            <input type="text" id="input-critica-medio" value="${medioDefecto}" placeholder="Ej. Revista Escena Cultural UCB, Diario Cultural..."
                   style="width:100%; padding:9px 12px; background:#0B1020; border:1px solid rgba(255,255,255,0.18); border-radius:8px; color:#F8FAFC; font-size:13px;">
          </div>

          <div>
            <label style="display:block; font-size:11.5px; color:#CBD5E1; margin-bottom:4px; font-weight:700;">
              Calificación del Crítico (Escala 0 a 100) *:
            </label>
            <div style="display:flex; align-items:center; gap:10px;">
              <input type="range" id="range-critica-score" min="0" max="100" value="92" style="flex:1; accent-color:#C084FC; cursor:pointer;" oninput="actualizarCalificacionCriticoRange(this.value)">
              <div style="display:flex; align-items:center; gap:4px;">
                <input type="number" id="input-critica-score" min="0" max="100" value="92" style="width:60px; padding:6px 8px; background:#0B1020; border:1px solid #C084FC; border-radius:6px; color:#C084FC; font-size:14px; font-weight:800; text-align:center;" oninput="actualizarCalificacionCriticoInput(this.value)">
                <span style="color:#94A3B8; font-size:12px; font-weight:700;">/100</span>
              </div>
            </div>
            <div id="preview-critica-categoria" style="font-size:11px; margin-top:4px; font-weight:700; color:#22C55E;">
              ★ 92/100 · Aclamación Universal / Obra Maestra
            </div>
          </div>
        </div>

        
        <div style="margin-bottom:10px;">
          <label style="display:block; font-size:11.5px; color:#CBD5E1; margin-bottom:4px; font-weight:700;">
            Artículo Crítico Detallado (Análisis Dramatúrgico, Escenografía y Dirección) *:
          </label>
          <textarea id="input-critica-ensayo" rows="4" placeholder="Desarrolla el análisis formal de la obra: rigor de dirección, solvencia interpretativa del elenco, transposición temática, ritmo dramático, iluminación y escenografía..."
                    style="width:100%; padding:10px 12px; background:#0B1020; border:1px solid rgba(255,255,255,0.18); border-radius:8px; color:#F8FAFC; font-size:13px; resize:vertical; line-height:1.5;"></textarea>
        </div>

        
        <div style="margin-bottom:12px;">
          <label style="display:block; font-size:11.5px; color:#CBD5E1; margin-bottom:4px; font-weight:700;">
            Veredicto Asertivo de Cierre *:
          </label>
          <input type="text" id="input-critica-veredicto" placeholder="Ej. Aclamación Universal · Puesta en escena imprescindible del teatro boliviano contemporáneo."
                 style="width:100%; padding:9px 12px; background:#0B1020; border:1px solid rgba(255,255,255,0.18); border-radius:8px; color:#F8FAFC; font-size:13px;">
        </div>

        
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px; background:rgba(0,0,0,0.25); padding:8px 12px; border-radius:8px; flex-wrap:wrap; gap:6px;">
          <div style="font-size:12px; color:#CBD5E1;">
            Firma editorial: <strong style="color:#C084FC;">${usuarioActual.nombre}</strong> (${usuarioActual.email})
          </div>
          <span style="background:rgba(192,132,252,0.18); border:1px solid #C084FC; color:#C084FC; font-size:11px; font-weight:700; padding:2px 8px; border-radius:8px;">
            🖋️ Crítico Acreditado
          </span>
        </div>

        <button type="button" class="btn" onclick="enviarNuevoArticuloCritico()" style="width:100%; padding:12px; font-size:14px; font-weight:700; justify-content:center; display:flex; align-items:center; gap:8px; background:#8B5CF6; color:#FFFFFF; border:none; border-radius:8px; cursor:pointer;">
          <span>🖋️</span> Publicar Artículo Crítico & Actualizar Promedio sobre 100
        </button>
      </div>
    `;
    return;
  }


  let autorBadgeHtml = '';
  if (autorRol === 'espectador_universitario' || autorEmail.endsWith('@ucb.edu.bo')) {
    autorBadgeHtml = `<span style="background:rgba(34,197,94,0.15); border:1px solid #22C55E; color:#22C55E; font-size:11.5px; font-weight:700; padding:2px 8px; border-radius:10px;">🎓 Estudiante Universitario UCB</span>`;
  } else if (autorRol === 'director') {
    autorBadgeHtml = `<span style="background:rgba(242,194,48,0.15); border:1px solid var(--color-ucb-dorado); color:var(--color-ucb-dorado); font-size:11.5px; font-weight:700; padding:2px 8px; border-radius:10px;">🎭 Director Escénico Teatro UCB</span>`;
  } else {
    autorBadgeHtml = `<span style="background:rgba(0,181,216,0.15); border:1px solid #00B5D8; color:#00B5D8; font-size:11.5px; font-weight:700; padding:2px 8px; border-radius:10px;">👤 Espectador Regular</span>`;
  }

  container.innerHTML = `
    <div id="seccion-formulario-resena" style="background:rgba(255,255,255,0.03); border:1px solid rgba(255,255,255,0.1); border-radius:14px; padding:16px 18px; margin-bottom:1.5rem;">
      <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px; flex-wrap:wrap; gap:8px;">
        <strong style="color:#F8FAFC; font-size:14px; display:flex; align-items:center; gap:8px;">
          <span>✍️</span> Calificar y Colocar Reseña Pública
        </strong>
        
      </div>

      
      <div style="margin-bottom:12px;">
        <label style="display:block; font-size:12px; color:#CBD5E1; margin-bottom:4px; font-weight:700;">
          Tu Calificación (Elige de 1 a 5 estrellas) *:
        </label>
        <div style="display:flex; align-items:center; gap:12px; flex-wrap:wrap;">
          <div class="star-interactive-bar" id="estrellas-selector-form">
            <button type="button" class="star-interactive-btn is-active" data-star="1" onclick="fijarEstrellasFormulario(1)" onmouseover="hoverEstrellasFormulario(1)" onmouseout="restaurarEstrellasFormulario()" title="1 estrella">★</button>
            <button type="button" class="star-interactive-btn is-active" data-star="2" onclick="fijarEstrellasFormulario(2)" onmouseover="hoverEstrellasFormulario(2)" onmouseout="restaurarEstrellasFormulario()" title="2 estrellas">★</button>
            <button type="button" class="star-interactive-btn is-active" data-star="3" onclick="fijarEstrellasFormulario(3)" onmouseover="hoverEstrellasFormulario(3)" onmouseout="restaurarEstrellasFormulario()" title="3 estrellas">★</button>
            <button type="button" class="star-interactive-btn is-active" data-star="4" onclick="fijarEstrellasFormulario(4)" onmouseover="hoverEstrellasFormulario(4)" onmouseout="restaurarEstrellasFormulario()" title="4 estrellas">★</button>
            <button type="button" class="star-interactive-btn is-active" data-star="5" onclick="fijarEstrellasFormulario(5)" onmouseover="hoverEstrellasFormulario(5)" onmouseout="restaurarEstrellasFormulario()" title="5 estrellas">★</button>
          </div>
          <span id="texto-estrellas-seleccionadas" style="color:var(--color-ucb-dorado); font-size:12.5px; font-weight:700;">
            ${DESCRIPCIONES_ESTRELLAS[5]}
          </span>
        </div>
      </div>

      
      <div style="margin-bottom:10px;">
        <label style="display:block; font-size:11.5px; color:#CBD5E1; margin-bottom:4px; font-weight:700;">
          Título de tu Opinión *:
        </label>
        <input type="text" id="input-resena-titulo" placeholder="Ej. Impresionante despliegue escénico y actuaciones magistrales"
               style="width:100%; padding:9px 12px; background:#0B1020; border:1px solid rgba(255,255,255,0.18); border-radius:8px; color:#F8FAFC; font-size:13px;">
      </div>

      
      <div style="margin-bottom:10px;">
        <label style="display:block; font-size:11.5px; color:#CBD5E1; margin-bottom:4px; font-weight:700;">
          Tu Reseña o Comentario Público *:
        </label>
        <textarea id="input-resena-comentario" rows="3" placeholder="Describe qué te pareció la obra, las actuaciones, el montaje escénico, la iluminación o la dirección..."
                  style="width:100%; padding:9px 12px; background:#0B1020; border:1px solid rgba(255,255,255,0.18); border-radius:8px; color:#F8FAFC; font-size:13px; resize:vertical;"></textarea>
      </div>

      
      ${!usuarioActual ? `
        <div style="display:grid; grid-template-columns:1fr 1fr; gap:12px; margin-bottom:10px;">
          <div>
            <label style="display:block; font-size:11.5px; color:#CBD5E1; margin-bottom:4px; font-weight:700;">
              Tu Nombre Completo *:
            </label>
            <input type="text" id="input-resena-autor-nombre" placeholder="Ej. Antonio Vargas o Sofía Romero"
                   style="width:100%; padding:9px 12px; background:#0B1020; border:1px solid rgba(255,255,255,0.18); border-radius:8px; color:#F8FAFC; font-size:13px;">
          </div>
          <div>
            <label style="display:block; font-size:11.5px; color:#CBD5E1; margin-bottom:4px; font-weight:700;">
              Tu Correo (@ucb.edu.bo o @gmail.com) *:
            </label>
            <input type="email" id="input-resena-autor-email" placeholder="Ej. antonio.vargas@ucb.edu.bo o espectador@gmail.com"
                   style="width:100%; padding:9px 12px; background:#0B1020; border:1px solid rgba(255,255,255,0.18); border-radius:8px; color:#F8FAFC; font-size:13px;">
          </div>
        </div>
      ` : `
        <div id="resena-autor-identidad" style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px; background:rgba(0,0,0,0.25); padding:8px 12px; border-radius:8px; flex-wrap:wrap; gap:6px;">
          <div style="font-size:12px; color:#CBD5E1;">
            Publicando como: <strong style="color:#F8FAFC;">${autorNombre}</strong> (${autorEmail})
          </div>
          <div>
            ${autorBadgeHtml}
          </div>
        </div>
      `}

      <div id="resena-accion-denegada-box" style="display:none; background:rgba(239,68,68,0.14); border:1.5px solid #EF4444; border-radius:10px; padding:12px 14px; margin-bottom:12px; text-align:left;"></div>
      <button type="button" class="btn btn-auth-submit" onclick="enviarNuevaResena()" style="width:100%; padding:12px; font-size:14px; font-weight:700; justify-content:center; display:flex; align-items:center; gap:8px;">
        <span>⭐</span> Publicar Mi Reseña y Actualizar Media
      </button>
    </div>
  `;
  fijarEstrellasFormulario(calificacionSeleccionadaForm || 5);
}

function aplicarEstiloEstrellas(val, esHover) {
  const btns = document.querySelectorAll('#estrellas-selector-form .star-interactive-btn');
  btns.forEach(btn => {
    const starNum = parseInt(btn.getAttribute('data-star'));
    const encendida = starNum <= val;
    if (esHover) {
      btn.classList.toggle('is-hover', encendida);
    } else {
      btn.classList.toggle('is-active', encendida);
      btn.classList.remove('is-hover');
    }
    btn.textContent = encendida ? '★' : '☆';
    btn.style.color = encendida ? '#F2C230' : '#475569';
    btn.style.textShadow = encendida ? '0 0 10px rgba(242,194,48,0.55)' : 'none';
    btn.style.opacity = encendida ? '1' : '0.55';
    btn.style.transform = encendida ? 'scale(1.12)' : 'scale(1)';
  });
  const textoEl = document.getElementById('texto-estrellas-seleccionadas');
  if (textoEl && DESCRIPCIONES_ESTRELLAS[val]) {
    textoEl.textContent = DESCRIPCIONES_ESTRELLAS[val];
  }
}

function fijarEstrellasFormulario(val) {
  calificacionSeleccionadaForm = val;
  aplicarEstiloEstrellas(val, false);
}

function hoverEstrellasFormulario(val) {
  aplicarEstiloEstrellas(val, true);
}

function restaurarEstrellasFormulario() {
  fijarEstrellasFormulario(calificacionSeleccionadaForm);
}

/* Bloque de envío de reseña: valida 3h post-estreno, asistencia previa y límite de 1 comentario por usuario */
function enviarNuevaResena() {
  if (!obraSeleccionadaResenas) return;

  const denegadoBox = document.getElementById('resena-accion-denegada-box');
  const mostrarAccionDenegada = (motivo) => {
    if (denegadoBox) {
      denegadoBox.innerHTML = `<strong style="color:#FCA5A5; font-size:14px; display:block; margin-bottom:3px;">🚫 Acción denegada</strong><span style="color:#F8FAFC; font-size:12.5px; line-height:1.45;">${motivo}</span>`;
      denegadoBox.style.display = 'block';
    }
    mostrarNotificacion('Acción denegada', motivo);
  };
  if (denegadoBox) denegadoBox.style.display = 'none';

  const estadoEstreno = typeof verificarEstadoEstrenoObra === 'function' ? verificarEstadoEstrenoObra(obraSeleccionadaResenas) : null;
  if (estadoEstreno && !estadoEstreno.habilitada) {
    const motivo = estadoEstreno.estrenada
      ? `Aún no han transcurrido 3 horas desde el estreno de la obra (faltan ${estadoEstreno.detalleTiempo || 'unos minutos'}).`
      : `${obraSeleccionadaResenas.titulo} aún no se ha estrenado`;
    mostrarAccionDenegada(motivo);
    return;
  }

  // Verificación estricta: haber visto la obra o asistido a su función
  const testEmail = usuarioActual ? usuarioActual.email : (document.getElementById('input-resena-autor-email')?.value || '');
  const testId = usuarioActual ? usuarioActual.id_usuario : null;
  const evidenciaEnvio = usuarioEvidenciaAsistencia(testId, testEmail, obraSeleccionadaResenas.id_obra);
  const vioObraVideo = typeof progresosVideo !== 'undefined' && Number(progresosVideo[obraSeleccionadaResenas.id_obra] || 0) > 0;
  const esAdminEnvio = usuarioActual && (usuarioActual.admin === true);

  if (!evidenciaEnvio.asistio && !vioObraVideo && !esAdminEnvio) {
    mostrarAccionDenegada('Debes haber visto la obra o asistido a su función para poder comentar.');
    return;
  }

  const resenasExistentes = typeof obtenerTablaResenas === 'function' ? obtenerTablaResenas() : [];
  const emailNormEnvio = (testEmail || '').trim().toLowerCase();
  const yaComentoObra = resenasExistentes.some(r =>
    Number(r.id_obra) === Number(obraSeleccionadaResenas.id_obra) && (
      (testId && r.id_usuario && Number(r.id_usuario) === Number(testId)) ||
      (emailNormEnvio && r.usuario_email && r.usuario_email.trim().toLowerCase() === emailNormEnvio)
    )
  );
  if (yaComentoObra) {
    mostrarAccionDenegada('Ya publicaste una reseña para esta obra. Solo se permite un comentario u opinión por usuario.');
    return;
  }

  const tituloInput = document.getElementById('input-resena-titulo');
  const comInput = document.getElementById('input-resena-comentario');

  const titulo = (tituloInput?.value || '').trim();
  const comentario = (comInput?.value || '').trim();

  if (!titulo) {
    mostrarNotificacion('Título Requerido', 'Por favor ingresa un título para tu reseña.');
    tituloInput?.focus();
    return;
  }
  if (!comentario) {
    mostrarNotificacion('Comentario Requerido', 'Por favor escribe tu reseña u opinión sobre la obra.');
    comInput?.focus();
    return;
  }


  let autorNombre = '';
  let autorEmail = '';
  let autorRol = 'espectador_regular';
  let autorTipo = 'Usuario Espectador Regular';
  let autorAvatar = 'AV';

  if (usuarioActual) {
    autorNombre = usuarioActual.nombre;
    autorEmail = usuarioActual.email;
    autorRol = usuarioActual.rol;
    autorTipo = usuarioActual.tipo_usuario || 'Usuario Espectador Regular';
    autorAvatar = usuarioActual.avatar || 'US';
  } else {
    const inputNombre = document.getElementById('input-resena-autor-nombre');
    const inputEmail = document.getElementById('input-resena-autor-email');
    autorNombre = (inputNombre?.value || '').trim() || 'Espectador Teatral';
    autorEmail = (inputEmail?.value || '').trim().toLowerCase();

    if (!autorEmail) {
      autorEmail = 'espectador@gmail.com';
    }

    if (autorEmail.endsWith('@ucb.edu.bo')) {
      autorRol = 'espectador_universitario';
      autorTipo = 'Espectador Universitario UCB';
    } else {
      autorRol = 'espectador_regular';
      autorTipo = 'Usuario Espectador Regular';
    }
    const partes = autorNombre.split(' ');
    autorAvatar = partes.length >= 2 ? (partes[0][0] + partes[1][0]).toUpperCase() : autorNombre.substring(0, 2).toUpperCase() || 'ES';
  }

  const todas = obtenerTablaResenas();
  const nuevaResena = {
    id_resena: todas.length + 1,
    id_obra: obraSeleccionadaResenas.id_obra,
    obra_titulo: obraSeleccionadaResenas.titulo,
    id_usuario: usuarioActual ? usuarioActual.id_usuario : 99,
    usuario_nombre: autorNombre,
    usuario_email: autorEmail,
    usuario_rol: autorRol,
    usuario_tipo: autorTipo,
    usuario_avatar: autorAvatar,
    calificacion: calificacionSeleccionadaForm,
    titulo: titulo,
    comentario: comentario,
    fecha_texto: 'Hoy · ' + new Date().toLocaleDateString('es-BO', { day: 'numeric', month: 'short', year: 'numeric' }),
    fecha_iso: new Date().toISOString()
  };

  todas.unshift(nuevaResena);
  localStorage.setItem('teatro_resenas_db', JSON.stringify(todas));


  const statsActualizadas = calcularMediaCalificacionObra(obraSeleccionadaResenas.id_obra);


  if (tituloInput) tituloInput.value = '';
  if (comInput) comInput.value = '';
  const inNom = document.getElementById('input-resena-autor-nombre');
  const inEml = document.getElementById('input-resena-autor-email');
  if (inNom) inNom.value = '';
  if (inEml) inEml.value = '';


  actualizarCajaMediaModal(obraSeleccionadaResenas.id_obra);


  renderizarListaResenasPublicas();


  if (typeof renderizarCatalogo === 'function') {
    renderizarCatalogo();
  }

  mostrarNotificacion(
    '¡Reseña Publicada con Éxito!',
    `Has calificado con ${calificacionSeleccionadaForm} ★. La media pública de la obra ahora es de ${statsActualizadas.mediaTexto} / 5.0 ⭐`
  );
}

function filtrarResenasModal(estrellas) {
  filtroEstrellasActual = estrellas;


  ['todas', '5', '4', '3', '2'].forEach(k => {
    const btn = document.getElementById('filtro-resenas-' + k);
    if (btn) {
      if ((k === 'todas' && estrellas === 0) || (k === String(estrellas)) || (k === '2' && (estrellas === 2 || estrellas === 1))) {
        btn.style.background = 'var(--color-ucb-dorado)';
        btn.style.color = '#0B1020';
        btn.style.fontWeight = '700';
      } else {
        btn.style.background = 'rgba(255,255,255,0.08)';
        btn.style.color = '#CBD5E1';
        btn.style.fontWeight = 'normal';
      }
    }
  });

  renderizarListaResenasPublicas();
}

function renderizarListaResenasPublicas() {
  const container = document.getElementById('contenedor-lista-resenas-publicas');
  if (!container || !obraSeleccionadaResenas) return;

  if (!obraPermiteMostrarResenas(obraSeleccionadaResenas)) {
    container.innerHTML = `
      <div style="text-align:center; padding:2.5rem 1rem; color:#94A3B8; background:rgba(255,255,255,0.02); border-radius:12px; border:1px dashed rgba(255,255,255,0.12);">
        <span style="font-size:28px; display:block; margin-bottom:8px;">🎭</span>
        <strong style="color:#F8FAFC; font-size:14px;">Obra aún sin estrenar</strong>
        <p style="font-size:12.5px; margin:6px 0 0;">Esta producción aún no ha tenido su función de estreno, por lo que no cuenta con calificaciones ni reseñas todavía.</p>
      </div>`;
    return;
  }
  const todas = obtenerTablaResenas();
  let resenasObra = todas.filter(r => r.id_obra === obraSeleccionadaResenas.id_obra);

  if (filtroEstrellasActual > 0) {
    if (filtroEstrellasActual === 2) {
      resenasObra = resenasObra.filter(r => r.calificacion <= 2);
    } else {
      resenasObra = resenasObra.filter(r => r.calificacion === filtroEstrellasActual);
    }
  }

  if (resenasObra.length === 0) {
    container.innerHTML = `
      <div style="text-align:center; padding:2rem 1rem; color:#94A3B8; background:rgba(255,255,255,0.02); border-radius:10px;">
        <span style="font-size:24px; display:block; margin-bottom:4px;">💬</span>
        <strong>Aún no hay reseñas registradas con este filtro.</strong>
        <p style="font-size:12px; margin-top:4px;">${obraSeleccionadaResenas.transcurrida ? '¡Sé el primero en compartir tu opinión y calificar esta obra!' : 'Los nuevos comentarios se habilitarán a las 3 horas de haber concluido el estreno.'}</p>
      </div>
    `;
    return;
  }

  container.innerHTML = resenasObra.map(r => {
    const esEst = r.usuario_rol === 'espectador_universitario' || (r.usuario_email && r.usuario_email.endsWith('@ucb.edu.bo'));
    const esDir = r.usuario_rol === 'director';

    const roleBadgeHtml = esEst
      ? `<span style="background:rgba(34,197,94,0.15); border:1px solid #22C55E; color:#22C55E; font-size:10.5px; font-weight:700; padding:2px 6px; border-radius:6px;">🎓 Estudiante UCB</span>`
      : (esDir
        ? `<span style="background:rgba(242,194,48,0.15); border:1px solid var(--color-ucb-dorado); color:var(--color-ucb-dorado); font-size:10.5px; font-weight:700; padding:2px 6px; border-radius:6px;">🎭 Director</span>`
        : `<span style="background:rgba(0,181,216,0.15); border:1px solid #00B5D8; color:#00B5D8; font-size:10.5px; font-weight:700; padding:2px 6px; border-radius:6px;">👤 Espectador Regular</span>`
      );

    const estrellasVisuales = Array.from({ length: 5 }, (_, i) => i < r.calificacion ? '<span style="color:#F59E0B;">★</span>' : '<span style="color:#64748B;">☆</span>').join('');

    return `
      <article class="resena-publica-card animate__animated animate__fadeIn">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px; flex-wrap:wrap; gap:6px;">
          <div style="display:flex; align-items:center; gap:8px;">
            <div style="width:32px; height:32px; border-radius:50%; background:rgba(242,194,48,0.15); border:1px solid var(--color-ucb-dorado); display:flex; align-items:center; justify-content:center; font-weight:800; font-size:11px; color:var(--color-ucb-dorado);">
              ${r.usuario_avatar || 'US'}
            </div>
            <div>
              <strong style="color:#F8FAFC; font-size:13px; display:block;">${r.usuario_nombre}</strong>
              <div style="display:flex; align-items:center; gap:6px; margin-top:2px;">
                ${roleBadgeHtml}
                <span style="color:#64748B; font-size:11px;">· ${r.fecha_texto || 'Noviembre 2026'}</span>
              </div>
            </div>
          </div>
          <div style="font-size:16px; letter-spacing:1px;" title="${r.calificacion} de 5 estrellas">
            ${estrellasVisuales}
          </div>
        </div>

        <h4 style="color:var(--color-ucb-dorado); font-size:13.5px; font-weight:700; margin:0 0 4px;">
          ${r.titulo}
        </h4>
        <p style="color:#CBD5E1; font-size:12.5px; line-height:1.5; margin:0;">
          ${r.comentario}
        </p>
      </article>
    `;
  }).join('');
}

function renderizarCatalogo() {
  const container = document.getElementById('cards-container');
  const countLabel = document.getElementById('count-label');
  if (!container) return;

  const obras = filtrarObras();

  if (countLabel) {
    countLabel.textContent = `${obras.length} ${obras.length === 1 ? 'obra teatral disponible' : 'obras teatrales disponibles'}`;
  }

  if (obras.length === 0) {
    container.innerHTML = `
      <div style="grid-column:1/-1; text-align:center; padding:3rem; background:rgba(255,255,255,0.02); border-radius:12px; color:#94A3B8;">
        <span style="font-size:2.5rem; display:block; margin-bottom:0.5rem;">🎭</span>
        <h3>No se encontraron obras con los criterios seleccionados</h3>
        <p style="font-size:14px; margin-top:6px;">Prueba seleccionando otra categoría o limpiando la búsqueda.</p>
      </div>
    `;
    return;
  }

  container.innerHTML = obras.map((obra, index) => {
    const esFav = favoritosUsuario.has(obra.id_obra);
    const estObr = typeof verificarEstadoEstrenoObra === 'function' ? verificarEstadoEstrenoObra(obra) : null;
    const resenasHabilitadas = estObr ? estObr.habilitada : (obra.transcurrida === true);

    return `
      <article class="obra-card animate__animated animate__fadeInUp card-lift-hover" style="animation-delay:${index * 0.08}s;">
        <div class="card-media" onclick="abrirModalResenasObra(${obra.id_obra})" title="Ver reseñas y calificaciones de ${obra.titulo}" style="position:relative; aspect-ratio:2/3; background:#131B2E; overflow:hidden; border-radius:10px 10px 0 0; cursor:pointer;">
          <img src="${obra.poster_url}" alt="${obra.titulo}" onerror="this.src='assets/images/placeholder-poster.svg'" style="width:100%; height:100%; object-fit:cover;">
          <span style="position:absolute; top:10px; left:10px; background:rgba(11,16,32,0.85); color:#F8FAFC; font-size:11px; font-weight:700; padding:3px 8px; border-radius:4px; border:1px solid rgba(255,255,255,0.2);">
            ${obra.clasificacion}
          </span>
          <button type="button" class="btn-fav ${esFav ? 'is-active' : ''}" onclick="toggleFavorito(${obra.id_obra}, event)" title="${esFav ? 'Quitar de favoritos' : 'Añadir a favoritos'}" style="position:absolute; top:10px; right:10px; background:rgba(11,16,32,0.75); border:none; width:34px; height:34px; border-radius:50%; color:${esFav ? '#ef4444' : '#fff'}; cursor:pointer; font-size:16px;">
            ${esFav ? '♥' : '♡'}
          </button>
        </div>

        <div class="card-body" style="padding:1.2rem; display:flex; flex-direction:column; flex:1;">
          <div style="display:flex; justify-content:space-between; color:#94A3B8; font-size:12px; margin-bottom:6px; font-family:'JetBrains Mono',monospace;">
            <span>${obra.categoriaNombre}</span>
            <span>${obra.duracion_min} min · ${obra.anio_estreno}</span>
          </div>

          <h3 onclick="abrirModalResenasObra(${obra.id_obra})" title="Ver reseñas y calificaciones de ${obra.titulo}" style="font-size:1.15rem; color:#F8FAFC; margin:0 0 4px; font-weight:700; cursor:pointer;">${obra.titulo}</h3>
          <p style="color:#F2C230; font-size:12px; margin:0 0 8px;">Dir. ${obra.director}</p>

          
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px; flex-wrap:wrap; gap:6px;">
            <div style="display:flex; align-items:center; gap:6px; flex-wrap:wrap;">
              <div class="rating-media-pill" onclick="abrirModalResenasObra(${obra.id_obra})" title="Ver ${calcularMediaCalificacionObra(obra.id_obra).total} reseñas del público general (1 a 5 estrellas)">
                <div style="font-size:13px;">${calcularMediaCalificacionObra(obra.id_obra).estrellasHtml}</div>
                <strong style="color:var(--color-ucb-dorado); font-size:12px;">${calcularMediaCalificacionObra(obra.id_obra).total > 0 ? calcularMediaCalificacionObra(obra.id_obra).mediaTexto : 'Sin calif.'}</strong>
                <span style="color:#94A3B8; font-size:11px;">(${calcularMediaCalificacionObra(obra.id_obra).total})</span>
              </div>
              ${(() => {
        const sc = calcularScoreCriticaObra(obra.id_obra);
        return sc.total > 0 ? `
                  <div class="critica-media-pill" onclick="abrirModalResenasObra(${obra.id_obra})" title="Metascore de Críticos Teatrales: ${sc.mediaTexto} / 100 (${sc.categoria} · ${sc.total} artículos)">
                    <span style="font-size:12px;">🖋️</span>
                    <strong style="color:#C084FC; font-size:12px;">${sc.mediaTexto}</strong>
                    <span style="color:#A855F7; font-size:10.5px;">/100</span>
                  </div>
                ` : '';
      })()}
            </div>
            ${resenasHabilitadas
        ? ''
        : `<span class="badge-temporada-proxima" title="Estreno: ${estObr ? estObr.textoEstreno : 'Próximamente'}. Reseñas disponibles · Comentarios habilitados a las 3h post-estreno">Estreno: ${estObr && estObr.fechaEstreno ? estObr.fechaEstreno.toLocaleDateString('es-BO', { day: '2-digit', month: 'short' }) : 'Próximo'}</span>`}
          </div>

          <p onclick="abrirModalResenasObra(${obra.id_obra})" title="Ver reseñas de ${obra.titulo}" style="color:#94A3B8; font-size:13px; line-height:1.5; margin:0 0 1rem; flex:1; display:-webkit-box; -webkit-line-clamp:3; -webkit-box-orient:vertical; overflow:hidden; cursor:pointer;">
            ${obra.sinopsis}
          </p>

          <div style="display:flex; gap:6px; margin-top:auto; flex-wrap:wrap; align-items:center;">
            <button type="button" class="btn btn--gold" style="flex:1.2; min-width:125px; padding:9px 10px; font-size:12.5px; font-weight:700; display:inline-flex; align-items:center; justify-content:center; gap:4px; white-space:nowrap;" onclick="iniciarReservaPlaza(${obra.id_obra})">
              🎟️ Reservar Plaza
            </button>
            <button type="button" class="btn btn--outline" style="flex:0 0 auto; padding:9px 12px; font-size:12.5px; font-weight:600; display:inline-flex; align-items:center; justify-content:center; gap:4px;" onclick="abrirModalResenasObra(${obra.id_obra})" title="Ver reseñas del público y calificaciones de la obra">
              ⭐ Reseñas
            </button>
            <button type="button" class="btn btn--outline" style="flex:0 0 auto; padding:9px 12px; font-size:12.5px; font-weight:600; display:inline-flex; align-items:center; justify-content:center; gap:4px;" onclick="abrirVideo(${obra.id_obra})" title="Ver función grabada">
              ▶ Ver
            </button>
          </div>
        </div>
      </article>
    `;
  }).join('');
}

let obraPendienteReserva = null;

function iniciarReservaPlaza(idObra) {
  const obra = OBRAS.find(o => o.id_obra === idObra);
  if (!obra) return;


  if (!usuarioActual || usuarioActual.id_usuario <= 0 || usuarioActual.rol === 'invitado') {
    obraPendienteReserva = obra;
    abrirAlertaReservaLogin(obra);
    return;
  }


  const tieneMembresia = usuarioActual.tiene_membresia_vigente === true ||
    (usuarioActual.plan && usuarioActual.plan.trim() !== '' && !usuarioActual.plan.toLowerCase().includes('sin'));

  if (!tieneMembresia) {
    obraPendienteReserva = obra;
    abrirAlertaSinMembresia(obra);
    return;
  }


  abrirModalReservaPlaza(obra);
}

function abrirAlertaReservaLogin(obra) {
  const modal = document.getElementById('alert-reserva-login-modal');
  const titleEl = document.getElementById('alert-reserva-obra-title');
  if (titleEl) titleEl.textContent = obra.titulo;
  if (modal) modal.classList.remove('is-hidden');
}

function cerrarAlertaReservaLogin() {
  const modal = document.getElementById('alert-reserva-login-modal');
  if (modal) modal.classList.add('is-hidden');
}

function procederALoginDesdeReserva() {
  cerrarAlertaReservaLogin();
  abrirModalLogin();
}

function procederARegistroDesdeReserva() {
  cerrarAlertaReservaLogin();
  abrirModalRegistro();
}

function abrirAlertaSinMembresia(obra) {
  const modal = document.getElementById('alert-reserva-sin-membresia-modal');
  const titleEl = document.getElementById('alert-sin-membresia-obra-title');
  const userTypeEl = document.getElementById('alert-sin-membresia-user-type');
  if (titleEl) titleEl.textContent = obra.titulo;
  if (userTypeEl && usuarioActual) {
    userTypeEl.textContent = `${usuarioActual.tipo_usuario || 'Usuario Regular / Cliente'} (${usuarioActual.email})`;
  }
  if (modal) modal.classList.remove('is-hidden');
}

function cerrarAlertaSinMembresia() {
  const modal = document.getElementById('alert-reserva-sin-membresia-modal');
  if (modal) modal.classList.add('is-hidden');
}

function irAMembresiasDesdeAlerta() {
  cerrarAlertaSinMembresia();
  navegarAPantalla('membresias');
  mostrarNotificacion('Elige tu Membresía', 'Selecciona un plan para habilitar la reserva de plazas');
}

let obraActualReserva = null;
let funcionActualReserva = null;
let butacasSeleccionadas = [];
const FILAS_AUDITORIO = ['A', 'B', 'C', 'D', 'E'];
const COLUMNAS_TOTALES = 20;

const BUTACAS_OCUPADAS_SEMILLA = {
  1: ['A-4', 'A-5', 'B-10', 'B-11', 'B-12', 'C-7', 'C-8', 'D-15', 'D-16', 'E-19', 'E-20'],
  2: ['A-1', 'A-2', 'B-5', 'B-6', 'C-10', 'C-11', 'D-8', 'D-9', 'E-4', 'E-5'],
  3: ['A-8', 'A-9', 'B-14', 'B-15', 'C-3', 'C-4', 'D-11', 'D-12', 'E-10']
};

function generarSvgButacaIcon() {
  return `<svg viewBox="0 0 20 18" width="22" height="20" class="seat-svg" xmlns="http://www.w3.org/2000/svg">
    <rect x="0.5" y="2" width="3.5" height="11" rx="1.5" />
    <rect x="5.5" y="0.5" width="9" height="10" rx="2" />
    <rect x="16" y="2" width="3.5" height="11" rx="1.5" />
    <rect x="1" y="11" width="18" height="6.5" rx="2.5" />
  </svg>`;
}

function obtenerButacasOcupadasParaFuncion(idObra, funcionTexto) {
  const ocupadasSet = new Set();
  const semillas = BUTACAS_OCUPADAS_SEMILLA[idObra] || BUTACAS_OCUPADAS_SEMILLA[1];
  semillas.forEach(s => ocupadasSet.add(s));

  try {
    const reservas = typeof obtenerTablaReservas === 'function' ? obtenerTablaReservas() : [];
    reservas.forEach(r => {
      if (r.id_obra === idObra && (!funcionTexto || r.funcion === funcionTexto || r.funcion.includes(funcionTexto.split('·')[0].trim()))) {

        if (r.estado === 'confirmada') {
          if (r.fila && r.columna) {
            ocupadasSet.add(`${r.fila}-${r.columna}`);
          } else if (r.butaca) {

            const m = r.butaca.match(/([A-E])-?(\d+)/i);
            if (m) ocupadasSet.add(`${m[1].toUpperCase()}-${parseInt(m[2])}`);
          }
        }
      }
    });
  } catch (e) { }

  return ocupadasSet;
}

function obtenerButacasPendientesParaFuncion(idObra, funcionTexto) {
  const pendientesSet = new Set();
  try {
    const reservas = typeof obtenerTablaReservas === 'function' ? obtenerTablaReservas() : [];
    reservas.forEach(r => {
      if (r.id_obra === idObra && (!funcionTexto || r.funcion === funcionTexto || r.funcion.includes(funcionTexto.split('·')[0].trim()))) {
        if (r.estado === 'pendiente_confirmacion_grupo' || r.estado === 'pendiente') {
          if (r.fila && r.columna) {
            pendientesSet.add(`${r.fila}-${r.columna}`);
          } else if (r.butaca) {
            const m = r.butaca.match(/([A-E])-?(\d+)/i);
            if (m) pendientesSet.add(`${m[1].toUpperCase()}-${parseInt(m[2])}`);
          }
        }
      }
    });
  } catch (e) { }
  return pendientesSet;
}

function abrirModalReservaPlaza(obra, idFuncionOpcional) {
  abrirModalSeleccionButacas(obra, idFuncionOpcional);
}

function abrirModalSeleccionButacas(obra, idFuncionOpcional) {
  obraActualReserva = obra;
  butacasSeleccionadas = [];

  const modal = document.getElementById('modal-seleccion-butacas');
  if (!modal) return;

  const oNombre = document.getElementById('butacas-obra-nombre');
  const oDetalle = document.getElementById('butacas-obra-detalle');
  if (oNombre) oNombre.textContent = obra.titulo;
  if (oDetalle) oDetalle.textContent = `Dir. ${obra.director} · ${obra.categoriaNombre || 'Teatro UCB'} · 📍 ${obra.sala_original || 'Teatro Michael Donahue UCB · Sala Principal'}`;


  const selectFn = document.getElementById('select-butacas-funcion');
  if (selectFn && typeof FUNCIONES_CALENDARIO_INICIALES !== 'undefined') {
    const fns = FUNCIONES_CALENDARIO_INICIALES.filter(f => f.id_obra === obra.id_obra);
    if (fns.length > 0) {
      selectFn.innerHTML = fns.map(f => `
        <option value="${f.fecha_texto} · ${f.horario_texto}" data-id="${f.id_funcion}" data-fecha="${f.fecha}" data-hora="${f.hora}" data-sala="${f.sala}">
          ${f.fecha_texto} — ${f.horario_texto}
        </option>
      `).join('');
      if (idFuncionOpcional) {
        selectFn.value = fns.find(f => f.id_funcion === idFuncionOpcional)?.fecha_texto + ' · ' + fns.find(f => f.id_funcion === idFuncionOpcional)?.horario_texto;
      }
    } else {
      selectFn.innerHTML = `
        <option value="Viernes 28 de Noviembre de 2026 · 19:30 hrs" data-fecha="2026-11-28" data-sala="Teatro Michael Donahue UCB · Sala Principal">
          Viernes 28 de Noviembre de 2026 — 19:30 hrs
        </option>
        <option value="Sábado 29 de Noviembre de 2026 · 20:00 hrs" data-fecha="2026-11-29" data-sala="Teatro Michael Donahue UCB · Sala Principal">
          Sábado 29 de Noviembre de 2026 — 20:00 hrs
        </option>
      `;
    }
  }

  funcionActualReserva = selectFn ? selectFn.value : 'Viernes 28 de Noviembre de 2026 · 19:30 hrs';

  const textoFnEl = document.getElementById('texto-display-butacas-funcion');
  if (textoFnEl && selectFn) {
    const optSel = selectFn.selectedOptions ? selectFn.selectedOptions[0] : null;
    textoFnEl.textContent = optSel ? optSel.textContent.trim() : funcionActualReserva.replace('·', '—');
  }

  actualizarResumenSeleccionButacas();
  renderizarMapaButacas();

  modal.classList.remove('is-hidden');
}

function cerrarModalSeleccionButacas() {
  const modal = document.getElementById('modal-seleccion-butacas');
  if (modal) modal.classList.add('is-hidden');
}

function cambiarFuncionButacas() {
  const selectFn = document.getElementById('select-butacas-funcion');
  if (selectFn) {
    funcionActualReserva = selectFn.value;
  }
  const textoFnEl = document.getElementById('texto-display-butacas-funcion');
  if (textoFnEl && selectFn) {
    const optSel = selectFn.selectedOptions ? selectFn.selectedOptions[0] : null;
    textoFnEl.textContent = optSel ? optSel.textContent.trim() : funcionActualReserva.replace('·', '—');
  }

  butacasSeleccionadas = [];
  actualizarResumenSeleccionButacas();
  renderizarMapaButacas();
  mostrarNotificacion('Función Actualizada', `Mostrando disponibilidad para ${funcionActualReserva.split('·')[0].trim()}`);
}

function renderizarMapaButacas() {
  const gridContainer = document.getElementById('auditorio-filas-grid');
  if (!gridContainer || !obraActualReserva) return;

  const ocupadas = obtenerButacasOcupadasParaFuncion(obraActualReserva.id_obra, funcionActualReserva);
  const pendientes = obtenerButacasPendientesParaFuncion(obraActualReserva.id_obra, funcionActualReserva);
  const seleccionadasSet = new Set(butacasSeleccionadas.map(b => b.id));

  let html = '';
  FILAS_AUDITORIO.forEach(fila => {
    html += `<div class="auditorio-fila-fila">`;
    html += `<span class="auditorio-fila-header">${fila}</span>`;

    for (let col = 1; col <= COLUMNAS_TOTALES; col++) {
      const seatId = `${fila}-${col}`;
      const isOcupada = ocupadas.has(seatId);
      const isPendiente = pendientes.has(seatId);
      const isSeleccionada = seleccionadasSet.has(seatId);

      if (isOcupada) {
        html += `
          <button type="button" class="butaca-asiento-btn is-ocupada" title="Butaca ${seatId} · Ocupada (Grupo 100% Confirmado en Sala)" onclick="clickButacaOcupada('${seatId}')">
            ${generarSvgButacaIcon()}
          </button>
        `;
      } else if (isPendiente) {
        html += `
          <button type="button" class="butaca-asiento-btn is-pendiente-confirmacion" title="Butaca ${seatId} · Reserva Grupal en Espera de Confirmación de Asistencia (No bloqueada en rojo aún)" onclick="clickButacaPendiente('${seatId}')">
            ${generarSvgButacaIcon()}
          </button>
        `;
      } else if (isSeleccionada) {
        html += `
          <button type="button" class="butaca-asiento-btn is-seleccionada" title="Butaca ${seatId} · Seleccionada para tu compra (Clic para desmarcar)" onclick="toggleSeleccionButaca('${fila}', ${col})">
            ${generarSvgButacaIcon()}
          </button>
        `;
      } else {
        html += `
          <button type="button" class="butaca-asiento-btn is-disponible" title="Butaca ${seatId} · Disponible (Tarifa Base: 50 BOB / Reg. Reg.: 46 BOB / Estudiante UCB: 25 BOB)" onclick="toggleSeleccionButaca('${fila}', ${col})">
            ${generarSvgButacaIcon()}
          </button>
        `;
      }
    }

    html += `<span class="auditorio-fila-header">${fila}</span>`;
    html += `</div>`;
  });

  gridContainer.innerHTML = html;
}

function clickButacaPendiente(seatId) {
  mostrarNotificacion(
    'Reserva Grupal Pendiente',
    `⏳ La butaca ${seatId} tiene una reserva grupal en espera de confirmación de asistencia por ambos usuarios. Pasará a marcarse en ROJO como ocupada una vez completada la confirmación.`
  );
}

function clickButacaOcupada(seatId) {
  mostrarNotificacion('Butaca No Disponible', `🚫 La butaca ${seatId} ya ha sido ocupada o comprada para esta función.`);
}

function toggleSeleccionButaca(fila, col) {
  const seatId = `${fila}-${col}`;
  const idx = butacasSeleccionadas.findIndex(b => b.id === seatId);

  if (idx >= 0) {

    butacasSeleccionadas.splice(idx, 1);
  } else {

    if (butacasSeleccionadas.length >= 3) {
      mostrarNotificacion('Límite de Compra', '⚠️ Límite alcanzado: Un usuario puede comprar hasta un máximo de 3 entradas.');
      return;
    }
    butacasSeleccionadas.push({
      fila: fila,
      col: col,
      id: seatId,
      etiqueta: `Fila ${fila} - Asiento ${col}`
    });
  }

  actualizarResumenSeleccionButacas();
  renderizarMapaButacas();
}

function actualizarResumenSeleccionButacas() {
  const count = butacasSeleccionadas.length;
  const listaEl = document.getElementById('butacas-seleccionadas-lista');
  const badgeEl = document.getElementById('butacas-contador-badge');
  const btnEl = document.getElementById('btn-proceder-asistentes');

  if (listaEl) {
    if (count === 0) {
      listaEl.textContent = 'Ninguna butaca seleccionada (Elige de 1 a 3 butacas)';
      listaEl.style.color = '#94A3B8';
    } else {
      listaEl.textContent = butacasSeleccionadas.map(b => b.id).join(', ');
      listaEl.style.color = 'var(--color-ucb-dorado)';
    }
  }

  if (badgeEl) {
    badgeEl.textContent = `${count} / 3 máx.`;
    if (count === 3) {
      badgeEl.style.background = 'rgba(239,68,68,0.2)';
      badgeEl.style.borderColor = '#EF4444';
      badgeEl.style.color = '#EF4444';
    } else {
      badgeEl.style.background = 'rgba(242,194,48,0.18)';
      badgeEl.style.borderColor = 'var(--color-ucb-dorado)';
      badgeEl.style.color = 'var(--color-ucb-dorado)';
    }
  }

  if (btnEl) {
    if (count > 0) {
      btnEl.removeAttribute('disabled');
      btnEl.innerHTML = `<span>👥</span> Continuar con Registro de Asistentes (${count} butaca${count > 1 ? 's' : ''}) ➔`;
    } else {
      btnEl.setAttribute('disabled', 'true');
      btnEl.innerHTML = `<span>👥</span> Continuar con Registro de Asistentes (0 seleccionadas) ➔`;
    }
  }
}

function procederARegistroAsistentes() {
  if (butacasSeleccionadas.length === 0) {
    mostrarNotificacion('Selecciona tus Butacas', 'Debes elegir al menos una butaca (máximo 3) para continuar.');
    return;
  }
  cerrarModalSeleccionButacas();
  abrirModalAsistentesCompra();
}

function volverASeleccionButacas() {
  cerrarModalAsistentesCompra();
  const modal1 = document.getElementById('modal-seleccion-butacas');
  if (modal1) modal1.classList.remove('is-hidden');
  renderizarMapaButacas();
}

function cerrarModalAsistentesCompra() {
  const modal = document.getElementById('modal-asistentes-compra');
  if (modal) modal.classList.add('is-hidden');
}

function abrirModalAsistentesCompra() {
  const modal = document.getElementById('modal-asistentes-compra');
  const container = document.getElementById('contenedor-asistentes-formulario');
  if (!modal || !container) return;

  const count = butacasSeleccionadas.length;
  const usuariosBD = typeof obtenerTablaUsuarios === 'function' ? obtenerTablaUsuarios() : [];


  const optionsUsuarios = usuariosBD.map(u => {
    const esEst = (u.email && u.email.endsWith('@ucb.edu.bo')) || u.rol === 'espectador_universitario' || u.rol === 'estudiante';
    const tag = esEst ? '🎓 Estudiante UCB (-50% Desc.)' : '🌟 Regular Registrado (-4 BOB Desc.)';
    return `<option value="${u.id_usuario}">${u.nombre} — ${tag} [${u.email}]</option>`;
  }).join('');

  let html = '';

  butacasSeleccionadas.forEach((b, index) => {

    const etiquetaRolAsistente = index === 0
      ? '<span style="font-size:11px; color:#94A3B8; font-weight:600;">(Titular / Comprador)</span>'
      : '<span style="font-size:11px; color:#F59E0B; font-weight:600;">(Convocado/a · Confirmación Requerida)</span>';

    html += `
      <div class="asistente-card-box animate__animated animate__fadeIn">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px;">
          <strong style="color:var(--color-ucb-dorado); font-size:13.5px; display:flex; align-items:center; gap:6px;">
            <span>🎟️</span> Asistente #${index + 1} ${etiquetaRolAsistente}
          </strong>
          <span style="background:rgba(242,194,48,0.18); border:1px solid var(--color-ucb-dorado); color:var(--color-ucb-dorado); font-size:11.5px; font-weight:800; padding:2px 8px; border-radius:10px;">
            💺 Butaca ${b.id} (${b.etiqueta})
          </span>
        </div>

        
        

        
        <div style="display:grid; grid-template-columns:1fr 1fr; gap:12px; margin-bottom:10px;">
          <div>
            <label style="display:block; font-size:11.5px; color:#CBD5E1; margin-bottom:4px; font-weight:700;">
              Nombre Completo del Asistente:
            </label>
            <input type="text" id="asistente-nombre-${index}" value="${index === 0 && usuarioActual ? (usuarioActual.nombre || '').split('—')[0].split(' - ')[0].trim().replace(/"/g, '&quot;') : ''}" data-id-usuario="${index === 0 && usuarioActual && usuarioActual.id_usuario ? usuarioActual.id_usuario : ''}" placeholder="Ej. Juan Pérez o Sofía Romero"
                   oninput="delete this.dataset.idUsuario; verificarAsistenteEnBD(${index})"
                   style="width:100%; padding:9px 12px; background:#0B1020; border:1px solid rgba(255,255,255,0.18); border-radius:8px; color:#F8FAFC; font-size:13px;">
          </div>
          <div>
            <label style="display:block; font-size:11.5px; color:#CBD5E1; margin-bottom:4px; font-weight:700;">
              Correo Electrónico:
            </label>
            <input type="email" id="asistente-email-${index}" value="${index === 0 && usuarioActual ? (usuarioActual.email || '').replace(/"/g, '&quot;') : ''}" placeholder="Ej. correo@ejemplo.com"
                   oninput="verificarAsistenteEnBD(${index})"
                   style="width:100%; padding:9px 12px; background:#0B1020; border:1px solid rgba(255,255,255,0.18); border-radius:8px; color:#F8FAFC; font-size:13px;">
          </div>
        </div>

        
        <div id="asistente-badge-${index}" style="display:none;">
          
        </div>
      </div>
    `;
  });

  container.innerHTML = html;


  butacasSeleccionadas.forEach((_, idx) => verificarAsistenteEnBD(idx));

  modal.classList.remove('is-hidden');
}

function cambiarAsistenteDesdeCombo(index, val) {
  const nombreInput = document.getElementById(`asistente-nombre-${index}`);
  const emailInput = document.getElementById(`asistente-email-${index}`);
  if (!nombreInput || !emailInput) return;

  if (!val || val === '__nuevo__') {
    nombreInput.value = '';
    emailInput.value = '';
    delete nombreInput.dataset.idUsuario;
    verificarAsistenteEnBD(index);
    nombreInput.focus();
    return;
  }

  const usuariosBD = typeof obtenerTablaUsuarios === 'function' ? obtenerTablaUsuarios() : [];
  const usr = usuariosBD.find(u => String(u.id_usuario) === String(val));
  if (usr) {
    nombreInput.value = usr.nombre;
    emailInput.value = usr.email;
    nombreInput.dataset.idUsuario = usr.id_usuario;
    verificarAsistenteEnBD(index);
  }
}

function autocompletarAsistente(index, nombre, email) {
  const nombreInput = document.getElementById(`asistente-nombre-${index}`);
  const emailInput = document.getElementById(`asistente-email-${index}`);
  if (nombreInput) nombreInput.value = nombre;
  if (emailInput) emailInput.value = email;
  verificarAsistenteEnBD(index);
}

function verificarAsistenteEnBD(index) {
  const nombreInput = document.getElementById(`asistente-nombre-${index}`);
  const emailInput = document.getElementById(`asistente-email-${index}`);
  const badgeContainer = document.getElementById(`asistente-badge-${index}`);
  if (!nombreInput || !emailInput || !badgeContainer) return;

  const nombreVal = (nombreInput.value || '').trim();
  const emailVal = (emailInput.value || '').trim().toLowerCase();
  const idUsrDataset = nombreInput.dataset.idUsuario;


  if (!nombreVal && !emailVal) {
    badgeContainer.innerHTML = '';
    badgeContainer.dataset.precio = '50.00';
    badgeContainer.dataset.descuento = '0.00';
    badgeContainer.dataset.tipoAsistente = 'regular_invitado';
    badgeContainer.dataset.esEstudiante = 'false';
    badgeContainer.dataset.idUsuario = '';
    recalcularResumenPreciosAsistentes();
    return;
  }


  const usuariosBD = typeof obtenerTablaUsuarios === 'function' ? obtenerTablaUsuarios() : [];
  let usuarioBD = null;

  if (idUsrDataset) {
    usuarioBD = usuariosBD.find(u => String(u.id_usuario) === String(idUsrDataset));
  }
  if (!usuarioBD && emailVal) {
    usuarioBD = usuariosBD.find(u => u.email && u.email.toLowerCase() === emailVal);
  }
  if (!usuarioBD && nombreVal.length >= 3) {
    usuarioBD = usuariosBD.find(u => u.nombre && u.nombre.toLowerCase().includes(nombreVal.toLowerCase()));
  }



  const esEstudianteEmail = emailVal.endsWith('@ucb.edu.bo');
  const esEstudianteBD = usuarioBD && (
    usuarioBD.rol === 'espectador_universitario' ||
    usuarioBD.rol === 'estudiante' ||
    (usuarioBD.tipo_usuario && usuarioBD.tipo_usuario.toLowerCase().includes('universitario'))
  );
  const esEstudiante = esEstudianteEmail || esEstudianteBD;

  if (esEstudiante) {
    badgeContainer.innerHTML = '';
    badgeContainer.dataset.precio = '25.00';
    badgeContainer.dataset.descuento = '25.00';
    badgeContainer.dataset.esEstudiante = 'true';
    badgeContainer.dataset.tipoAsistente = 'universitario_ucb';
    badgeContainer.dataset.idUsuario = usuarioBD ? usuarioBD.id_usuario : '';
  } else if (usuarioBD) {


    badgeContainer.innerHTML = '';
    badgeContainer.dataset.precio = '46.00';
    badgeContainer.dataset.descuento = '4.00';
    badgeContainer.dataset.esEstudiante = 'false';
    badgeContainer.dataset.tipoAsistente = 'regular_registrado';
    badgeContainer.dataset.idUsuario = usuarioBD.id_usuario;
  } else {


    badgeContainer.innerHTML = '';
    badgeContainer.dataset.precio = '50.00';
    badgeContainer.dataset.descuento = '0.00';
    badgeContainer.dataset.esEstudiante = 'false';
    badgeContainer.dataset.tipoAsistente = 'regular_invitado';
    badgeContainer.dataset.idUsuario = '';
  }

  recalcularResumenPreciosAsistentes();
}

function recalcularResumenPreciosAsistentes() {
  const count = butacasSeleccionadas.length;
  let subtotal = count * 50.00;
  let descuentoTotal = 0.00;

  for (let i = 0; i < count; i++) {
    const badge = document.getElementById(`asistente-badge-${i}`);
    if (badge && badge.dataset.descuento) {
      descuentoTotal += parseFloat(badge.dataset.descuento);
    }
  }

  const total = Math.max(0, subtotal - descuentoTotal);

  const cantEl = document.getElementById('resumen-cant-entradas');
  const subEl = document.getElementById('resumen-subtotal-bob');
  const descEl = document.getElementById('resumen-descuento-bob');
  const totEl = document.getElementById('resumen-total-bob');

  if (cantEl) cantEl.textContent = count;
  if (subEl) subEl.textContent = subtotal.toFixed(2) + ' BOB';
  if (descEl) descEl.textContent = '-' + descuentoTotal.toFixed(2) + ' BOB';
  if (totEl) totEl.textContent = total.toFixed(2) + ' BOB';
}

/* Módulo de emisión de boletos: registra reservas en base de datos tratando de forma independiente a cada asistente */
function confirmarCompraFinalBoletos() {
  const count = butacasSeleccionadas.length;
  if (count === 0) {
    mostrarNotificacion('Error', 'No hay butacas seleccionadas');
    return;
  }


  const asistentesData = [];
  for (let i = 0; i < count; i++) {
    const nInput = document.getElementById(`asistente-nombre-${i}`);
    const eInput = document.getElementById(`asistente-email-${i}`);
    const badge = document.getElementById(`asistente-badge-${i}`);

    const nombre = (nInput?.value || '').trim();
    const email = (eInput?.value || '').trim();

    if (!nombre) {
      mostrarNotificacion('Campo Requerido', `Por favor ingresa el nombre del Asistente #${i + 1} para la Butaca ${butacasSeleccionadas[i].id}`);
      nInput?.focus();
      return;
    }

    const esEstudiante = badge?.dataset.esEstudiante === 'true';
    const precio = parseFloat(badge?.dataset.precio || '50.00');
    const descuento = parseFloat(badge?.dataset.descuento || '0.00');
    const tipoAsistente = badge?.dataset.tipoAsistente || 'regular_invitado';
    const idUsuario = badge?.dataset.idUsuario ? parseInt(badge.dataset.idUsuario) : null;

    asistentesData.push({
      butaca: butacasSeleccionadas[i],
      nombre: nombre,
      email: email,
      esEstudiante: esEstudiante,
      precio: precio,
      descuento: descuento,
      tipoAsistente: tipoAsistente,
      idUsuario: idUsuario
    });
  }


  const idObra = obraActualReserva ? obraActualReserva.id_obra : 1;
  const obraNombre = obraActualReserva ? obraActualReserva.titulo : 'Obra Teatral';
  const sala = obraActualReserva ? (obraActualReserva.sala_original || 'Teatro Michael Donahue UCB · Sala Principal') : 'Teatro Michael Donahue UCB';
  const funcion = funcionActualReserva || 'Viernes 28 de Noviembre de 2026 · 19:30 hrs';

  const selectFn = document.getElementById('select-butacas-funcion');
  const optSel = selectFn?.selectedOptions ? selectFn.selectedOptions[0] : null;
  const fechaIso = optSel ? (optSel.getAttribute('data-fecha') || '2026-11-28') : '2026-11-28';

  const codigo = 'RES-UCB-2026-' + Math.floor(1000 + Math.random() * 9000);
  const nuevasReservas = [];

  const esGrupo = count >= 2;
  const hayPendientesConfirmacion = asistentesData.some((item, idx) => idx > 0 && item.idUsuario && item.tipoAsistente !== 'regular_invitado');

  const estadoReserva = hayPendientesConfirmacion ? 'pendiente_confirmacion_grupo' : 'confirmada';

  try {
    const rawRes = localStorage.getItem('teatro_reservas_db');
    const reservas = rawRes ? JSON.parse(rawRes) : (typeof obtenerTablaReservas === 'function' ? [...obtenerTablaReservas()] : []);

    asistentesData.forEach((item, index) => {
      const esTitular = index === 0;
      const esNoRegistrado = !item.idUsuario || item.tipoAsistente === 'regular_invitado';
      const confirmacionAsistencia = (!esGrupo || esTitular || esNoRegistrado) ? 'confirmada' : 'pendiente';

      const registro = {
        id_reserva: reservas.length + 1,
        codigo: codigo,
        id_usuario: usuarioActual ? usuarioActual.id_usuario : (item.idUsuario || 2),
        id_usuario_asistente: item.idUsuario || null,
        tipo_asistente: item.tipoAsistente,
        confirmacion_asistencia: confirmacionAsistencia,
        estado: estadoReserva,
        usuario_nombre: usuarioActual ? usuarioActual.nombre : item.nombre,
        usuario_email: usuarioActual ? usuarioActual.email : item.email,
        id_obra: idObra,
        obra: obraNombre,
        funcion: funcion,
        fecha_iso: fechaIso,
        sala: sala,
        butaca: `Fila ${item.butaca.fila} - Asiento ${item.butaca.col}`,
        fila: item.butaca.fila,
        columna: item.butaca.col,
        asistente_nombre: item.nombre,
        asistente_email: item.email,
        es_estudiante_ucb: item.esEstudiante,
        descuento_aplicado: item.descuento,
        precio_final: item.precio,
        fecha_creacion: new Date().toISOString()
      };
      reservas.push(registro);
      nuevasReservas.push(registro);


      if (esGrupo && !esTitular) {
        const usuariosBD = typeof obtenerTablaUsuarios === 'function' ? obtenerTablaUsuarios() : [];
        let usrDest = null;
        if (item.idUsuario) {
          usrDest = usuariosBD.find(u => u.id_usuario === item.idUsuario);
        }
        if (!usrDest && item.email) {
          usrDest = usuariosBD.find(u => u.email.toLowerCase() === item.email.toLowerCase());
        }
        if (!usrDest && item.nombre) {
          usrDest = usuariosBD.find(u => u.nombre.toLowerCase().includes(item.nombre.toLowerCase()));
        }
        const idDestinatario = usrDest ? usrDest.id_usuario : 5;

        const notifs = obtenerNotificacionesDB();
        notifs.push({
          id_notificacion: 'NOTIF-' + Date.now() + '-' + index,
          id_usuario: idDestinatario,
          id_reserva_codigo: codigo,
          codigo: codigo,
          email_destinatario: item.email || (usrDest ? usrDest.email : ''),
          asistente_nombre: item.nombre,
          anfitrion_nombre: usuarioActual ? usuarioActual.nombre : asistentesData[0].nombre,
          anfitrion_id: usuarioActual ? usuarioActual.id_usuario : 2,
          id_obra: idObra,
          obra_titulo: obraNombre,
          funcion: funcion,
          sala: sala,
          butaca: `Fila ${item.butaca.fila} - Asiento ${item.butaca.col}`,
          tipo: 'convocatoria_obra',
          titulo: '🎭 ¡Has sido convocado a una obra teatral!',
          mensaje: `${usuarioActual ? usuarioActual.nombre : asistentesData[0].nombre} te ha convocado a la obra "${obraNombre}" para la función ${funcion}. Butaca asignada: Fila ${item.butaca.fila} - Asiento ${item.butaca.col}. Confirma tu asistencia en esta campana para asegurar ambas plazas del grupo.`,
          requiere_confirmacion: true,
          estado_confirmacion: 'pendiente',
          leido: false,
          fecha_creacion: new Date().toISOString()
        });
        guardarNotificacionesDB(notifs);
      }
    });

    localStorage.setItem('teatro_reservas_db', JSON.stringify(reservas));
  } catch (e) {
    console.error('Error al persistir reservas en BD:', e);
  }


  cerrarModalAsistentesCompra();
  abrirModalTicketConfirmado(codigo, nuevasReservas);

  if (esGrupo) {
    mostrarNotificacion(
      '¡Reserva Grupal Registrada!',
      `Código: ${codigo} · Se ha convocado a ${asistentesData[1].nombre} mediante su campana de notificaciones. Cuando ambos confirmen asistencia, los asientos se marcarán en rojo como ocupados.`
    );
  } else {
    mostrarNotificacion(
      '¡Plazas Reservadas con Éxito!',
      `Código: ${codigo} · ${count} butaca${count > 1 ? 's' : ''} emitidas y marcadas en rojo como ocupadas.`
    );
  }


  if (typeof renderizarCalendario === 'function') {
    renderizarCalendario();
  }
  actualizarNotificacionesRecordatorio();
  if (typeof renderizarMapaButacas === 'function') {
    renderizarMapaButacas();
  }
}


/* Módulo Mis boletos: lista los boletos adquiridos por el usuario actual agrupados por código de reserva */
function renderizarMisBoletos() {
  const grid = document.getElementById('mis-boletos-grid');
  if (!grid) return;

  if (!usuarioActual) {
    grid.innerHTML = `
          <div style="grid-column:1/-1; text-align:center; padding:3rem 1.5rem; background:rgba(255,255,255,0.03); border:1px dashed rgba(242,194,48,0.35); border-radius:16px;">
            <span style="font-size:38px; display:block; margin-bottom:10px;">🎟️</span>
            <h3 style="color:#F8FAFC; margin:0 0 8px;">Inicia sesión para ver tus boletos</h3>
            <p style="color:#94A3B8; font-size:14px; margin:0 0 1.2rem;">Aquí aparecerán todas las entradas de las obras teatrales que adquiriste.</p>
            <button type="button" class="btn btn--gold" onclick="abrirModalLogin()">Iniciar Sesión</button>
          </div>
        `;
    return;
  }

  const reservas = typeof obtenerTablaReservas === 'function' ? obtenerTablaReservas() : [];
  const emNorm = (usuarioActual.email || '').trim().toLowerCase();
  const idUsr = usuarioActual.id_usuario;

  const misReservas = reservas.filter(r => {
    const matchId = idUsr && r.id_usuario && Number(r.id_usuario) === Number(idUsr);
    const matchUserEmail = emNorm && r.usuario_email && r.usuario_email.trim().toLowerCase() === emNorm;
    const matchAsisEmail = emNorm && r.asistente_email && r.asistente_email.trim().toLowerCase() === emNorm;
    return matchId || matchUserEmail || matchAsisEmail;
  });

  if (misReservas.length === 0) {
    grid.innerHTML = `
          <div style="grid-column:1/-1; text-align:center; padding:3rem 1.5rem; background:rgba(255,255,255,0.03); border:1px dashed rgba(255,255,255,0.16); border-radius:16px;">
            <span style="font-size:38px; display:block; margin-bottom:10px;">🎭</span>
            <h3 style="color:#F8FAFC; margin:0 0 8px;">Aún no adquiriste boletos</h3>
            <p style="color:#94A3B8; font-size:14px; margin:0 0 1.2rem;">Reserva una plaza desde el Catálogo o Calendario para obtener tu boleto electrónico.</p>
            <button type="button" class="btn btn--gold" onclick="navegarAPantalla('catalogo')">Ir al Catálogo</button>
          </div>
        `;
    return;
  }

  const gruposMap = new Map();
  misReservas.forEach(r => {
    const cod = r.codigo || `RES-${r.id_reserva || r.id_obra}`;
    if (!gruposMap.has(cod)) gruposMap.set(cod, []);
    gruposMap.get(cod).push(r);
  });

  grid.innerHTML = Array.from(gruposMap.entries()).map(([codigo, grupo]) => {
    const first = grupo[0];
    const obraObj = (typeof OBRAS !== 'undefined' ? OBRAS.find(o => Number(o.id_obra) === Number(first.id_obra)) : null) || {};
    const poster = obraObj.poster_url || 'assets/images/placeholder-poster.svg';
    const butacas = grupo.map(x => x.butaca || 'Plaza en Sala').join(', ');
    const confirmado = grupo.every(x => x.confirmacion_asistencia === 'confirmada');

    return `
          <article class="obra-card-spacious" style="display:flex; flex-direction:column; background:rgba(255,255,255,0.03); border:1px solid rgba(242,194,48,0.3); border-radius:16px; overflow:hidden;">
            <div style="display:flex; gap:14px; padding:16px; align-items:center; border-bottom:1px solid rgba(255,255,255,0.08);">
              <img src="${poster}" alt="${first.obra}" onerror="this.src='assets/images/placeholder-poster.svg'" style="width:62px; height:86px; object-fit:cover; border-radius:8px; border:1px solid rgba(242,194,48,0.35); flex-shrink:0;">
              <div style="min-width:0; flex:1;">
                <span style="display:inline-block; font-family:'JetBrains Mono',monospace; font-size:11px; color:#F2C230; background:rgba(242,194,48,0.12); padding:2px 8px; border-radius:6px; margin-bottom:4px;">${codigo}</span>
                <h3 style="margin:0 0 4px; font-size:1.1rem; color:#F8FAFC;">${first.obra || obraObj.titulo || 'Obra Teatral'}</h3>
                <div style="font-size:12px; color:#94A3B8;">🏛️ ${first.sala || obraObj.sala_original || 'Teatro UCB'}</div>
              </div>
            </div>
            <div style="padding:14px 16px; display:flex; flex-direction:column; gap:6px; font-size:12.5px; color:#CBD5E1; flex:1;">
              <div>📅 <strong>Función:</strong> ${first.funcion || 'Por confirmar'}</div>
              <div>💺 <strong>Butaca(s):</strong> <span style="color:#F2C230; font-weight:700;">${butacas}</span></div>
              <div>
                ${confirmado
        ? '<span style="color:#4ade80; font-weight:700;">✓ Asistencia Verificada</span>'
        : '<span style="color:#F59E0B; font-weight:700;">🎟️ Boleto Emitido</span>'}
              </div>
            </div>
            <div style="padding:0 16px 16px; display:flex; gap:8px; flex-wrap:wrap;">
              <button type="button" class="btn btn--gold" style="flex:1; justify-content:center; padding:9px 12px; font-size:12.5px;" onclick="abrirBoletoDesdeCalendario('${codigo}')">
                🎟️ Ver Boleto
              </button>
              <button type="button" class="btn btn--outline" style="padding:9px 12px; font-size:12.5px;" onclick="abrirModalResenasObra(${first.id_obra})">
                ⭐ Reseñas
              </button>
            </div>
          </article>
        `;
  }).join('');
}

/* Bloque de boleto electrónico: renderiza detalle de entradas, precios y confirmación individual por usuario */
function abrirModalTicketConfirmado(codigo, listaReservas) {
  const modal = document.getElementById('modal-ticket-confirmado');
  if (!modal) return;

  const codEl = document.getElementById('ticket-confirmado-codigo');
  const obraEl = document.getElementById('ticket-confirmado-obra');
  const fnEl = document.getElementById('ticket-confirmado-funcion');
  const salaEl = document.getElementById('ticket-confirmado-sala');
  const listaEl = document.getElementById('ticket-confirmado-asistentes-lista');
  const totalEl = document.getElementById('ticket-confirmado-total');

  if (codEl) codEl.textContent = codigo;
  if (obraEl && listaReservas.length > 0) obraEl.textContent = listaReservas[0].obra;
  if (fnEl && listaReservas.length > 0) fnEl.textContent = listaReservas[0].funcion;
  if (salaEl && listaReservas.length > 0) salaEl.textContent = listaReservas[0].sala;

  const esGrupo = listaReservas.length >= 2;
  const esConfirmadoTotal = listaReservas.every(r => r.estado === 'confirmada' && r.confirmacion_asistencia === 'confirmada');

  let totalPagado = 0;
  if (listaEl) {
    listaEl.innerHTML = listaReservas.map((r, idx) => {
      const precioNum = (!isNaN(parseFloat(r.precio_final)) && parseFloat(r.precio_final) >= 0)
        ? parseFloat(r.precio_final)
        : ((r.es_estudiante_ucb || r.tipo_asistente === 'universitario_ucb') ? 25.00 : (r.tipo_asistente === 'regular_registrado' ? 46.00 : 50.00));
      totalPagado += precioNum;

      const esEst = r.es_estudiante_ucb || r.tipo_asistente === 'universitario_ucb';
      const esRegReg = r.tipo_asistente === 'regular_registrado';
      const estaConfirmado = r.confirmacion_asistencia === 'confirmada';

      // Resolver nombre del invitado o asistente poseedor del boleto
      const nombreTitularOAsistente = ((r.asistente_nombre || '').trim() || (idx === 0 ? (r.usuario_nombre || '').trim() : '') || `Invitado General #${idx + 1}`).split('—')[0].split(' - ')[0].trim();

      let tagTarifa = '';
      if (esEst) {
        tagTarifa = `<span style="font-size:10.5px; padding:2px 6px; border-radius:6px; font-weight:700; background:rgba(34,197,94,0.15); color:#22C55E; border:1px solid #22C55E;">🎓 Estudiante UCB (-50%)</span>`;
      } else if (esRegReg) {
        tagTarifa = `<span style="font-size:10.5px; padding:2px 6px; border-radius:6px; font-weight:700; background:rgba(0,181,216,0.15); color:#00B5D8; border:1px solid #00B5D8;">🌟 Regular Registrado (-4 BOB)</span>`;
      } else {
        tagTarifa = `<span style="font-size:10.5px; padding:2px 6px; border-radius:6px; font-weight:700; background:rgba(255,255,255,0.08); color:#CBD5E1; border:1px solid rgba(255,255,255,0.2);">👤 Tarifa Regular (50 BOB)</span>`;
      }

      return `
        <div class="ticket-item-card" style="background:rgba(255,255,255,0.04); border:1px solid rgba(255,255,255,0.1); border-radius:8px; padding:10px 12px; display:flex; justify-content:space-between; align-items:center;">
          <div>
            <div class="ticket-item-butaca" style="font-size:13.5px; font-weight:700; color:#F8FAFC; display:flex; align-items:center; gap:8px;">
              <span>💺 ${r.butaca || 'Plaza en Sala'}</span>
              <span style="font-size:11px; font-weight:700; color:${estaConfirmado ? '#22C55E' : '#F59E0B'};">
                ${estaConfirmado ? '✓ Asistencia Confirmada' : '⏳ Espera de Confirmación'}
              </span>
              ${(!estaConfirmado && usuarioActual && (
          (usuarioActual.id_usuario && r.id_usuario_asistente && Number(r.id_usuario_asistente) === Number(usuarioActual.id_usuario)) ||
          (usuarioActual.email && r.asistente_email && r.asistente_email.trim().toLowerCase() === usuarioActual.email.trim().toLowerCase())
        )) ? `<button type="button" class="btn btn--gold" style="padding:2px 8px; font-size:10.5px; font-weight:700;" onclick="confirmarMiEntradaIndividual('${codigo}', '${(r.butaca || '').replace(/'/g, '')}')">✓ Confirmar Mi Entrada</button>` : ''}
            </div>
            <div class="ticket-item-sub" style="font-size:12px; color:#CBD5E1; margin-top:2px;">
              👤 Asistente #${idx + 1}: <strong>${nombreTitularOAsistente}</strong> ${r.asistente_email ? `(${r.asistente_email})` : (idx === 0 && r.usuario_email ? `(${r.usuario_email})` : '')}
            </div>
          </div>
          <div style="text-align:right;">
            <div style="font-size:13px; font-weight:800; color:${esEst ? '#22C55E' : (esRegReg ? '#00B5D8' : 'var(--color-ucb-dorado)')};">
              ${precioNum.toFixed(2)} BOB
            </div>
            ${tagTarifa}
          </div>
        </div>
      `;
    }).join('');
  }

  if (totalEl) totalEl.textContent = totalPagado.toFixed(2) + ' BOB';

  modal.classList.remove('is-hidden');
}

function cerrarModalTicketConfirmado() {
  const modal = document.getElementById('modal-ticket-confirmado');
  if (modal) modal.classList.add('is-hidden');
}

function cerrarModalReservaPlaza() {
  cerrarModalSeleccionButacas();
  cerrarModalAsistentesCompra();
  cerrarModalTicketConfirmado();
}

function abrirModalRegistrarObra() {
  if (!usuarioActual || (usuarioActual.rol !== 'director' && usuarioActual.rol !== 'administrador')) {
    alert('Acceso restringido: Solo los usuarios con rol de Director / Administrador pueden registrar obras al catálogo.');
    return;
  }
  const modal = document.getElementById('modal-registrar-obra');
  if (modal) modal.classList.remove('is-hidden');
}

function cerrarModalRegistrarObra() {
  const modal = document.getElementById('modal-registrar-obra');
  if (modal) modal.classList.add('is-hidden');
}

function guardarNuevaObraDirector(event) {
  if (event) event.preventDefault();
  if (!usuarioActual || (usuarioActual.rol !== 'director' && usuarioActual.rol !== 'administrador')) {
    alert('Acceso restringido: Solo un Director / Administrador puede registrar obras.');
    return;
  }

  const titulo = document.getElementById('reg-obra-titulo')?.value?.trim();
  const catSlug = document.getElementById('reg-obra-categoria')?.value;
  const director = document.getElementById('reg-obra-director')?.value?.trim();
  const dramaturgo = document.getElementById('reg-obra-dramaturgo')?.value?.trim() || director;
  const sala = document.getElementById('reg-obra-sala')?.value?.trim() || 'Teatro Michael Donahue UCB';
  const duracion = parseInt(document.getElementById('reg-obra-duracion')?.value) || 90;
  const anio = parseInt(document.getElementById('reg-obra-anio')?.value) || 2026;
  const clasificacion = document.getElementById('reg-obra-clasificacion')?.value || 'TP';
  const sinopsis = document.getElementById('reg-obra-sinopsis')?.value?.trim();
  const poster = document.getElementById('reg-obra-poster')?.value?.trim() || 'assets/images/placeholder-poster.svg';
  const video = document.getElementById('reg-obra-video')?.value?.trim() || 'https://drive.google.com/file/d/1sgwrGopvO_UW5Bo4L1pZhkArX7RsNhZy/preview';

  if (!titulo || !director || !sinopsis) {
    alert('Por favor completa los campos obligatorios: Título, Director y Sinopsis.');
    return;
  }

  const nombresCategorias = {
    'drama': 'Drama', 'comedia': 'Comedia', 'musical': 'Musical',
    'stand-up': 'Stand-Up', 'clasico': 'Clásico', 'contemporaneo': 'Contemporáneo',
    'suspenso': 'Suspenso', 'romance': 'Romance'
  };

  const ahoraSys = typeof obtenerFechaSistema === 'function' ? obtenerFechaSistema() : new Date();
  const anioSys = ahoraSys.getFullYear();
  const fechaEstrenoIso = `${anioSys}-12-18T19:30:00`;

  const nuevaObra = {
    id_obra: OBRAS.length + 1,
    id_categoria: 1,
    categoria: catSlug,
    categoriaNombre: nombresCategorias[catSlug] || 'Teatro',
    titulo: titulo,
    sinopsis: sinopsis,
    duracion_min: duracion,
    director: director,
    dramaturgo: dramaturgo,
    sala_original: sala,
    anio_estreno: anio,
    clasificacion: clasificacion,
    poster_url: poster,
    video_url: video,
    video_drive_url: 'https://drive.google.com/file/d/1sgwrGopvO_UW5Bo4L1pZhkArX7RsNhZy/view?usp=drive_link',
    fecha_estreno_iso: fechaEstrenoIso,
    fecha_transcurrida_texto: `Gran Estreno · 18 de Diciembre de ${anioSys} - 19:30`,
    transcurrida: false,
    es_destacada: false,
    es_estreno: true,
    vistas: 0,
    veces_interpretada: 12,
    veces_emitida: 12
  };

  OBRAS.unshift(nuevaObra);
  localStorage.setItem('teatro_obras_db_v3', JSON.stringify(OBRAS));
  localStorage.setItem('teatro_obras_db_v2', JSON.stringify(OBRAS));

  if (typeof FUNCIONES_CALENDARIO !== 'undefined') {
    FUNCIONES_CALENDARIO.unshift({
      id_funcion: FUNCIONES_CALENDARIO.length + 1,
      id_obra: nuevaObra.id_obra,
      titulo: nuevaObra.titulo,
      categoria: nuevaObra.categoria,
      categoriaNombre: nuevaObra.categoriaNombre,
      fecha: '2026-12-18',
      hora: '19:30',
      fecha_texto: 'Viernes 18 de Diciembre de 2026',
      horario_texto: '19:30 hrs',
      sala: sala || 'Teatro Michael Donahue UCB · Sala Principal',
      ciudad: 'La Paz',
      aforo_disponible: 60,
      precio_referencia: 'Incluido en Membresía'
    });
  }

  cerrarModalRegistrarObra();
  renderizarCatalogo();
  if (typeof renderizarCalendario === 'function') {
    renderizarCalendario();
  }
  mostrarNotificacion('¡Obra Publicada!', `"${titulo}" ha sido registrada y publicada en el catálogo por el Director.`);
}

function filtrarPorCategoria(slug) {
  categoriaActiva = slug;
  document.querySelectorAll('.chips-container .chip').forEach(c => {
    c.classList.toggle('is-active', c.getAttribute('data-cat') === slug);
  });
  renderizarCatalogo();
}

function toggleSoloFavoritos() {
  soloFavoritos = !soloFavoritos;
  const btn = document.getElementById('btn-favs-filter');
  if (btn) btn.classList.toggle('is-active', soloFavoritos);
  renderizarCatalogo();
}

function toggleFavorito(idObra, event) {
  if (event) {
    event.stopPropagation();
    const btn = event.currentTarget;
    if (btn) {
      btn.classList.add('animate-pop');
      setTimeout(() => btn.classList.remove('animate-pop'), 450);
    }
  }
  if (favoritosUsuario.has(idObra)) {
    favoritosUsuario.delete(idObra);
    mostrarNotificacion('Lista Actualizada', 'Obra retirada de tus favoritos');
  } else {
    favoritosUsuario.add(idObra);
    mostrarNotificacion('¡Añadido a Favoritos!', 'Obra agregada a tu lista personal');
  }
  const ddFavCount = document.getElementById('dd-fav-count');
  if (ddFavCount) ddFavCount.textContent = favoritosUsuario.size;
  renderizarCatalogo();
}

function abrirVideo(idObra) {
  const obra = OBRAS.find(o => o.id_obra === idObra);
  if (!obra) return;

  const modal = document.getElementById('video-modal');
  const mTitle = document.getElementById('modal-title');
  const mBody = document.getElementById('modal-body');
  const mDesc = document.getElementById('modal-desc');

  if (mTitle) mTitle.textContent = obra.titulo;
  if (mDesc) mDesc.textContent = `${obra.sinopsis} · Dirección: ${obra.director} · Clasificación: ${obra.clasificacion}`;

  const segundoPrevio = progresosVideo[idObra] || 0;

  if (mBody) {
    if (obra.video_url && obra.video_url.includes('drive.google.com')) {
      mBody.innerHTML = `
        <div style="background:#000; border-radius:10px; overflow:hidden; position:relative; aspect-ratio:16/9; max-height:65vh;">
          <iframe id="active-video-player" src="${obra.video_url}" style="width:100%; height:100%; border:none; display:block;" allow="autoplay; fullscreen" title="${obra.titulo}"></iframe>
        </div>
        <div style="display:flex; justify-content:space-between; align-items:center; margin-top:8px; font-size:12px; color:#94A3B8; flex-wrap:wrap; gap:8px;">
          
          <div style="display:flex; align-items:center; gap:10px;">
            <button type="button" class="btn btn--outline" style="padding:5px 12px; font-size:12px;" onclick="cerrarVideo(); abrirModalResenasObra(${obra.id_obra});">⭐ Ver Reseñas</button>
            
          </div>
        </div>
      `;
    } else {
      mBody.innerHTML = `
        <div style="background:#000; border-radius:10px; overflow:hidden; position:relative;">
          <video id="active-video-player" controls autoplay playsinline style="width:100%; max-height:65vh; display:block;">
            <source src="${obra.video_url}" type="video/mp4">
            Tu navegador no soporta video HTML5.
          </video>
        </div>
        <div style="display:flex; justify-content:space-between; align-items:center; margin-top:8px; font-size:12px; color:#94A3B8; flex-wrap:wrap; gap:8px;">
          <span>📡 Telemetría activa: el avance se almacena de forma instantánea.</span>
          <div style="display:flex; align-items:center; gap:10px;">
            ${segundoPrevio > 0 ? `<span style="color:#F2C230;">Reanudado desde el segundo ${segundoPrevio}</span>` : ''}
            <button type="button" class="btn btn--outline" style="padding:5px 12px; font-size:12px;" onclick="cerrarVideo(); abrirModalResenasObra(${obra.id_obra});">⭐ Ver Reseñas</button>
          </div>
        </div>
      `;

      const player = document.getElementById('active-video-player');
      if (player && player.tagName === 'VIDEO') {
        player.addEventListener('loadedmetadata', () => {
          if (segundoPrevio > 0 && segundoPrevio < player.duration - 5) {
            player.currentTime = segundoPrevio;
          }
        });

        player.addEventListener('timeupdate', () => {
          const seg = Math.floor(player.currentTime);
          progresosVideo[idObra] = seg;
          try {
            localStorage.setItem('teatro_progresos', JSON.stringify(progresosVideo));
          } catch (e) { }
        });

        player.addEventListener('ended', () => {
          progresosVideo[idObra] = 0;
          try {
            localStorage.setItem('teatro_progresos', JSON.stringify(progresosVideo));
          } catch (e) { }
        });
      }
    }
  }

  if (modal) modal.classList.remove('is-hidden');
}

function cerrarModal() { cerrarVideo(); }

function cerrarVideo() {
  const modal = document.getElementById('video-modal');
  const player = document.getElementById('active-video-player');
  if (player && player.tagName === 'VIDEO') player.pause();
  if (player && player.tagName === 'IFRAME') player.src = '';
  if (modal) modal.classList.add('is-hidden');
  renderizarCatalogo();
}

let planPendienteMembresia = null;

const PLANES_DETALLE = {
  1: { id: 1, nombre: 'Platea Estudiantil', precio: '99 BOB / mes', badge: 'Comunidad Estudiantil' },
  2: { id: 2, nombre: 'Plan Anual', precio: '549 BOB / año', badge: 'Membresía Recomendada' },
  3: { id: 3, nombre: 'Pase Función PPV', precio: '59 BOB / 24 hrs', badge: 'Pase Por Evento' }
};

function suscribirse(idPlan) {
  const plan = PLANES_DETALLE[idPlan] || { id: idPlan, nombre: 'Membresía Teatral', precio: 'BOB' };

  // REGLA: Los usuarios no estudiantes (ej. correo @gmail.com) no pueden adquirir Platea Estudiantil
  if (idPlan === 1 || plan.nombre === 'Platea Estudiantil') {
    const emailNorm = (usuarioActual?.email || '').trim().toLowerCase();
    if (usuarioActual && (!emailNorm.endsWith('@ucb.edu.bo') || emailNorm.endsWith('@gmail.com'))) {
      mostrarNotificacion(
        'Plan Exclusivo para Estudiantes UCB',
        '🚫 La Platea Estudiantil está reservada exclusivamente para estudiantes con correo institucional @ucb.edu.bo. No está habilitada para correos @gmail.com.'
      );
      return;
    }
  }

  const tieneSesion = usuarioActual && usuarioActual.id_usuario > 0 && usuarioActual.rol !== 'invitado';

  if (!tieneSesion) {
    planPendienteMembresia = plan;
    lanzarAlertaSesionRequeridaMembresia(plan);
    return;
  }


  const caducidadInfo = typeof calcularCaducidadPlan === 'function' ? calcularCaducidadPlan(plan.nombre) : null;
  usuarioActual.plan = plan.nombre;
  usuarioActual.tipo_membresia = plan.nombre;
  usuarioActual.tiene_membresia_vigente = true;
  if (caducidadInfo) {
    usuarioActual.fecha_inicio_membresia = caducidadInfo.fechaInicioIso;
    usuarioActual.fecha_fin_membresia = caducidadInfo.fechaFinIso;
  }
  localStorage.setItem('teatro_usuario', JSON.stringify(usuarioActual));

  const usuarios = obtenerTablaUsuarios();
  const idx = usuarios.findIndex(u => u.id_usuario === usuarioActual.id_usuario);
  if (idx !== -1) {
    usuarios[idx].plan = plan.nombre;
    usuarios[idx].tipo_membresia = plan.nombre;
    usuarios[idx].tiene_membresia_vigente = true;
    if (caducidadInfo) {
      usuarios[idx].fecha_inicio_membresia = caducidadInfo.fechaInicioIso;
      usuarios[idx].fecha_fin_membresia = caducidadInfo.fechaFinIso;
    }
    localStorage.setItem('teatro_usuarios_db_v6', JSON.stringify(usuarios));
  }

  aplicarEstadoSesion(false);
  mostrarNotificacion('¡Membresía Activada!', `Has activado exitosamente el plan ${plan.nombre} para tu cuenta.`);


  if (obraPendienteReserva) {
    const ob = obraPendienteReserva;
    obraPendienteReserva = null;
    setTimeout(() => {
      iniciarReservaPlaza(ob.id_obra);
    }, 800);
  }
}

function lanzarAlertaSesionRequeridaMembresia(plan) {
  const modal = document.getElementById('alert-membresia-login-modal');
  const planEl = document.getElementById('alert-membresia-nombre-plan');
  const descEl = document.getElementById('alert-membresia-desc');

  if (planEl) planEl.textContent = `${plan.nombre} (${plan.precio})`;
  if (descEl) descEl.textContent = `Para seleccionar y activar la membresía "${plan.nombre}", es necesario que ingreses con tu sesión de usuario institucional o personal.`;

  if (modal) modal.classList.remove('is-hidden');
}

function cerrarAlertMembresiaModal() {
  const modal = document.getElementById('alert-membresia-login-modal');
  if (modal) modal.classList.add('is-hidden');
}

function procederALoginDesdeMembresia() {
  cerrarAlertMembresiaModal();
  abrirModalLoginConPlan(planPendienteMembresia);
}

function procederARegistroDesdeMembresia() {
  cerrarAlertMembresiaModal();
  abrirModalLoginConPlan(planPendienteMembresia);
  cambiarAuthTab('register');
}

function abrirModalLoginConPlan(plan) {
  const m = document.getElementById('login-modal');
  const alertBanner = document.getElementById('login-membership-alert');
  const planNameSpan = document.getElementById('alert-membership-plan-name');
  const regAlertBanner = document.getElementById('register-membership-alert');
  const regPlanNameSpan = document.getElementById('alert-reg-membership-plan-name');

  if (plan) {
    if (planNameSpan) planNameSpan.textContent = `${plan.nombre} (${plan.precio})`;
    if (alertBanner) alertBanner.style.display = 'block';
    if (regPlanNameSpan) regPlanNameSpan.textContent = `${plan.nombre} (${plan.precio})`;
    if (regAlertBanner) regAlertBanner.style.display = 'block';
  }

  if (m) m.classList.remove('is-hidden');

  setTimeout(() => {
    const emailInput = document.getElementById('login-email');
    if (emailInput) emailInput.focus();
  }, 100);
}

function toggleTheme() {
  const actual = document.documentElement.getAttribute('data-theme') || 'dark';
  const nuevo = actual === 'dark' ? 'light' : 'dark';
  aplicarTema(nuevo);
}

function aplicarTema(tema) {
  document.documentElement.setAttribute('data-theme', tema);
  localStorage.setItem('teatro_theme', tema);

  const body = document.body;
  const themeBtn = document.getElementById('theme-btn');

  if (tema === 'light') {
    if (body) {
      body.classList.remove('dark-cinema');
      body.classList.add('light-cinema');
    }
    if (themeBtn) {
      themeBtn.setAttribute('title', 'Cambiar a modo oscuro');
      themeBtn.setAttribute('aria-label', 'Cambiar a modo oscuro');
      themeBtn.innerHTML = `
        <svg id="i-sun" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <circle cx="12" cy="12" r="5"></circle>
          <line x1="12" y1="1" x2="12" y2="3"></line>
          <line x1="12" y1="21" x2="12" y2="23"></line>
          <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line>
          <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line>
          <line x1="1" y1="12" x2="3" y2="12"></line>
          <line x1="21" y1="12" x2="23" y2="12"></line>
          <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line>
          <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>
        </svg>
      `;
    }
  } else {
    if (body) {
      body.classList.remove('light-cinema');
      body.classList.add('dark-cinema');
    }
    if (themeBtn) {
      themeBtn.setAttribute('title', 'Cambiar a modo claro');
      themeBtn.setAttribute('aria-label', 'Cambiar a modo claro');
      themeBtn.innerHTML = `
        <svg id="i-moon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
        </svg>
      `;
    }
  }
}

const temaGuardado = localStorage.getItem('teatro_theme') || 'dark';
aplicarTema(temaGuardado);

function cargarDatos() {
  mostrarNotificacion('Sincronizando Catálogo', 'Actualizando cartelera desde la capa de persistencia...');
  setTimeout(() => {
    renderizarCatalogo();
    if (typeof renderizarCalendario === 'function') {
      renderizarCalendario();
    }
    mostrarNotificacion('Catálogo al Día', 'Todas las producciones teatrales sincronizadas.');
  }, 400);
}

/* Objeto arreglo de funciones programadas en cartelera con fechas, horarios y salas */
const FUNCIONES_CALENDARIO_INICIALES = [
  {
    id_funcion: 1,
    id_obra: 1,
    titulo: 'Antígona en los Andes',
    categoria: 'drama',
    categoriaNombre: 'Drama',
    fecha: '2026-11-28',
    hora: '19:30',
    fecha_texto: 'Viernes 28 de Noviembre de 2026',
    horario_texto: '19:30 hrs',
    sala: 'Teatro Michael Donahue UCB · Sala Principal',
    ciudad: 'La Paz',
    aforo_disponible: 42,
    precio_referencia: 'Incluido en Membresía'
  },
  {
    id_funcion: 2,
    id_obra: 1,
    titulo: 'Antígona en los Andes',
    categoria: 'drama',
    categoriaNombre: 'Drama',
    fecha: '2026-11-29',
    hora: '20:00',
    fecha_texto: 'Sábado 29 de Noviembre de 2026',
    horario_texto: '20:00 hrs',
    sala: 'Teatro Michael Donahue UCB · Sala Principal',
    ciudad: 'La Paz',
    aforo_disponible: 28,
    precio_referencia: 'Incluido en Membresía'
  },
  {
    id_funcion: 3,
    id_obra: 2,
    titulo: 'El Médico a Palos',
    categoria: 'comedia',
    categoriaNombre: 'Comedia',
    fecha: '2026-11-30',
    hora: '18:00',
    fecha_texto: 'Domingo 30 de Noviembre de 2026',
    horario_texto: '18:00 hrs',
    sala: 'Teatro Municipal Alberto Saavedra Pérez',
    ciudad: 'La Paz',
    aforo_disponible: 65,
    precio_referencia: 'Incluido en Membresía'
  },
  {
    id_funcion: 4,
    id_obra: 2,
    titulo: 'El Médico a Palos',
    categoria: 'comedia',
    categoriaNombre: 'Comedia',
    fecha: '2026-12-04',
    hora: '19:00',
    fecha_texto: 'Jueves 4 de Diciembre de 2026',
    horario_texto: '19:00 hrs',
    sala: 'Teatro Municipal Alberto Saavedra Pérez',
    ciudad: 'La Paz',
    aforo_disponible: 50,
    precio_referencia: 'Incluido en Membresía'
  },
  {
    id_funcion: 5,
    id_obra: 3,
    titulo: 'Voces del Altiplano',
    categoria: 'musical',
    categoriaNombre: 'Musical',
    fecha: '2026-12-06',
    hora: '20:30',
    fecha_texto: 'Sábado 6 de Diciembre de 2026',
    horario_texto: '20:30 hrs',
    sala: 'Centro Sinfónico Nacional La Paz',
    ciudad: 'La Paz',
    aforo_disponible: 80,
    precio_referencia: 'Incluido en Membresía'
  },
  {
    id_funcion: 6,
    id_obra: 4,
    titulo: 'La Casa de Bernarda Alba',
    categoria: 'drama',
    categoriaNombre: 'Drama',
    fecha: '2026-12-07',
    hora: '19:00',
    fecha_texto: 'Domingo 7 de Diciembre de 2026',
    horario_texto: '19:00 hrs',
    sala: 'Teatro Doña Albina',
    ciudad: 'La Paz',
    aforo_disponible: 35,
    precio_referencia: 'Incluido en Membresía'
  },
  {
    id_funcion: 7,
    id_obra: 5,
    titulo: 'Sueño de una Noche de Verano',
    categoria: 'comedia',
    categoriaNombre: 'Comedia',
    fecha: '2026-12-10',
    hora: '18:30',
    fecha_texto: 'Miércoles 10 de Diciembre de 2026',
    horario_texto: '18:30 hrs',
    sala: 'Teatro Michael Donahue UCB',
    ciudad: 'La Paz',
    aforo_disponible: 55,
    precio_referencia: 'Incluido en Membresía'
  },
  {
    id_funcion: 8,
    id_obra: 6,
    titulo: 'Hamlet: Príncipe de Dinamarca',
    categoria: 'clasico',
    categoriaNombre: 'Clásico',
    fecha: '2026-12-12',
    hora: '20:00',
    fecha_texto: 'Viernes 12 de Diciembre de 2026',
    horario_texto: '20:00 hrs',
    sala: 'Teatro Municipal de La Paz',
    ciudad: 'La Paz',
    aforo_disponible: 70,
    precio_referencia: 'Incluido en Membresía'
  },
  {
    id_funcion: 9,
    id_obra: 7,
    titulo: 'Los Miserables en Concierto',
    categoria: 'musical',
    categoriaNombre: 'Musical',
    fecha: '2026-12-13',
    hora: '19:00',
    fecha_texto: 'Sábado 13 de Diciembre de 2026',
    horario_texto: '19:00 hrs',
    sala: 'Campo Ferial Chuquiago Marka',
    ciudad: 'La Paz',
    aforo_disponible: 120,
    precio_referencia: 'Incluido en Membresía'
  },
  {
    id_funcion: 10,
    id_obra: 8,
    titulo: 'Cosas de la Vida y Otros Enredos',
    categoria: 'stand-up',
    categoriaNombre: 'Stand-Up',
    fecha: '2026-12-14',
    hora: '18:00',
    fecha_texto: 'Domingo 14 de Diciembre de 2026',
    horario_texto: '18:00 hrs',
    sala: 'Café Magic La Paz',
    ciudad: 'La Paz',
    aforo_disponible: 40,
    precio_referencia: 'Incluido en Membresía'
  }
];

let FUNCIONES_CALENDARIO = [...FUNCIONES_CALENDARIO_INICIALES];
let mesCalendarioActual = 10;
let anioCalendarioActual = 2026;
let vistaCalendarioActual = 'mes';
let filtroCalendarioActual = 'todos';

const RESERVAS_SEMILLA = [
  {
    id_reserva: 1,
    id_usuario: 2,
    usuario_nombre: 'Antonio Vargas',
    usuario_email: 'antonio.vargas@ucb.edu.bo',
    asistente_nombre: 'Antonio Vargas',
    asistente_email: 'antonio.vargas@ucb.edu.bo',
    tipo_asistente: 'universitario_ucb',
    es_estudiante_ucb: true,
    precio_final: 25.00,
    id_obra: 1,
    obra: 'Antígona en los Andes',
    codigo: 'RES-UCB-2026-A101',
    butaca: 'Platea Central F-12',
    funcion: 'Viernes 28 de Noviembre · 19:30 hrs',
    fecha_iso: '2026-11-28',
    sala: 'Teatro Michael Donahue UCB · Sala Principal',
    confirmacion_asistencia: 'confirmada',
    estado: 'confirmada',
    fecha_creacion: '2026-11-20T10:00:00Z'
  },
  {
    id_reserva: 2,
    id_usuario: 3,
    usuario_nombre: 'Andy Burgoa',
    usuario_email: 'andy.burgoa@ucb.edu.bo',
    asistente_nombre: 'Andy Burgoa',
    asistente_email: 'andy.burgoa@ucb.edu.bo',
    tipo_asistente: 'universitario_ucb',
    es_estudiante_ucb: true,
    precio_final: 25.00,
    id_obra: 2,
    obra: 'El Médico a Palos',
    codigo: 'RES-UCB-2026-B202',
    butaca: 'Platea Baja C-08',
    funcion: 'Domingo 30 de Noviembre · 18:00 hrs',
    fecha_iso: '2026-11-30',
    sala: 'Teatro Municipal Alberto Saavedra Pérez',
    confirmacion_asistencia: 'confirmada',
    estado: 'confirmada',
    fecha_creacion: '2026-11-21T11:00:00Z'
  },
  {
    id_reserva: 3,
    id_usuario: 1,
    usuario_nombre: 'Director Escénico Teatro UCB',
    usuario_email: 'direc.teatro1@gmail.com',
    asistente_nombre: 'Director Escénico Teatro UCB',
    asistente_email: 'direc.teatro1@gmail.com',
    tipo_asistente: 'regular_registrado',
    es_estudiante_ucb: false,
    precio_final: 50.00,
    id_obra: 4,
    obra: 'La Casa de Bernarda Alba',
    codigo: 'RES-UCB-2026-DIR1',
    butaca: 'Palco Oficial P-01',
    funcion: 'Domingo 7 de Diciembre · 19:00 hrs',
    fecha_iso: '2026-12-07',
    sala: 'Teatro Doña Albina',
    confirmacion_asistencia: 'confirmada',
    estado: 'confirmada',
    fecha_creacion: '2026-11-22T14:00:00Z'
  }
];

function obtenerTablaReservas() {
  try {
    const raw = localStorage.getItem('teatro_reservas_db');
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) return parsed;
    }
  } catch (e) { }
  localStorage.setItem('teatro_reservas_db', JSON.stringify(RESERVAS_SEMILLA));
  return RESERVAS_SEMILLA;
}

function obtenerReservasUsuarioActual() {
  if (!usuarioActual) return [];
  const todas = obtenerTablaReservas();
  return todas.filter(r => r.id_usuario === usuarioActual.id_usuario || (usuarioActual.email && r.usuario_email && r.usuario_email.toLowerCase() === usuarioActual.email.toLowerCase()));
}

function cambiarVistaCalendario(vista) {
  vistaCalendarioActual = vista;
  const btnMes = document.getElementById('btn-vista-mes');
  const btnLista = document.getElementById('btn-vista-lista');
  const wrapMes = document.getElementById('calendario-vista-mes-wrapper');
  const wrapLista = document.getElementById('calendario-vista-lista-wrapper');

  if (vista === 'mes') {
    if (btnMes) { btnMes.className = 'btn btn--gold'; }
    if (btnLista) { btnLista.className = 'btn btn--outline'; }
    if (wrapMes) wrapMes.style.display = 'block';
    if (wrapLista) wrapLista.style.display = 'none';
  } else {
    if (btnMes) { btnMes.className = 'btn btn--outline'; }
    if (btnLista) { btnLista.className = 'btn btn--gold'; }
    if (wrapMes) wrapMes.style.display = 'none';
    if (wrapLista) wrapLista.style.display = 'block';
  }
  renderizarCalendario();
}

function cambiarMesCalendario(delta) {
  mesCalendarioActual += delta;
  if (mesCalendarioActual < 10) {
    mesCalendarioActual = 10;
    mostrarNotificacion('Calendario de Temporada', 'Mostrando la cartelera de Noviembre 2026.');
  } else if (mesCalendarioActual > 11) {
    mesCalendarioActual = 11;
    mostrarNotificacion('Calendario de Temporada', 'Mostrando la cartelera de Diciembre 2026.');
  }
  renderizarCalendario();
}

function filtrarFuncionesCalendario(filtro) {
  filtroCalendarioActual = filtro;
  document.querySelectorAll('.calendario-header-bar .chip').forEach(c => {
    c.classList.remove('is-active');
  });
  const idChip = filtro === 'todos' ? 'chip-cal-todos' :
    filtro === 'solo_reservas' ? 'chip-cal-reservas' :
      ('chip-cal-' + filtro);
  const activeChip = document.getElementById(idChip);
  if (activeChip) activeChip.classList.add('is-active');
  renderizarCalendario();
}

function renderizarCalendario() {
  const banner = document.getElementById('calendario-reservas-banner');
  const mesLabel = document.getElementById('calendario-mes-label');
  const gridCells = document.getElementById('calendario-grid-cells');
  const listaCont = document.getElementById('funciones-lista-container');

  if (!banner || !gridCells || !listaCont) return;

  const nombresMeses = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'];
  if (mesLabel) {
    mesLabel.textContent = `${nombresMeses[mesCalendarioActual]} ${anioCalendarioActual}`;
  }

  const reservasUsuario = obtenerReservasUsuarioActual();


  if (usuarioActual && reservasUsuario.length > 0) {
    banner.innerHTML = `
      <div class="calendario-reservas-box animate__animated animate__fadeInUp">
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px; margin-bottom:12px; border-bottom:1px solid rgba(242,194,48,0.3); padding-bottom:10px;">
          <div style="display:flex; align-items:center; gap:10px;">
            <span style="font-size:24px;">🎟️</span>
            <div>
              <h3 style="margin:0; font-size:1.25rem; color:#F8FAFC; font-weight:800; letter-spacing:-0.3px;">
                Tus Obras Reservadas en este Calendario
              </h3>
              <p style="margin:2px 0 0; font-size:12.5px; color:#CBD5E1;">
                Titular: <strong style="color:var(--color-ucb-dorado);">${usuarioActual.nombre}</strong> (${usuarioActual.plan || 'Membresía Vigente'})
              </p>
            </div>
          </div>
          <span class="badge badge--gold" style="font-size:11px; font-weight:700;">
            ${reservasUsuario.length} ${reservasUsuario.length === 1 ? 'PLAZA RESERVADA' : 'PLAZAS RESERVADAS'}
          </span>
        </div>

        <div class="calendario-reservas-cards-grid">
          ${reservasUsuario.map(r => {
      const obraObj = OBRAS.find(o => o.id_obra === r.id_obra || o.titulo.toLowerCase() === r.obra.toLowerCase()) || {};
      const poster = obraObj.poster_url || 'assets/images/placeholder-poster.svg';
      return `
              <div class="calendario-reserva-card card-lift-hover">
                <div style="display:flex; gap:12px; align-items:flex-start;">
                  <img src="${poster}" alt="${r.obra}" onclick="abrirModalResenasObra(${obraObj.id_obra || r.id_obra || 0})" title="Ver reseñas de ${r.obra}" style="width:55px; height:80px; object-fit:cover; border-radius:6px; border:1px solid rgba(255,255,255,0.15); cursor:pointer;">
                  <div style="flex:1;">
                    <span style="background:var(--color-ucb-dorado); color:#0B1020; font-size:10px; font-weight:800; padding:2px 6px; border-radius:4px; text-transform:uppercase;">
                      RESERVA CONFIRMADA
                    </span>
                    <h4 onclick="abrirModalResenasObra(${obraObj.id_obra || r.id_obra || 0})" title="Ver reseñas de ${r.obra}" style="margin:6px 0 3px; font-size:1.05rem; color:#F8FAFC; font-weight:700; cursor:pointer;">${r.obra}</h4>
                    <div style="font-size:12.5px; color:var(--color-ucb-dorado); font-weight:600; margin-bottom:2px;">
                      📅 ${r.funcion}
                    </div>
                    <div style="font-size:12px; color:#CBD5E1;">
                      💺 Butaca: <strong>${r.butaca}</strong>
                    </div>
                    <div style="font-size:11px; color:#94A3B8; font-family:'JetBrains Mono',monospace; margin-top:4px;">
                      Ticket: ${r.codigo}
                    </div>
                  </div>
                </div>
                <div style="display:flex; gap:8px; margin-top:12px;">
                  <button type="button" class="btn btn--outline" style="flex:1; padding:7px 10px; font-size:12px; justify-content:center;" onclick="abrirBoletoDesdeCalendario('${r.codigo}')">
                    Ver Boleto Digital ➔
                  </button>
                  <button type="button" class="btn btn--outline" style="flex:0 0 auto; padding:7px 10px; font-size:12px; justify-content:center;" onclick="abrirModalResenasObra(${obraObj.id_obra || r.id_obra || 0})" title="Ver reseñas de ${r.obra}">
                    ⭐ Reseñas
                  </button>
                </div>
              </div>
            `;
    }).join('')}
        </div>
      </div>
    `;
  } else if (usuarioActual) {
    banner.innerHTML = `
      <div style="background:rgba(255,255,255,0.02); border:1px dashed rgba(255,255,255,0.15); border-radius:14px; padding:18px 22px; margin-bottom:2rem; display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:14px;">
        <div style="display:flex; align-items:center; gap:12px;">
          <span style="font-size:26px;">🎭</span>
          <div>
            <strong style="color:#F8FAFC; font-size:14.5px; display:block;">Hola, ${usuarioActual.nombre.split('—')[0].trim()}</strong>
            <span style="color:#94A3B8; font-size:13px;">Aún no tienes funciones reservadas. Selecciona una obra del calendario o del catálogo para reservar tu butaca preferencial.</span>
          </div>
        </div>
        <button type="button" class="btn btn--gold" style="padding:9px 18px; font-size:13px;" onclick="navegarAPantalla('catalogo')">
          Explorar Catálogo ➔
        </button>
      </div>
    `;
  } else {
    banner.innerHTML = `
      <div style="background:rgba(0,82,137,0.12); border:1px solid rgba(0,181,216,0.3); border-radius:14px; padding:18px 22px; margin-bottom:2rem; display:flex; align-items:center; gap:12px;">
        <span style="font-size:24px;">🔑</span>
        <span style="color:#CBD5E1; font-size:13.5px;">
          Inicia sesión con tu cuenta para visualizar de forma destacada cuándo se efectúa la obra que reservaste y gestionar tus butacas.
        </span>
      </div>
    `;
  }


  const primerDiaSemana = new Date(anioCalendarioActual, mesCalendarioActual, 1).getDay();

  const diaInicioLunes = (primerDiaSemana + 6) % 7;
  const diasEnMes = new Date(anioCalendarioActual, mesCalendarioActual + 1, 0).getDate();
  const diasEnMesAnterior = new Date(anioCalendarioActual, mesCalendarioActual, 0).getDate();

  let celdasHtml = '';


  for (let i = diaInicioLunes - 1; i >= 0; i--) {
    const diaNum = diasEnMesAnterior - i;
    celdasHtml += `
      <div class="dia-celda dia-celda--fuera-mes">
        <span class="dia-celda-num">${diaNum}</span>
      </div>
    `;
  }


  for (let d = 1; d <= diasEnMes; d++) {
    const diaStr = String(d).padStart(2, '0');
    const mesStr = String(mesCalendarioActual + 1).padStart(2, '0');
    const fechaIso = `${anioCalendarioActual}-${mesStr}-${diaStr}`;


    const fnsDia = FUNCIONES_CALENDARIO.filter(f => f.fecha === fechaIso);


    let tieneReservaUsuario = false;
    let reservaDelDia = null;
    let fnReservada = null;

    if (reservasUsuario.length > 0 && fnsDia.length > 0) {
      for (const fn of fnsDia) {
        const res = reservasUsuario.find(r =>
          (r.id_obra && r.id_obra === fn.id_obra) ||
          (r.obra && fn.titulo && r.obra.toLowerCase().includes(fn.titulo.toLowerCase())) ||
          (r.fecha_iso && r.fecha_iso.startsWith(fechaIso))
        );
        if (res) {
          tieneReservaUsuario = true;
          reservaDelDia = res;
          fnReservada = fn;
          break;
        }
      }
    }

    const claseReserva = tieneReservaUsuario ? 'tiene-reserva-usuario animate__animated animate__pulse' : '';
    const claseFuncion = fnsDia.length > 0 ? 'tiene-funcion' : '';

    celdasHtml += `
      <div class="dia-celda ${claseFuncion} ${claseReserva}">
        <div class="dia-celda-num">
          <span>${d}</span>
          ${tieneReservaUsuario ? '<span style="font-size:14px;" title="¡Tienes una reserva para esta fecha!">🎟️</span>' : ''}
        </div>

        ${tieneReservaUsuario ? `
          <span class="dia-badge-reserva">★ TU RESERVA</span>
          <div style="font-size:10px; color:var(--color-ucb-dorado); font-weight:800; margin-bottom:4px;">
            💺 ${reservaDelDia.butaca}
          </div>
        ` : ''}

        ${fnsDia.map(fn => {
      const esLaReservada = tieneReservaUsuario && fnReservada && fnReservada.id_funcion === fn.id_funcion;
      return `
            <div class="dia-obra-item ${esLaReservada ? 'is-user-booked' : ''}" 
                 onclick="seleccionarFuncionDesdeCalendario(${fn.id_funcion})"
                 title="${fn.titulo} (${fn.hora}) · ${fn.sala}">
              <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:4px;">
                <strong>${fn.titulo}</strong>
                <button type="button" onclick="event.stopPropagation(); abrirModalResenasObra(${fn.id_obra})" title="Ver reseñas de ${fn.titulo}" style="background:rgba(242,194,48,0.18); border:1px solid rgba(242,194,48,0.45); color:#F2C230; border-radius:4px; font-size:10px; padding:1px 5px; cursor:pointer; line-height:1.2; flex-shrink:0;">⭐</button>
              </div>
              <div style="font-size:10px; color:${esLaReservada ? 'var(--color-ucb-dorado)' : '#94A3B8'}; display:flex; justify-content:space-between;">
                <span>⏰ ${fn.hora}</span>
                <span>${fn.categoriaNombre}</span>
              </div>
            </div>
          `;
    }).join('')}
      </div>
    `;
  }


  const totalCeldasActuales = diaInicioLunes + diasEnMes;
  const celdasFaltantes = (7 - (totalCeldasActuales % 7)) % 7;
  for (let post = 1; post <= celdasFaltantes; post++) {
    celdasHtml += `
      <div class="dia-celda dia-celda--fuera-mes">
        <span class="dia-celda-num">${post}</span>
      </div>
    `;
  }

  gridCells.innerHTML = celdasHtml;


  let fnsFiltradas = [...FUNCIONES_CALENDARIO];

  if (filtroCalendarioActual === 'solo_reservas') {
    fnsFiltradas = fnsFiltradas.filter(fn => {
      return reservasUsuario.some(r =>
        (r.id_obra && r.id_obra === fn.id_obra) ||
        (r.obra && fn.titulo && r.obra.toLowerCase().includes(fn.titulo.toLowerCase())) ||
        (r.fecha_iso && r.fecha_iso.startsWith(fn.fecha))
      );
    });
  } else if (filtroCalendarioActual !== 'todos') {
    fnsFiltradas = fnsFiltradas.filter(fn => fn.categoria === filtroCalendarioActual);
  }

  if (fnsFiltradas.length === 0) {
    listaCont.innerHTML = `
      <div style="text-align:center; padding:3rem; background:rgba(255,255,255,0.02); border-radius:14px; border:1px dashed rgba(255,255,255,0.1);">
        <span style="font-size:40px; display:block; margin-bottom:12px;">📅</span>
        <h3 style="color:#F8FAFC; margin:0 0 6px;">No se encontraron funciones para este filtro</h3>
        <p style="color:#94A3B8; font-size:13px; margin:0 0 16px;">Prueba seleccionando "Todas las Obras" o cambiando de mes.</p>
        <button type="button" class="btn btn--outline" onclick="filtrarFuncionesCalendario('todos')">Ver Todo el Calendario</button>
      </div>
    `;
    return;
  }

  listaCont.innerHTML = fnsFiltradas.map(fn => {
    const obraObj = OBRAS.find(o => o.id_obra === fn.id_obra || o.titulo.toLowerCase() === fn.titulo.toLowerCase()) || {};
    const poster = obraObj.poster_url || 'assets/images/placeholder-poster.svg';


    const reservaUser = reservasUsuario.find(r =>
      (r.id_obra && r.id_obra === fn.id_obra) ||
      (r.obra && fn.titulo && r.obra.toLowerCase().includes(fn.titulo.toLowerCase())) ||
      (r.fecha_iso && r.fecha_iso.startsWith(fn.fecha))
    );

    const isReserved = !!reservaUser;
    const mesAbrev = fn.fecha_texto.includes('Noviembre') ? 'NOV' : 'DIC';
    const diaNum = fn.fecha.split('-')[2];

    return `
      <article class="funcion-card card-lift-hover ${isReserved ? 'is-user-reserved' : ''}">
        <div class="funcion-fecha-box">
          <div class="mes">${mesAbrev} 2026</div>
          <div class="dia">${diaNum}</div>
          <div class="hora">⏰ ${fn.hora} HRS</div>
        </div>

        <div style="display:flex; gap:16px; align-items:center;">
          <img src="${poster}" alt="${fn.titulo}" onclick="abrirModalResenasObra(${fn.id_obra})" title="Ver reseñas de ${fn.titulo}" style="width:68px; height:98px; object-fit:cover; border-radius:8px; border:1px solid rgba(255,255,255,0.15); cursor:pointer;">
          <div>
            ${isReserved ? `
              <div style="background:rgba(242,194,48,0.2); border:1px solid var(--color-ucb-dorado); border-radius:6px; padding:3px 10px; margin-bottom:6px; display:inline-flex; align-items:center; gap:6px;">
                <span>🎟️</span>
                <strong style="color:var(--color-ucb-dorado); font-size:11.5px; text-transform:uppercase;">
                  TU PLAZA RESERVADA · Butaca: ${reservaUser.butaca}
                </strong>
              </div>
            ` : ''}
            <div style="display:flex; gap:10px; align-items:center; color:#94A3B8; font-size:12px; margin-bottom:4px; font-family:'JetBrains Mono',monospace;">
              <span class="badge" style="background:#005289; color:#F2C230; font-size:11px; padding:2px 8px;">${fn.categoriaNombre}</span>
              <span>📍 ${fn.sala}</span>
            </div>
            <h3 onclick="abrirModalResenasObra(${fn.id_obra})" title="Ver reseñas de ${fn.titulo}" style="margin:0 0 4px; font-size:1.3rem; color:#F8FAFC; font-weight:800; cursor:pointer;">${fn.titulo}</h3>
            <p style="margin:0; color:#CBD5E1; font-size:13px;">
              ${obraObj.director ? `Dir. ${obraObj.director}` : ''} ${obraObj.duracion_min ? `· ${obraObj.duracion_min} min` : ''} · Clasificación: ${obraObj.clasificacion || 'TP'}
            </p>
          </div>
        </div>

        <div style="display:flex; flex-direction:column; gap:8px; align-items:flex-end; justify-content:center;">
          <div style="display:flex; gap:8px; align-items:center; flex-wrap:wrap; justify-content:flex-end;">
            <button type="button" class="btn btn--outline" style="padding:10px 14px; font-size:13px; font-weight:600;" onclick="abrirModalResenasObra(${fn.id_obra})" title="Ver reseñas y calificaciones de ${fn.titulo}">
              ⭐ Reseñas
            </button>
            ${isReserved ? `
              <button type="button" class="btn btn--gold" style="padding:10px 18px; font-size:13px; font-weight:700;" onclick="abrirBoletoDesdeCalendario('${reservaUser.codigo}')">
                Ver Boleto Digital ➔
              </button>
            ` : `
              <button type="button" class="btn btn-auth-submit" style="padding:10px 18px; font-size:13px; font-weight:700;" onclick="iniciarReservaDesdeCalendario(${fn.id_obra})">
                🎟️ Reservar Plaza
              </button>
            `}
          </div>
          ${isReserved ? `
            <span style="font-size:11px; color:#22C55E; font-weight:700;">✓ Confirmada en BD</span>
          ` : `
            <span style="font-size:11px; color:#94A3B8;">${fn.aforo_disponible} plazas disponibles</span>
          `}
        </div>
      </article>
    `;
  }).join('');
}

function seleccionarFuncionDesdeCalendario(idFuncion) {
  const fn = FUNCIONES_CALENDARIO.find(f => f.id_funcion === idFuncion);
  if (!fn) return;

  const reservasUsuario = obtenerReservasUsuarioActual();
  const res = reservasUsuario.find(r =>
    (r.id_obra && r.id_obra === fn.id_obra) ||
    (r.obra && fn.titulo && r.obra.toLowerCase().includes(fn.titulo.toLowerCase()))
  );

  if (res) {
    abrirBoletoDesdeCalendario(res.codigo);
  } else {
    iniciarReservaDesdeCalendario(fn.id_obra);
  }
}

function iniciarReservaDesdeCalendario(idObra) {
  const obra = OBRAS.find(o => o.id_obra === idObra);
  if (!obra) return;
  seleccionarObraParaAccion(idObra);
}

function abrirBoletoDesdeCalendario(codigo) {
  const reservas = typeof obtenerTablaReservas === 'function' ? obtenerTablaReservas() : [];
  const resList = reservas.filter(r => r.codigo === codigo);
  if (resList.length > 0) {
    abrirModalTicketConfirmado(codigo, resList);
  } else {
    const resUnica = reservas.find(r => r.codigo === codigo) || reservas.find(r => r.id_usuario === usuarioActual?.id_usuario);
    if (resUnica) {
      abrirModalTicketConfirmado(resUnica.codigo || codigo, [resUnica]);
    } else {
      mostrarNotificacion('Boleto no encontrado', 'No se localizó el código de reserva solicitado');
    }
  }
}

window.addEventListener('load', () => {
  window.scrollTo(0, 0);
  document.documentElement.scrollTop = 0;
  document.body.scrollTop = 0;
  setTimeout(() => { permitirScrollUsuario = true; }, 300);
  iniciarReproduccionInstantanea();
});
