/* Programa: src/app/pages/suscripcion/suscripcion.ts | Utilidad: Módulo componente de la plataforma Teatro UCB. */
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { HeaderComponent } from '../../components/header/header';
import { FooterComponent } from '../../components/footer/footer';

@Component({
  selector: 'app-suscripcion',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink, HeaderComponent, FooterComponent],
  templateUrl: './suscripcion.html',
  styleUrls: ['./suscripcion.css']
})
export class SuscripcionComponent {
  planSeleccionado = 'platea';
  metodoPago = 'tarjeta';
  pagoProcesado = false;
  mostrarAlertaSesion = false;
  planPendienteNombre = 'Platea Estudiantil (59 BOB / mes)';

  seleccionarPlan(planId: string, planNombre: string) {
    this.planSeleccionado = planId;
    this.planPendienteNombre = planNombre;

    
    const usuarioStr = localStorage.getItem('teatro_usuario');
    if (!usuarioStr) {
      this.mostrarAlertaSesion = true;
      return;
    }

    try {
      const u = JSON.parse(usuarioStr);
      if (!u || u.id_usuario === 0 || u.rol === 'invitado') {
        this.mostrarAlertaSesion = true;
      }
    } catch(e) {
      this.mostrarAlertaSesion = true;
    }
  }

  cerrarAlertaSesion() {
    this.mostrarAlertaSesion = false;
  }

  procesarPago() {
    const usuarioStr = localStorage.getItem('teatro_usuario');
    if (!usuarioStr) {
      this.mostrarAlertaSesion = true;
      return;
    }
    this.pagoProcesado = true;
  }
}
