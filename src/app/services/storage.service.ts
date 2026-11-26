/* Programa: src/app/services/storage.service.ts | Utilidad: Módulo componente de la plataforma Teatro UCB. */
import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class StorageService {
  guardarProgreso(idObra: number, segundos: number): void {
    localStorage.setItem(`progreso_obra_${idObra}`, String(segundos));
  }

  obtenerProgreso(idObra: number): number {
    const val = localStorage.getItem(`progreso_obra_${idObra}`);
    return val ? parseFloat(val) : 0;
  }

  guardarTema(modoOscuro: boolean): void {
    localStorage.setItem('teatro_tema', modoOscuro ? 'dark' : 'light');
  }

  obtenerTema(): 'dark' | 'light' {
    return (localStorage.getItem('teatro_tema') as 'dark' | 'light') || 'dark';
  }
}
