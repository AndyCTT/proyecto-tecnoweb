/* Programa: src/app/pages/obra-detalle/obra-detalle.ts | Utilidad: Módulo componente de la plataforma Teatro UCB. */
import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { HeaderComponent } from '../../components/header/header';
import { FooterComponent } from '../../components/footer/footer';
import { ObrasService } from '../../services/obras.service';
import { Obra } from '../../models/obra.model';

@Component({
  selector: 'app-obra-detalle',
  standalone: true,
  imports: [CommonModule, RouterLink, HeaderComponent, FooterComponent],
  templateUrl: './obra-detalle.html',
  styleUrls: ['./obra-detalle.css']
})
export class ObraDetalleComponent implements OnInit {
  route = inject(ActivatedRoute);
  obrasService = inject(ObrasService);
  obra: Obra | null = null;

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.obrasService.getObra(id).subscribe({
        next: (res) => this.obra = res,
        error: () => {
          
          this.obra = {
            id_obra: Number(id),
            id_categoria: 1,
            titulo: 'Detalle de Obra Teatral',
            slug: 'obra-detalle',
            sinopsis: 'Sinopsis exhaustiva de la producción teatral con análisis de puesta en escena y dramaturgia.',
            duracion_min: 95,
            director: 'Marcelo Ortiz',
            dramaturgo: 'Sofía Morales',
            sala_original: 'Teatro Nuna La Paz',
            anio_estreno: 2024,
            clasificacion: '+14',
            poster_url: 'img/obras/poster-antigona.jpg',
            banner_url: 'img/obras/hero-antigona-banner.jpg',
            trailer_url: 'video/antigona-trailer.mp4',
            video_url: 'video/antigona-obra.mp4',
            es_destacada: true,
            es_estreno: false,
            requiere_ppv: false,
            vistas_totales: 340,
            creado_en: new Date().toISOString()
          };
        }
      });
    }
  }
}
