/* Programa: src/app/core/services/favoritos.service.ts | Utilidad: Módulo componente de la plataforma Teatro UCB. */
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

  agregar(id_obra: number): Observable<unknown> {
    return this.http.post(this.api, { id_obra });
  }

  eliminar(id_obra: number): Observable<unknown> {
    return this.http.delete(`${this.api}/${id_obra}`);
  }
}
