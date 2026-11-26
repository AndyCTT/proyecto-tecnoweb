/* Programa: src/app/components/header/header.ts | Utilidad: Módulo componente de la plataforma Teatro UCB. */
import { Component, inject, OnInit, OnDestroy } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive],
  templateUrl: './header.html',
  styleUrls: ['./header.css']
})
export class HeaderComponent implements OnInit, OnDestroy {
  authService = inject(AuthService);
  menuAbierto = false;

  horaActual = '';
  fechaActual = '';
  private timerId: any = null;

  ngOnInit() {
    this.actualizarReloj();
    this.timerId = setInterval(() => this.actualizarReloj(), 1000);
  }

  ngOnDestroy() {
    if (this.timerId) {
      clearInterval(this.timerId);
    }
  }

  private actualizarReloj() {
    const ahora = new Date();
    const hh = String(ahora.getHours()).padStart(2, '0');
    const mm = String(ahora.getMinutes()).padStart(2, '0');
    const ss = String(ahora.getSeconds()).padStart(2, '0');
    this.horaActual = `${hh}:${mm}:${ss}`;

    const opcionesFecha: Intl.DateTimeFormatOptions = { weekday: 'short', day: 'numeric', month: 'short' };
    this.fechaActual = ahora.toLocaleDateString('es-BO', opcionesFecha).replace('.', '');
  }

  toggleMenu() {
    this.menuAbierto = !this.menuAbierto;
  }

  logout() {
    this.authService.logout();
    this.menuAbierto = false;
  }
}
