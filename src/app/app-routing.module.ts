/* Programa: src/app/app-routing.module.ts | Utilidad: Módulo componente de la plataforma Teatro UCB. */
import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

const routes: Routes = [
  {
    path: '',
    loadChildren: () =>
      import('./features/catalogo/catalogo.module').then((m) => m.CatalogoModule),
  },
  {
    path: 'catalogo',
    loadChildren: () =>
      import('./features/catalogo/catalogo.module').then((m) => m.CatalogoModule),
  },
  {
    path: 'reproductor/:id',
    loadChildren: () =>
      import('./features/reproductor/reproductor.module').then((m) => m.ReproductorModule),
  },
  {
    path: 'suscripcion',
    loadChildren: () =>
      import('./features/suscripcion/suscripcion.module').then((m) => m.SuscripcionModule),
  },
  {
    path: 'perfil',
    loadChildren: () =>
      import('./features/perfil/perfil.module').then((m) => m.PerfilModule),
  },
  {
    path: 'auth',
    loadChildren: () =>
      import('./features/auth/auth.module').then((m) => m.AuthModule),
  },
  { path: '**', redirectTo: '' },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}
