/* Programa: src/app/services/favoritos.service.ts | Utilidad: Módulo componente de la plataforma Teatro UCB. */
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Obra } from '../models/obra.model';
import { environment } from '../../environments/environment';

@Injectable({ providedIn: 'root' })
export class FavoritosService {
  private readonly api = `${environment.apiUrl}/favoritos`;

  constructor(private http: HttpClient) {}

  getFavoritos(): Observable<Obra[]> {
    return this.http.get<Obra[]>(this.api);
  }

  agregar(id_obra: number): Observable<{ mensaje: string; favorito: unknown }> {
    return this.http.post<{ mensaje: string; favorito: unknown }>(this.api, { id_obra });
  }

  eliminar(id_obra: number): Observable<{ mensaje: string }> {
    return this.http.delete<{ mensaje: string }>(`${this.api}/${id_obra}`);
  }
}
