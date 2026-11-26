/* Programa: src/app/components/obra-card/obra-card.ts | Utilidad: Módulo componente de la plataforma Teatro UCB. */
import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Obra } from '../../models/obra.model';

@Component({
  selector: 'app-obra-card',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './obra-card.html',
  styleUrls: ['./obra-card.css']
})
export class ObraCardComponent {
  @Input({ required: true }) obra!: Obra;
  @Input() esFavorito = false;
  @Output() toggleFavorito = new EventEmitter<number>();
  @Output() reservarPlaza = new EventEmitter<Obra>();
  @Output() verResenas = new EventEmitter<Obra>();

  onToggle(event: Event) {
    event.stopPropagation();
    event.preventDefault();
    this.toggleFavorito.emit(this.obra.id_obra);
  }

  onReservar(event: Event) {
    event.stopPropagation();
    event.preventDefault();
    this.reservarPlaza.emit(this.obra);
  }

  onVerResenas(event: Event) {
    event.stopPropagation();
    event.preventDefault();
    this.verResenas.emit(this.obra);
  }
}
