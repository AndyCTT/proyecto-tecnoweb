/* Programa: src/app/services/obras.service.ts | Utilidad: Módulo componente de la plataforma Teatro UCB. */
import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Obra } from '../models/obra.model';
import { Categoria } from '../models/categoria.model';
import { environment } from '../../environments/environment';

@Injectable({ providedIn: 'root' })
export class ObrasService {
  private readonly api = `${environment.apiUrl}/obras`;
  private readonly apiCategorias = `${environment.apiUrl}/categorias`;

  constructor(private http: HttpClient) {}

  getObras(categoria?: string, titulo?: string): Observable<Obra[]> {
    let params = new HttpParams();
    if (categoria && categoria !== 'todos') params = params.set('categoria', categoria);
    if (titulo) params = params.set('titulo', titulo);
    return this.http.get<Obra[]>(this.api, { params });
  }

  getDestacadas(): Observable<Obra[]> {
    return this.http.get<Obra[]>(`${this.api}/destacadas`);
  }

  getObra(id: number | string): Observable<Obra> {
    return this.http.get<Obra>(`${this.api}/${id}`);
  }

  getCategorias(): Observable<Categoria[]> {
    return this.http.get<Categoria[]>(this.apiCategorias);
  }
}
