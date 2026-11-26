/* Programa: src/app/pages/catalogo/catalogo.ts | Utilidad: Módulo componente de la plataforma Teatro UCB. */
import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { trigger, transition, style, animate, query, stagger } from '@angular/animations';
import { HeaderComponent } from '../../components/header/header';
import { FooterComponent } from '../../components/footer/footer';
import { ObraCardComponent } from '../../components/obra-card/obra-card';
import { ObrasService } from '../../services/obras.service';
import { Obra } from '../../models/obra.model';
import { Categoria } from '../../models/categoria.model';

@Component({
  selector: 'app-catalogo',
  standalone: true,
  imports: [CommonModule, FormsModule, HeaderComponent, FooterComponent, ObraCardComponent],
  templateUrl: './catalogo.html',
  styleUrls: ['./catalogo.css'],
  animations: [
    trigger('listAnimation', [
      transition('* <=> *', [
        query(':enter', [
          style({ opacity: 0, transform: 'translateY(24px)' }),
          stagger('70ms', [
            animate('450ms cubic-bezier(0.16, 1, 0.3, 1)', style({ opacity: 1, transform: 'translateY(0)' }))
          ])
        ], { optional: true })
      ])
    ])
  ]
})
export class CatalogoComponent implements OnInit {
  obrasService = inject(ObrasService);
  obras: Obra[] = [];
  categorias: Categoria[] = [];
  categoriaSeleccionada = 'todos';
  terminoBusqueda = '';
  cargando = true;
  obraResenasSeleccionada: Obra | null = null;
  resenasVisibles: Array<{ autor: string; calificacion: number; comentario: string; fecha?: string }> = [];
  nuevaCalificacion = 5;
  nuevoComentario = '';
  errorAccionDenegada = '';

  ngOnInit() {
    this.cargarCategorias();
    this.cargarObras();
  }

  cargarCategorias() {
    this.obrasService.getCategorias().subscribe({
      next: (cats) => this.categorias = cats,
      error: () => {
        this.categorias = [
          { id_categoria: 1, nombre: 'Drama', slug: 'drama', descripcion: null, orden: 1 },
          { id_categoria: 2, nombre: 'Comedia', slug: 'comedia', descripcion: null, orden: 2 },
          { id_categoria: 3, nombre: 'Musical', slug: 'musical', descripcion: null, orden: 3 },
          { id_categoria: 4, nombre: 'Clásico', slug: 'clasico', descripcion: null, orden: 4 }
        ];
      }
    });
  }

  cargarObras() {
    this.cargando = true;
    this.obrasService.getObras(this.categoriaSeleccionada, this.terminoBusqueda).subscribe({
      next: (data) => {
        this.obras = data;
        this.cargando = false;
      },
      error: () => {
        this.obras = [];
        this.cargando = false;
      }
    });
  }

  filtrarPorCategoria(slug: string) {
    this.categoriaSeleccionada = slug;
    this.cargarObras();
  }

  buscar() {
    this.cargarObras();
  }

  abrirResenas(obra: Obra) {
    this.obraResenasSeleccionada = obra;
    this.nuevaCalificacion = 5;
    this.nuevoComentario = '';
    this.errorAccionDenegada = '';
    try {
      const raw = localStorage.getItem('teatro_ucb_resenas_v1');
      const todas = raw ? JSON.parse(raw) : [];
      this.resenasVisibles = Array.isArray(todas)
        ? todas.filter((r: any) => Number(r.id_obra) === Number(obra.id_obra))
        : [];
    } catch {
      this.resenasVisibles = [];
    }
  }

  cerrarResenas() {
    this.obraResenasSeleccionada = null;
    this.errorAccionDenegada = '';
  }

  publicarComentario() {
    if (!this.obraResenasSeleccionada) return;
    const validacion = this.puedeComentarObra(this.obraResenasSeleccionada);
    if (!validacion.permitido) {
      this.errorAccionDenegada = validacion.motivo;
      return;
    }
    const texto = this.nuevoComentario.trim();
    if (!texto) {
      this.errorAccionDenegada = 'Escribe un comentario antes de publicar.';
      return;
    }
    let autor = 'Espectador UCB';
    let emailUsuario = '';
    try {
      const uRaw = localStorage.getItem('teatro_ucb_sesion_v1');
      const u = uRaw ? JSON.parse(uRaw) : null;
      if (u?.nombre) autor = u.nombre;
      if (u?.email) emailUsuario = String(u.email).trim().toLowerCase();
    } catch {}
    const yaComento = this.resenasVisibles.some((r: any) =>
      (emailUsuario && r.email && String(r.email).trim().toLowerCase() === emailUsuario) ||
      (!emailUsuario && r.autor === autor)
    );
    if (yaComento) {
      this.errorAccionDenegada = 'Ya publicaste una reseña para esta obra. Solo se permite un comentario por usuario.';
      return;
    }
    this.errorAccionDenegada = '';
    const nueva = {
      id_obra: this.obraResenasSeleccionada.id_obra,
      autor,
      email: emailUsuario,
      calificacion: this.nuevaCalificacion,
      comentario: texto,
      fecha: new Date().toLocaleDateString('es-BO')
    };
    this.resenasVisibles = [nueva, ...this.resenasVisibles];
    this.nuevoComentario = '';
    try {
      const raw = localStorage.getItem('teatro_ucb_resenas_v1');
      const todas = raw ? JSON.parse(raw) : [];
      localStorage.setItem('teatro_ucb_resenas_v1', JSON.stringify([nueva, ...(Array.isArray(todas) ? todas : [])]));
    } catch {}
  }

  puedeComentarObra(obra: Obra | null): { permitido: boolean; motivo: string } {
    if (!obra) return { permitido: false, motivo: '' };
    const estrenoIso = (obra as any).fecha_estreno_iso;
    if (estrenoIso) {
      const msDesbloqueo = new Date(estrenoIso).getTime() + 3 * 60 * 60 * 1000;
      if (Date.now() < msDesbloqueo) {
        return {
          permitido: false,
          motivo: 'Aún no han transcurrido 3 horas desde el estreno de esta obra.'
        };
      }
    }
    try {
      const usuarioRaw = localStorage.getItem('teatro_ucb_sesion_v1');
      const usuario = usuarioRaw ? JSON.parse(usuarioRaw) : null;
      const reservasRaw = localStorage.getItem('teatro_ucb_reservas_v1');
      const reservas = reservasRaw ? JSON.parse(reservasRaw) : [];
      const asistio = Array.isArray(reservas) && usuario
        ? reservas.some((r: any) => Number(r.id_obra) === Number(obra.id_obra) && r.email === usuario.email)
        : false;
      const progRaw = localStorage.getItem('teatro_ucb_progreso_v1');
      const prog = progRaw ? JSON.parse(progRaw) : {};
      const vioObra = Number(prog?.[obra.id_obra] || 0) > 0;
      if (!asistio && !vioObra) {
        return {
          permitido: false,
          motivo: 'Debes haber visto la obra o asistido a su función para poder comentar.'
        };
      }
    } catch {
      return {
        permitido: false,
        motivo: 'Debes haber visto la obra o asistido a su función para poder comentar.'
      };
    }
    return { permitido: true, motivo: '' };
  }
}
