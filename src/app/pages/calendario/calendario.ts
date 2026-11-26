/* Programa: src/app/pages/calendario/calendario.ts | Utilidad: Módulo componente de la plataforma Teatro UCB. */
import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { HeaderComponent } from '../../components/header/header';
import { FooterComponent } from '../../components/footer/footer';
import { AuthService } from '../../services/auth.service';
import { ObrasService } from '../../services/obras.service';
import { Obra } from '../../models/obra.model';

export interface FuncionTeatral {
  id_funcion: number;
  id_obra: number;
  titulo: string;
  categoria: string;
  categoriaNombre: string;
  fecha: string;
  hora: string;
  fecha_texto: string;
  horario_texto: string;
  sala: string;
  ciudad: string;
  aforo_disponible: number;
  precio_referencia: string;
}

export interface ReservaPlaza {
  id_reserva: number;
  id_usuario: number;
  usuario_nombre: string;
  usuario_email: string;
  id_obra: number;
  obra: string;
  codigo: string;
  butaca: string;
  funcion: string;
  fecha_iso: string;
  sala: string;
  fecha_creacion: string;
}

@Component({
  selector: 'app-calendario',
  standalone: true,
  imports: [CommonModule, RouterModule, HeaderComponent, FooterComponent],
  templateUrl: './calendario.html',
  styleUrls: ['./calendario.css']
})
export class CalendarioComponent implements OnInit {
  authService = inject(AuthService);
  obrasService = inject(ObrasService);

  obras: Obra[] = [];
  funciones: FuncionTeatral[] = [
    {
      id_funcion: 1, id_obra: 1, titulo: 'Antígona en los Andes', categoria: 'drama', categoriaNombre: 'Drama',
      fecha: '2026-11-28', hora: '19:30', fecha_texto: 'Viernes 28 de Noviembre de 2026', horario_texto: '19:30 hrs',
      sala: 'Teatro Michael Donahue UCB · Sala Principal', ciudad: 'La Paz', aforo_disponible: 42, precio_referencia: 'Incluido en Membresía'
    },
    {
      id_funcion: 2, id_obra: 1, titulo: 'Antígona en los Andes', categoria: 'drama', categoriaNombre: 'Drama',
      fecha: '2026-11-29', hora: '20:00', fecha_texto: 'Sábado 29 de Noviembre de 2026', horario_texto: '20:00 hrs',
      sala: 'Teatro Michael Donahue UCB · Sala Principal', ciudad: 'La Paz', aforo_disponible: 28, precio_referencia: 'Incluido en Membresía'
    },
    {
      id_funcion: 3, id_obra: 2, titulo: 'El Médico a Palos', categoria: 'comedia', categoriaNombre: 'Comedia',
      fecha: '2026-11-30', hora: '18:00', fecha_texto: 'Domingo 30 de Noviembre de 2026', horario_texto: '18:00 hrs',
      sala: 'Teatro Municipal Alberto Saavedra Pérez', ciudad: 'La Paz', aforo_disponible: 65, precio_referencia: 'Incluido en Membresía'
    },
    {
      id_funcion: 4, id_obra: 2, titulo: 'El Médico a Palos', categoria: 'comedia', categoriaNombre: 'Comedia',
      fecha: '2026-12-04', hora: '19:00', fecha_texto: 'Jueves 4 de Diciembre de 2026', horario_texto: '19:00 hrs',
      sala: 'Teatro Municipal Alberto Saavedra Pérez', ciudad: 'La Paz', aforo_disponible: 50, precio_referencia: 'Incluido en Membresía'
    },
    {
      id_funcion: 5, id_obra: 3, titulo: 'Voces del Altiplano', categoria: 'musical', categoriaNombre: 'Musical',
      fecha: '2026-12-06', hora: '20:30', fecha_texto: 'Sábado 6 de Diciembre de 2026', horario_texto: '20:30 hrs',
      sala: 'Centro Sinfónico Nacional La Paz', ciudad: 'La Paz', aforo_disponible: 80, precio_referencia: 'Incluido en Membresía'
    },
    {
      id_funcion: 6, id_obra: 4, titulo: 'La Casa de Bernarda Alba', categoria: 'drama', categoriaNombre: 'Drama',
      fecha: '2026-12-07', hora: '19:00', fecha_texto: 'Domingo 7 de Diciembre de 2026', horario_texto: '19:00 hrs',
      sala: 'Teatro Doña Albina', ciudad: 'La Paz', aforo_disponible: 35, precio_referencia: 'Incluido en Membresía'
    },
    {
      id_funcion: 7, id_obra: 5, titulo: 'Sueño de una Noche de Verano', categoria: 'comedia', categoriaNombre: 'Comedia',
      fecha: '2026-12-10', hora: '18:30', fecha_texto: 'Miércoles 10 de Diciembre de 2026', horario_texto: '18:30 hrs',
      sala: 'Teatro Michael Donahue UCB', ciudad: 'La Paz', aforo_disponible: 55, precio_referencia: 'Incluido en Membresía'
    },
    {
      id_funcion: 8, id_obra: 6, titulo: 'Hamlet: Príncipe de Dinamarca', categoria: 'clasico', categoriaNombre: 'Clásico',
      fecha: '2026-12-12', hora: '20:00', fecha_texto: 'Viernes 12 de Diciembre de 2026', horario_texto: '20:00 hrs',
      sala: 'Teatro Municipal de La Paz', ciudad: 'La Paz', aforo_disponible: 70, precio_referencia: 'Incluido en Membresía'
    },
    {
      id_funcion: 9, id_obra: 7, titulo: 'Los Miserables en Concierto', categoria: 'musical', categoriaNombre: 'Musical',
      fecha: '2026-12-13', hora: '19:00', fecha_texto: 'Sábado 13 de Diciembre de 2026', horario_texto: '19:00 hrs',
      sala: 'Campo Ferial Chuquiago Marka', ciudad: 'La Paz', aforo_disponible: 120, precio_referencia: 'Incluido en Membresía'
    },
    {
      id_funcion: 10, id_obra: 8, titulo: 'Cosas de la Vida y Otros Enredos', categoria: 'stand-up', categoriaNombre: 'Stand-Up',
      fecha: '2026-12-14', hora: '18:00', fecha_texto: 'Domingo 14 de Diciembre de 2026', horario_texto: '18:00 hrs',
      sala: 'Café Magic La Paz', ciudad: 'La Paz', aforo_disponible: 40, precio_referencia: 'Incluido en Membresía'
    }
  ];

