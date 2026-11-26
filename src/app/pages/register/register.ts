/* Programa: src/app/pages/register/register.ts | Utilidad: Módulo componente de la plataforma Teatro UCB. */
import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink, ActivatedRoute } from '@angular/router';
import { HeaderComponent } from '../../components/header/header';
import { FooterComponent } from '../../components/footer/footer';
import { AuthService } from '../../services/auth.service';
import { Usuario, InfoRolReconocido, reconocerRolPorCorreo } from '../../models/usuario.model';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink, HeaderComponent, FooterComponent],
  templateUrl: './register.html',
  styleUrls: ['./register.css']
})
export class RegisterComponent implements OnInit {
  authService = inject(AuthService);
  router = inject(Router);
  route = inject(ActivatedRoute);

  nombre = '';
  email = '';
  rol = 'espectador_universitario';
  password = '';
  confirmPassword = '';
  errorMsg = '';
  cargando = false;

  rolReconocido: InfoRolReconocido | null = null;

  ngOnInit() {
    this.route.queryParams.subscribe(params => {
      if (params['email']) {
        this.email = params['email'];
        this.onEmailInput();
      }
    });
  }

  onEmailInput() {
    if (this.email && this.email.includes('@') && this.email.length > 5) {
      this.rolReconocido = reconocerRolPorCorreo(this.email, this.rol);
      if (this.rolReconocido.esDirector) this.rol = 'director';
      else if (this.rolReconocido.esUniversitario) this.rol = 'espectador_universitario';
      else this.rol = 'espectador_regular';
    } else {
      this.rolReconocido = null;
    }
  }

  onSubmit() {
    if (!this.nombre.trim() || !this.email.trim() || !this.password) {
      this.errorMsg = 'Por favor completa todos los campos requeridos.';
      return;
    }
    if (this.password !== this.confirmPassword) {
      this.errorMsg = 'Las contraseñas no coinciden.';
      return;
    }
    this.cargando = true;
    this.errorMsg = '';

    const info = reconocerRolPorCorreo(this.email, this.rol);
    const nuevoUsuario: Usuario = {
      id_usuario: Date.now(),
      nombre: this.nombre.trim(),
      email: this.email.trim().toLowerCase(),
      rol: info.rol,
      tipo_usuario: info.tipo_usuario,
      foto_perfil: 'img/avatars/default.png',
      estado: 'activo',
      plan: info.esDirector ? 'Plan Académico' : (info.esUniversitario ? 'Plan Estudiantil UCB' : 'Pase Función PPV'),
      tiene_membresia_vigente: true,
      creado_en: new Date().toISOString()
    };

    
    this.authService.registro({
      nombre: nuevoUsuario.nombre,
      email: nuevoUsuario.email,
      password: this.password,
      rol: nuevoUsuario.rol
    }).subscribe({
      next: () => {
        this.cargando = false;
        this.router.navigate(['/catalogo']);
      },
      error: () => {
        
        const extraUsuarios: Usuario[] = JSON.parse(localStorage.getItem('teatro_usuarios_extra') || '[]');
        extraUsuarios.push(nuevoUsuario);
        localStorage.setItem('teatro_usuarios_extra', JSON.stringify(extraUsuarios));

        this.cargando = false;
        this.authService.establecerUsuario(nuevoUsuario, `jwt-token-${nuevoUsuario.id_usuario}`);
        this.router.navigate(['/catalogo']);
      }
    });
  }

  continuarComoInvitado() {
    this.authService.iniciarComoInvitado();
    this.router.navigate(['/catalogo']);
  }
}
