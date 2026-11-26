/* Programa: src/app/pages/login/login.ts | Utilidad: Módulo componente de la plataforma Teatro UCB. */
import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink, ActivatedRoute } from '@angular/router';
import { HeaderComponent } from '../../components/header/header';
import { FooterComponent } from '../../components/footer/footer';
import { AuthService } from '../../services/auth.service';
import { Usuario, InfoRolReconocido, reconocerRolPorCorreo } from '../../models/usuario.model';

export const USUARIOS_SEMILLAS: Usuario[] = [
  { id_usuario: 1, nombre: 'Director Escénico Teatro UCB', email: 'direc.teatro1@gmail.com', rol: 'director', tipo_usuario: 'Director', foto_perfil: 'img/avatars/admin.png', estado: 'activo', plan: 'Plan Académico Anual', tiene_membresia_vigente: true },
  { id_usuario: 2, nombre: 'Antonio Vargas — Estudiante UCB', email: 'antonio.vargas@ucb.edu.bo', rol: 'espectador_universitario', tipo_usuario: 'Espectador Universitario / Estudiante Regular UCB', foto_perfil: 'img/avatars/antonio.png', estado: 'activo', plan: 'Plan Estudiantil UCB', tiene_membresia_vigente: true },
  { id_usuario: 3, nombre: 'Rodrigo Silva — Espectador Regular', email: 'espectador.regular@gmail.com', rol: 'espectador_regular', tipo_usuario: 'Usuario Espectador Regular', foto_perfil: 'img/avatars/andy.png', estado: 'activo', plan: 'Pase Función PPV', tiene_membresia_vigente: true },
  { id_usuario: 4, nombre: 'Carlos Mendoza — Sin Membresía', email: 'cliente.sinplan@gmail.com', rol: 'espectador_regular', tipo_usuario: 'Usuario Espectador Regular', foto_perfil: 'img/avatars/default.png', estado: 'activo', plan: null, tiene_membresia_vigente: false },
  { id_usuario: 5, nombre: 'Kael Lopez — Estudiante UCB', email: 'kael.lopez@ucb.edu.bo', rol: 'espectador_universitario', tipo_usuario: 'Espectador Universitario / Estudiante Regular UCB', foto_perfil: 'img/avatars/kael.png', estado: 'activo', plan: 'Plan Estudiantil UCB', tiene_membresia_vigente: true },
  { id_usuario: 6, nombre: 'Dylan Ortuño — Estudiante UCB', email: 'dylan.ortuno@ucb.edu.bo', rol: 'espectador_universitario', tipo_usuario: 'Espectador Universitario / Estudiante Regular UCB', foto_perfil: 'img/avatars/dylan.png', estado: 'activo', plan: 'Plan Estudiantil UCB', tiene_membresia_vigente: true },
  { id_usuario: 7, nombre: 'Docente Evaluador [SIS-214]', email: 'docente.sis214@ucb.edu.bo', rol: 'docente', tipo_usuario: 'Espectador Universitario / Estudiante Regular UCB', foto_perfil: 'img/avatars/docente.png', estado: 'activo', plan: 'Plan Académico', tiene_membresia_vigente: true }
];

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink, HeaderComponent, FooterComponent],
  templateUrl: './login.html',
  styleUrls: ['./login.css']
})
export class LoginComponent implements OnInit {
  authService = inject(AuthService);
  router = inject(Router);
  route = inject(ActivatedRoute);

  email = '';
  password = '';
  errorMsg = '';
  cargando = false;

  rolReconocido: InfoRolReconocido | null = null;

  mostrarAlertaNotFound = false;
  emailNoEncontrado = '';

  ngOnInit() {
    this.route.queryParams.subscribe(params => {
      if (params['email']) {
        this.email = params['email'];
      }
    });
  }

  onSubmit() {
    this.cargando = true;
    this.errorMsg = '';
    const emailBuscado = this.email.trim().toLowerCase();

    
    this.authService.login({ email: emailBuscado, password: this.password }).subscribe({
      next: (res) => {
        this.cargando = false;
        this.router.navigate(['/catalogo']);
      },
      error: () => {
        
        const extraUsuarios: Usuario[] = JSON.parse(localStorage.getItem('teatro_usuarios_extra') || '[]');
        const todosLosUsuarios = [...USUARIOS_SEMILLAS, ...extraUsuarios];
        const match = todosLosUsuarios.find(u => u.email.toLowerCase() === emailBuscado);

        this.cargando = false;
        if (!match) {
          this.emailNoEncontrado = emailBuscado;
          this.mostrarAlertaNotFound = true;
        } else {
          
          const info = reconocerRolPorCorreo(match.email, match.rol);
          match.rol = info.rol;
          match.tipo_usuario = info.tipo_usuario;
          this.authService.establecerUsuario(match, `jwt-token-${match.id_usuario}`);
          this.router.navigate(['/catalogo']);
        }
      }
    });
  }

  continuarComoInvitado() {
    this.mostrarAlertaNotFound = false;
    this.authService.iniciarComoInvitado();
    this.router.navigate(['/catalogo']);
  }

  irARegistroConEmail() {
    this.mostrarAlertaNotFound = false;
    this.router.navigate(['/register'], { queryParams: { email: this.emailNoEncontrado } });
  }

  cerrarAlerta() {
    this.mostrarAlertaNotFound = false;
  }
}
