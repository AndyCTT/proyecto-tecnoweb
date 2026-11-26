/* Programa: src/app/pages/reproductor/reproductor.ts | Utilidad: Módulo componente de la plataforma Teatro UCB. */
import { Component, OnInit, OnDestroy, ViewChild, ElementRef, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ObrasService } from '../../services/obras.service';
import { StorageService } from '../../services/storage.service';
import { Obra } from '../../models/obra.model';

@Component({
  selector: 'app-reproductor',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './reproductor.html',
  styleUrls: ['./reproductor.css']
})
export class ReproductorComponent implements OnInit, OnDestroy {
  @ViewChild('videoPlayer') videoElement!: ElementRef<HTMLVideoElement>;

  route = inject(ActivatedRoute);
  obrasService = inject(ObrasService);
  storageService = inject(StorageService);

  obra: Obra | null = null;
  idObra = 0;
  segundoActual = 0;
  duracionTotal = 0;
  intervaloTelemetria: any;

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.idObra = Number(id);
      this.obrasService.getObra(id).subscribe({
        next: (o) => {
          this.obra = o;
          this.reanudarProgreso();
        },
        error: () => {
          this.obra = {
            id_obra: this.idObra,
            id_categoria: 1,
            titulo: 'Antígona en los Andes (Reproducción)',
            slug: 'antigona',
            sinopsis: '',
            duracion_min: 95,
            director: 'Marcelo Ortiz',
            dramaturgo: null,
            sala_original: null,
            anio_estreno: 2024,
            clasificacion: '+14',
            poster_url: 'img/obras/poster-antigona.jpg',
            banner_url: null,
            trailer_url: null,
            video_url: 'video/antigona-obra.mp4',
            es_destacada: true,
            es_estreno: false,
            requiere_ppv: false,
            vistas_totales: 0,
            creado_en: ''
          };
        }
      });
    }

    
    this.intervaloTelemetria = setInterval(() => {
      this.guardarProgresoActual();
    }, 5000);
  }

  ngOnDestroy() {
    if (this.intervaloTelemetria) clearInterval(this.intervaloTelemetria);
    this.guardarProgresoActual();
  }

  reanudarProgreso() {
    const guardado = this.storageService.obtenerProgreso(this.idObra);
    if (guardado > 0 && this.videoElement) {
      this.videoElement.nativeElement.currentTime = guardado;
    }
  }

  guardarProgresoActual() {
    if (this.videoElement && this.videoElement.nativeElement) {
      const actual = Math.floor(this.videoElement.nativeElement.currentTime);
      this.storageService.guardarProgreso(this.idObra, actual);
    }
  }
}
