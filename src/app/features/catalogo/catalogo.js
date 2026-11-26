/* Programa: src/app/features/catalogo/catalogo.js | Utilidad: Módulo componente de la plataforma Teatro UCB. */
'use strict';

import * as Api     from './api.js';
import * as Storage from './storage.js';
import { OBRAS as OBRAS_DEMO, CATEGORIAS as CATS_DEMO, PLANES } from './data.js';

let OBRAS        = [];
let CATEGORIAS   = [];
let busqueda     = '';
let catActiva    = null;
let soloFavs     = false;
let obraAbierta  = null;
let origenDatos  = 'demo'; 

function aplicarTema(t) {
  document.documentElement.setAttribute('data-theme', t);
  document.body.setAttribute('data-theme', t);
  const sun  = document.getElementById('i-sun');
  const moon = document.getElementById('i-moon');
  if (sun)  sun.style.display  = t === 'dark'  ? 'block' : 'none';
  if (moon) moon.style.display = t === 'light' ? 'block' : 'none';
  const btn = document.getElementById('theme-btn');
  if (btn) btn.setAttribute('aria-label', t === 'dark' ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro');
}
function toggleTheme() {
  const curr = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
  aplicarTema(curr);
  Storage.setTheme(curr);
}
window.toggleTheme = toggleTheme;

let menuOpen = false;
function toggleMenu() {
  menuOpen = !menuOpen;
  const nav = document.getElementById('mobile-nav');
  if (!nav) return;
  nav.classList.toggle('is-open', menuOpen);
  nav.setAttribute('aria-hidden', !menuOpen);
  const btn = document.getElementById('menu-btn');
  if (btn) {
    btn.setAttribute('aria-expanded', menuOpen);
    btn.setAttribute('aria-label', menuOpen ? 'Cerrar menú' : 'Abrir menú de navegación');
  }
  document.getElementById('i-menu')?.style &&
    (document.getElementById('i-menu').style.display  = menuOpen ? 'none'  : 'block');
  document.getElementById('i-close')?.style &&
    (document.getElementById('i-close').style.display = menuOpen ? 'block' : 'none');
}
function cerrarMenu() { if (menuOpen) toggleMenu(); }
window.toggleMenu  = toggleMenu;
window.cerrarMenu  = cerrarMenu;

async function cargarDatos() {
  try {
    const [obras, cats] = await Promise.all([Api.getObras(), Api.getCategorias()]);
    OBRAS      = obras || OBRAS_DEMO;
    CATEGORIAS = cats  || CATS_DEMO;
    origenDatos = (obras && cats) ? 'api' : 'demo';
  } catch {
    OBRAS      = OBRAS_DEMO;
    CATEGORIAS = CATS_DEMO;
    origenDatos = 'demo';
  }
  renderCatalogo();
}

function renderChips() {
  const container = document.getElementById('chips');
  if (!container) return;
  container.innerHTML =
    `<button class="chip ${catActiva===null?'is-selected':''}" onclick="elegirCat(null)">Todas las obras</button>` +
    CATEGORIAS.map(c =>
      `<button class="chip ${catActiva===c.id_categoria?'is-selected':''}" onclick="elegirCat(${c.id_categoria})">${c.nombre}</button>`
    ).join('');
}
window.elegirCat = (id) => { catActiva = id; renderCatalogo(); };

function filtrar() {
  const q = busqueda.toLowerCase();
  return OBRAS.filter(o => {
    const mq = !q || o.titulo.toLowerCase().includes(q) || (o.categoria||'').toLowerCase().includes(q) || o.sinopsis.toLowerCase().includes(q);
    const mc = catActiva === null || o.id_categoria === catActiva;
    const mf = !soloFavs || Storage.isFav(o.id_obra);
    return mq && mc && mf;
  });
}

const POSTER_BG = [
  'radial-gradient(circle at 50% 55%,#79504f,#35213d 43%,#1c192e 75%)',
  'radial-gradient(circle at 55% 40%,#8d684c,#34384d 51%,#1e1b32 90%)',
  'radial-gradient(circle at 40% 40%,#4f7085,#222d49 49%,#15182a 95%)',
  'radial-gradient(circle at 50% 40%,#85617f,#3e243a 50%,#1d192b 90%)',
];

function renderCatalogo() {
  renderChips();
  const obras = filtrar();
  const countEl = document.getElementById('count-label');
  if (countEl) countEl.textContent = `${obras.length} ${obras.length===1?'obra encontrada':'obras encontradas'}`;
  const pillEl = document.getElementById('origin-pill');
  if (pillEl) {
    pillEl.textContent = origenDatos === 'api' ? '● CONECTADO A API' : '● DATOS DEMO';
    pillEl.className   = `list-head__pill ${origenDatos === 'api' ? 'pill--live' : 'pill--demo'}`;
  }
  const grid = document.getElementById('cards-grid');
  if (!grid) return;
  if (!obras.length) {
    grid.innerHTML = '<div class="msg-empty">No encontramos obras con esos filtros. Prueba con otra categoría o búsqueda.</div>';
    return;
  }
  grid.innerHTML = obras.map((o, i) => {
    const fav = Storage.isFav(o.id_obra);
    return `
    <article class="obra-card">
      <div class="obra-card__media" style="background:${POSTER_BG[i%4]}">
        <div class="obra-card__placeholder" aria-hidden="true">
          <span>UCB</span><small>EN ESCENA</small>
        </div>
        <span class="obra-card__genre">${o.categoria || ''}</span>
        <button type="button" class="obra-card__fav ${fav?'is-on':''}"
          aria-label="${fav?'Quitar de favoritos':'Agregar a favoritos'}" aria-pressed="${fav}"
          onclick="toggleFavObra(${o.id_obra})">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="${fav?'currentColor':'none'}" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
          </svg>
        </button>
      </div>
      <div class="obra-card__body">
        <div class="obra-card__meta">
          <span>${o.anio_estreno}</span><span>·</span><span>${o.duracion_min} min</span>
          ${o.es_estreno ? '<span>· <strong style="color:var(--ucb-dorado)">ESTRENO</strong></span>' : ''}
          ${o.requiere_ppv ? '<span>· <strong style="color:#e55">PPV</strong></span>' : ''}
        </div>
        <h3 class="obra-card__title">${o.titulo}</h3>
        <p class="obra-card__desc">${o.sinopsis}</p>
        <button type="button" class="obra-card__add" onclick="abrirVideo(${o.id_obra})" aria-label="Reproducir ${o.titulo}">▶</button>
      </div>
    </article>`;
  }).join('');
}

window.toggleFavObra = (id) => { Storage.toggleFav(id); renderCatalogo(); };

function abrirVideo(id) {
  obraAbierta = OBRAS.find(o => o.id_obra === id);
  if (!obraAbierta) return;
  const modal = document.getElementById('modal');
  document.getElementById('modal-title').textContent = obraAbierta.titulo;
  document.getElementById('modal-desc').textContent  = obraAbierta.sinopsis;
  const body = document.getElementById('modal-body');
  if (obraAbierta.video_url) {
    const prog = Storage.getProgreso(id);
    body.innerHTML = `
      <video id="player" class="modal-player" controls autoplay playsinline
        src="${obraAbierta.video_url}" aria-label="Reproductor de video"></video>
      <p class="modal-hint">Tu avance se guarda automáticamente en este navegador.</p>`;
    const v = document.getElementById('player');
    v.addEventListener('loadedmetadata', () => {
      if (prog && prog < v.duration - 3) v.currentTime = prog;
    });
    v.addEventListener('timeupdate', () => Storage.setProgreso(id, Math.floor(v.currentTime)));
    v.addEventListener('ended', () => Storage.resetProgreso(id));
  } else {
    body.innerHTML = `
      <div class="video-unavail">
        <span class="video-unavail__icon">▶</span>
        <h3>Video pendiente de integración</h3>
        <p>La obra todavía no tiene video_url. Se conectará cuando el backend Express proporcione el enlace.</p>
      </div>`;
  }
  modal.classList.remove('is-hidden');
  modal.setAttribute('aria-label', 'Reproductor de ' + obraAbierta.titulo);
}
window.abrirVideo = abrirVideo;

function cerrarVideo() {
  const modal = document.getElementById('modal');
  modal?.classList.add('is-hidden');
  document.getElementById('player')?.pause?.();
  obraAbierta = null;
}
window.cerrarVideo = cerrarVideo;

const PLANES_META = [
  { beneficios: ['Acceso ilimitado al archivo histórico de obras UCB', 'Streaming HD (1080p) en cualquier dispositivo', 'Descuento 50% en pases para obras en vivo', 'Coloquios y desmontajes teatrales virtuales'], destacado: false },
  { beneficios: ['Acceso ilimitado a todas las obras y estrenos', 'Streaming Ultra HD (4K) y sonido espacial', 'Transmisiones en vivo sin costo adicional', 'Descarga de dossiers pedagógicos y libretos', 'Pases dobles en el Teatro Michael Cook'], destacado: true, badge: 'Recomendado UCB' },
  { beneficios: ['Acceso a la obra durante 24 horas continuas', 'Calidad HD desde navegador o móvil', 'Acceso al conversatorio virtual post-función', 'Programa de mano digital descargable'], destacado: false },
];

function renderPlanes() {
  const grid = document.getElementById('planes-grid');
  if (!grid) return;
  grid.innerHTML = PLANES.map((p, i) => {
    const m = PLANES_META[i] || {};
    const periodo = p.duracion_dias >= 365 ? 'año' : p.duracion_dias <= 1 ? '24 hrs' : 'mes';
    return `
    <article class="plan-card ${m.destacado ? 'plan-card--featured' : ''}" aria-label="${p.nombre}">
      ${m.badge ? `<div class="plan-card__badge-wrap"><span class="plan-card__badge">${m.badge}</span></div>` : ''}
      <h3 class="plan-card__name">${p.nombre}</h3>
      <p class="plan-card__sub">${p.descripcion}</p>
      <div class="plan-card__price">
        <span class="plan-card__currency">${p.moneda}</span>
        <span class="plan-card__amount">${p.precio}</span>
        <span class="plan-card__period">/ ${periodo}</span>
      </div>
      <div class="plan-card__divider" aria-hidden="true"></div>
      <ul class="plan-card__features" aria-label="Beneficios">
        ${(m.beneficios||[]).map(b => `
          <li class="feat">
            <svg class="feat__check" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>
            <span class="feat__text">${b}</span>
          </li>`).join('')}
      </ul>
      <button type="button" class="btn ${m.destacado ? 'btn--primary' : 'btn--ghost'} btn--full"
        onclick="elegirPlan('${p.slug}')" aria-label="Suscribirme al ${p.nombre}">
        ${p.duracion_dias <= 2 ? 'Comprar Pase' : 'Comenzar Suscripción'}
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>
        </svg>
      </button>
    </article>`;
  }).join('');
}
window.elegirPlan = (slug) => alert(`Plan seleccionado: ${slug}\n(Integración con backend Express pendiente)`);

document.addEventListener('DOMContentLoaded', () => {
  
  const saved = Storage.getTheme();
  const sys   = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  aplicarTema(saved || sys);

  
  const yr = document.getElementById('year');
  if (yr) yr.textContent = new Date().getFullYear();

  
  document.getElementById('buscador')?.addEventListener('input', e => {
    busqueda = e.target.value; renderCatalogo();
  });

  
  document.getElementById('btn-favs')?.addEventListener('click', () => {
    soloFavs = !soloFavs;
    document.getElementById('btn-favs').classList.toggle('is-on', soloFavs);
    document.getElementById('btn-favs').setAttribute('aria-pressed', soloFavs);
    renderCatalogo();
  });

  
  document.getElementById('modal')?.addEventListener('click', e => {
    if (e.target === document.getElementById('modal')) cerrarVideo();
  });

  
  document.addEventListener('keydown', e => { if (e.key === 'Escape') cerrarVideo(); });

  
  renderPlanes();
  cargarDatos();
});
