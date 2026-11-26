/* Programa: src/app/pages/perfil/perfil.ts | Utilidad: Módulo componente de la plataforma Teatro UCB. */
import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { HeaderComponent } from '../../components/header/header';
import { FooterComponent } from '../../components/footer/footer';
import { ObraCardComponent } from '../../components/obra-card/obra-card';
import { AuthService } from '../../services/auth.service';
import { FavoritosService } from '../../services/favoritos.service';
import { Obra } from '../../models/obra.model';
import { Usuario } from '../../models/usuario.model';

@Component({
  selector: 'app-perfil',
  standalone: true,
  imports: [CommonModule, RouterLink, HeaderComponent, FooterComponent, ObraCardComponent],
  templateUrl: './perfil.html',
  styleUrls: ['./perfil.css']
})
export class PerfilComponent implements OnInit {
  authService = inject(AuthService);
  favoritosService = inject(FavoritosService);

  usuario: Usuario | null = null;
  favoritos: Obra[] = [];
  obrasAsistidas: Array<{ id_obra: number; titulo: string; fecha?: string; asiento?: string }> = [];
  misBoletos: Array<{ codigo: string; obra: string; butaca: string; funcion: string; sala: string; estado: string }> = [];
  tabActiva: 'favoritos' | 'historial' | 'boletos' = 'favoritos';

  ngOnInit() {
    this.authService.usuario$.subscribe(u => {
      this.usuario = u;
      this.cargarHistorialAsistencia();
      this.cargarMisBoletos();
    });
    this.favoritosService.getFavoritos().subscribe({
      next: (favs) => this.favoritos = favs,
      error: () => this.favoritos = []
    });
  }

  cargarMisBoletos() {
    try {
      const resRaw = localStorage.getItem('teatro_reservas_db');
      const reservas = resRaw ? JSON.parse(resRaw) : [];
      const email = (this.usuario?.email || '').trim().toLowerCase();
      const idUsr = this.usuario?.id_usuario;
      const filtrados = Array.isArray(reservas)
        ? reservas.filter((r: any) =>
            (idUsr && Number(r.id_usuario) === Number(idUsr)) ||
            (email && ((r.usuario_email || '').trim().toLowerCase() === email || (r.asistente_email || '').trim().toLowerCase() === email))
          )
        : [];
      this.misBoletos = filtrados.map((r: any) => ({
        codigo: r.codigo || 'RES-UCB',
        obra: r.obra || `Obra #${r.id_obra}`,
        butaca: r.butaca || 'Plaza en Sala',
        funcion: r.funcion || 'Función Teatral',
        sala: r.sala || 'Teatro UCB',
        estado: r.confirmacion_asistencia === 'confirmada' ? 'Confirmada' : 'Emitido'
      }));
    } catch {
      this.misBoletos = [];
    }
  }

  cargarHistorialAsistencia() {
    try {
      const asisRaw = localStorage.getItem('teatro_ucb_asistencias_v1');
      const asistencias = asisRaw ? JSON.parse(asisRaw) : [];
      const email = (this.usuario?.email || '').trim().toLowerCase();
      const idUsr = this.usuario?.id_usuario;
      const filtradas = Array.isArray(asistencias)
        ? asistencias.filter((a: any) =>
            (idUsr && Number(a.id_usuario) === Number(idUsr)) ||
            (email && (a.usuario_email || '').trim().toLowerCase() === email)
          )
        : [];
      this.obrasAsistidas = filtradas.map((a: any) => ({
        id_obra: a.id_obra,
        titulo: a.obra_titulo || `Obra #${a.id_obra}`,
        fecha: a.fecha_asistencia ? new Date(a.fecha_asistencia).toLocaleDateString('es-BO') : undefined,
        asiento: a.asiento || ''
      }));
    } catch {
      this.obrasAsistidas = [];
    }
  }
}
