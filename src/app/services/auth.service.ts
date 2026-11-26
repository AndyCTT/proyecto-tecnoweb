/* Programa: src/app/services/auth.service.ts | Utilidad: Módulo componente de la plataforma Teatro UCB. */
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, BehaviorSubject, tap } from 'rxjs';
import { AuthResponse, LoginPayload, RegistroPayload, Usuario } from '../models/usuario.model';
import { environment } from '../../environments/environment';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly api = `${environment.apiUrl}/auth`;
  private _usuario$ = new BehaviorSubject<Usuario | null>(this.obtenerUsuarioAlmacenado());

  usuario$ = this._usuario$.asObservable();

  constructor(private http: HttpClient) {}

  login(payload: LoginPayload): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(`${this.api}/login`, payload).pipe(
      tap((res) => {
        localStorage.setItem('teatro_token', res.token);
        localStorage.setItem('teatro_user', JSON.stringify(res.usuario));
        this._usuario$.next(res.usuario);
      })
    );
  }

  registro(payload: RegistroPayload): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(`${this.api}/registro`, payload).pipe(
      tap((res) => {
        localStorage.setItem('teatro_token', res.token);
        localStorage.setItem('teatro_user', JSON.stringify(res.usuario));
        this._usuario$.next(res.usuario);
      })
    );
  }

  logout(): void {
    localStorage.removeItem('teatro_token');
    localStorage.removeItem('teatro_user');
    this._usuario$.next(null);
  }

  iniciarComoInvitado(): Usuario {
    const invitado: Usuario = {
      id_usuario: 0,
      nombre: 'Invitado Cultural',
      email: 'invitado@teatro.ucb.edu.bo',
      rol: 'usuario',
      foto_perfil: 'img/avatars/default.png',
      estado: 'activo',
      plan: 'Acceso Público'
    };
    localStorage.setItem('teatro_token', 'jwt-invitado-demo');
    localStorage.setItem('teatro_user', JSON.stringify(invitado));
    this._usuario$.next(invitado);
    return invitado;
  }

  establecerUsuario(usuario: Usuario, token = 'jwt-token-demo'): void {
    localStorage.setItem('teatro_token', token);
    localStorage.setItem('teatro_user', JSON.stringify(usuario));
    this._usuario$.next(usuario);
  }

  obtenerUsuarioActual(): Usuario | null {
    return this._usuario$.value;
  }

  get token(): string | null {
    return localStorage.getItem('teatro_token');
  }

  get estaAutenticado(): boolean {
    return !!this.token;
  }

  private obtenerUsuarioAlmacenado(): Usuario | null {
    const raw = localStorage.getItem('teatro_user');
    if (!raw) return null;
    try {
      return JSON.parse(raw);
    } catch {
      return null;
    }
  }
}
