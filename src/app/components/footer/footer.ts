/* Programa: src/app/components/footer/footer.ts | Utilidad: Módulo componente de la plataforma Teatro UCB. */
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './footer.html',
  styleUrls: ['./footer.css']
})
export class FooterComponent {
  anio = new Date().getFullYear();
}
