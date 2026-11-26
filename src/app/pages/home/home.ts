/* Programa: src/app/pages/home/home.ts | Utilidad: Módulo componente de la plataforma Teatro UCB. */
import { Component, OnInit, AfterViewInit, ViewChild, ElementRef, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { HeaderComponent } from '../../components/header/header';
import { FooterComponent } from '../../components/footer/footer';
import { ObraCardComponent } from '../../components/obra-card/obra-card';
import { ObrasService } from '../../services/obras.service';
import { Obra } from '../../models/obra.model';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterLink, HeaderComponent, FooterComponent, ObraCardComponent],
  templateUrl: './home.html',
  styleUrls: ['./home.css']
})
export class HomeComponent implements OnInit, AfterViewInit {
  @ViewChild('videoHero') videoHero!: ElementRef<HTMLVideoElement>;
  obrasService = inject(ObrasService);
  obraEstelar: Obra | null = null;
  destacadas: Obra[] = [];

  ngAfterViewInit() {
    if (this.videoHero?.nativeElement) {
      this.videoHero.nativeElement.muted = true;
      this.videoHero.nativeElement.play().catch(() => {});
    }
  }

  ngOnInit() {
    this.obrasService.getDestacadas().subscribe({
      next: (obras) => {
        this.destacadas = obras;
        if (obras.length > 0) this.obraEstelar = obras[0];
      },
      error: () => {
        
        this.obraEstelar = {
          id_obra: 1,
          id_categoria: 1,
          titulo: 'Antígona en los Andes',
          slug: 'antigona-en-los-andes',
          sinopsis: 'Una reinterpretación contemporánea de la tragedia griega clásica ambientada en las alturas de la cordillera andina, donde el deber familiar choca frontalmente con las leyes de la ciudad.',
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
          vistas_totales: 1420,
          creado_en: '2026-11-03T00:00:00.000Z'
        };
      }
    });
  }
}
