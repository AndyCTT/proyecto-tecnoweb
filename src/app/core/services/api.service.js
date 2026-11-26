/* Programa: src/app/core/services/api.service.js | Utilidad: Módulo componente de la plataforma Teatro UCB. */
'use strict';

const API_BASE = 'http://localhost:3000/api';

const getToken  = ()  => localStorage.getItem('teatro_av_token');
const setToken  = (t) => localStorage.setItem('teatro_av_token', t);
const clearToken = () => localStorage.removeItem('teatro_av_token');

function headers(auth = false) {
  const h = { 'Content-Type': 'application/json', Accept: 'application/json' };
  if (auth) {
    const t = getToken();
    if (t) h['Authorization'] = `Bearer ${t}`;
  }
  return h;
}

async function req(endpoint, opts = {}) {
  const ctrl = new AbortController();
  const tid  = setTimeout(() => ctrl.abort(), 5000);
  try {
    const r = await fetch(`${API_BASE}${endpoint}`, { ...opts, signal: ctrl.signal });
    if (!r.ok) {
      const data = await r.json().catch(() => ({}));
      throw new Error(data.error || `HTTP ${r.status}`);
    }
    if (r.status === 204) return null;
    return r.json();
  } finally {
    clearTimeout(tid);
  }
}

export async function getObras(params = {}) {
  const q = new URLSearchParams(params).toString();
  return req(`/obras${q ? '?' + q : ''}`);
}
export async function getDestacadas() { return req('/obras/destacadas'); }
export async function getObraPorId(id) { return req(`/obras/${id}`); }
export async function getCategorias() { return req('/categorias'); }

export async function login(email, password) {
  const data = await req('/auth/login', {
    method: 'POST', headers: headers(), body: JSON.stringify({ email, password }),
  });
  if (data?.token) setToken(data.token);
  return data;
}
export async function registro(nombre, email, password) {
  const data = await req('/auth/registro', {
    method: 'POST', headers: headers(), body: JSON.stringify({ nombre, email, password }),
  });
  if (data?.token) setToken(data.token);
  return data;
}
export async function getMe() { return req('/auth/me', { headers: headers(true) }); }
export function logout() { clearToken(); }
export function isLoggedIn() { return !!getToken(); }

export async function getFavoritos() { return req('/favoritos', { headers: headers(true) }); }
export async function addFavorito(id_obra) {
  return req('/favoritos', { method: 'POST', headers: headers(true), body: JSON.stringify({ id_obra }) });
}
export async function removeFavorito(id_obra) {
  return req(`/favoritos/${id_obra}`, { method: 'DELETE', headers: headers(true) });
}