  reservasUsuario: ReservaPlaza[] = [];
  vistaActual: 'mes' | 'lista' = 'mes';
  mesActual = 10; 
  anioActual = 2026;
  filtroCategoria = 'todos';

  ngOnInit() {
    this.cargarReservas();
    this.obrasService.getObras().subscribe(obs => this.obras = obs);
  }

  cargarReservas() {
    try {
      const raw = localStorage.getItem('teatro_reservas_db');
      if (raw) {
        const parsed = JSON.parse(raw);
        const usr = this.authService.getUsuarioActual();
        if (usr) {
          this.reservasUsuario = parsed.filter((r: any) => 
            r.id_usuario === usr.id_usuario || (usr.email && r.usuario_email && r.usuario_email.toLowerCase() === usr.email.toLowerCase())
          );
        } else {
          
          this.reservasUsuario = parsed.filter((r: any) => r.id_usuario === 2);
        }
      } else {
        this.reservasUsuario = [{
          id_reserva: 1, id_usuario: 2, usuario_nombre: 'Antonio Vargas', usuario_email: 'antonio.vargas@ucb.edu.bo',
          id_obra: 1, obra: 'Antígona en los Andes', codigo: 'RES-UCB-2026-A101', butaca: 'Platea Central F-12',
          funcion: 'Viernes 28 de Noviembre · 19:30 hrs', fecha_iso: '2026-11-28',
          sala: 'Teatro Michael Donahue UCB · Sala Principal', fecha_creacion: '2026-11-20T10:00:00Z'
        }];
      }
    } catch(e) {}
  }

  cambiarVista(vista: 'mes' | 'lista') {
    this.vistaActual = vista;
  }

  cambiarMes(delta: number) {
    this.mesActual += delta;
    if (this.mesActual < 10) this.mesActual = 10;
    if (this.mesActual > 11) this.mesActual = 11;
  }

  getNombreMes(): string {
    return this.mesActual === 10 ? 'Noviembre 2026' : 'Diciembre 2026';
  }

  tieneReservaEnFecha(fechaIso: string): ReservaPlaza | undefined {
    return this.reservasUsuario.find(r => 
      (r.fecha_iso && r.fecha_iso.startsWith(fechaIso)) ||
      (this.funciones.some(f => f.fecha === fechaIso && (f.id_obra === r.id_obra || f.titulo.toLowerCase().includes(r.obra.toLowerCase()))))
    );
  }

  getFuncionesFiltradas(): FuncionTeatral[] {
    if (this.filtroCategoria === 'solo_reservas') {
      return this.funciones.filter(fn => 
        this.reservasUsuario.some(r => r.id_obra === fn.id_obra || r.obra.toLowerCase().includes(fn.titulo.toLowerCase()))
      );
    }
    if (this.filtroCategoria !== 'todos') {
      return this.funciones.filter(fn => fn.categoria === this.filtroCategoria);
    }
    return this.funciones;
  }
}
