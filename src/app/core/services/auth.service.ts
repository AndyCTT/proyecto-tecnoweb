/* Programa: src/app/core/services/auth.service.ts | Utilidad: Módulo componente de la plataforma Teatro UCB. */
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, BehaviorSubject, tap } from 'rxjs';
import { AuthResponse, LoginPayload, RegistroPayload, Usuario } from '../models/usuario.model';
import { environment } from '../../environments/environment';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly api = `${environment.apiUrl}/auth`;
  private _usuario$ = new BehaviorSubject<Usuario | null>(this.usuarioGuardado());

  usuario$ = this._usuario$.asObservable();

  constructor(private http: HttpClient) {}

  login(payload: LoginPayload): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(`${this.api}/login`, payload).pipe(
      tap((res) => { localStorage.setItem('token', res.token); this._usuario$.next(res.usuario); })
    );
  }

  registro(payload: RegistroPayload): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(`${this.api}/registro`, payload).pipe(
      tap((res) => { localStorage.setItem('token', res.token); this._usuario$.next(res.usuario); })
    );
  }

  logout(): void {
    localStorage.removeItem('token');
    this._usuario$.next(null);
  }

  get token(): string | null { return localStorage.getItem('token'); }
  get estaAutenticado(): boolean { return !!this.token; }

  private usuarioGuardado(): Usuario | null {
    const t = localStorage.getItem('token');
    if (!t) return null;
    try {
      const payload = JSON.parse(atob(t.split('.')[1]));
      return payload.usuario ?? null;
    } catch { return null; }
  }
}
