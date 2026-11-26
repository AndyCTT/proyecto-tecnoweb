/* Programa: src/app/core/services/storage.service.js | Utilidad: Módulo componente de la plataforma Teatro UCB. */
'use strict';

const KEY_FAV  = 'teatro_av_favs';
const KEY_PROG = 'teatro_av_prog';
const KEY_THEM = 'teatro_av_theme';

export const getFavs      = ()  => JSON.parse(localStorage.getItem(KEY_FAV)  || '[]');
export const setFavs      = (f) => localStorage.setItem(KEY_FAV, JSON.stringify(f));
export const isFav        = (id) => getFavs().includes(id);
export const toggleFav    = (id) => {
  const favs = getFavs();
  const next = favs.includes(id) ? favs.filter(f => f !== id) : [...favs, id];
  setFavs(next); return next;
};

export const getProgreso  = (id)  => JSON.parse(localStorage.getItem(KEY_PROG) || '{}')[id] ?? 0;
export const setProgreso  = (id, seg) => {
  const all = JSON.parse(localStorage.getItem(KEY_PROG) || '{}');
  all[id] = seg; localStorage.setItem(KEY_PROG, JSON.stringify(all));
};
export const resetProgreso = (id) => {
  const all = JSON.parse(localStorage.getItem(KEY_PROG) || '{}');
  delete all[id]; localStorage.setItem(KEY_PROG, JSON.stringify(all));
};

export const getTheme = () => localStorage.getItem(KEY_THEM) || null;
export const setTheme = (t) => localStorage.setItem(KEY_THEM, t);
