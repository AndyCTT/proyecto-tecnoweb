/* Programa: src/app/app.routes.ts | Utilidad: Módulo componente de la plataforma Teatro UCB. */
import { Routes } from '@angular/router';
import { authGuard } from './guards/auth.guard';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./pages/home/home').then(m => m.HomeComponent)
  },
  {
    path: 'catalogo',
    loadComponent: () => import('./pages/catalogo/catalogo').then(m => m.CatalogoComponent)
  },
  {
    path: 'calendario',
    loadComponent: () => import('./pages/calendario/calendario').then(m => m.CalendarioComponent)
  },
  {
    path: 'obra/:id',
    loadComponent: () => import('./pages/obra-detalle/obra-detalle').then(m => m.ObraDetalleComponent)
  },
  {
    path: 'reproductor/:id',
    loadComponent: () => import('./pages/reproductor/reproductor').then(m => m.ReproductorComponent),
    canActivate: [authGuard]
  },
  {
    path: 'suscripcion',
    loadComponent: () => import('./pages/suscripcion/suscripcion').then(m => m.SuscripcionComponent)
  },
  {
    path: 'perfil',
    loadComponent: () => import('./pages/perfil/perfil').then(m => m.PerfilComponent),
    canActivate: [authGuard]
  },
  {
    path: 'login',
    loadComponent: () => import('./pages/login/login').then(m => m.LoginComponent)
  },
  {
    path: 'register',
    loadComponent: () => import('./pages/register/register').then(m => m.RegisterComponent)
  },
  {
    path: '**',
    redirectTo: ''
  }
];
