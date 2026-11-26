/* Programa: src/app/core/models/usuario.model.ts | Utilidad: Módulo componente de la plataforma Teatro UCB. */
export interface Usuario {
  id_usuario: number;
  nombre: string;
  email: string;
  rol: 'director' | 'administrador' | 'espectador_regular' | 'espectador_universitario' | 'estudiante' | 'docente' | 'cliente' | string;
  tipo_usuario?: 'Director' | 'Director / Administrador' | 'Usuario Espectador Regular' | 'Espectador Universitario / Estudiante Regular UCB' | string;
  foto_perfil: string;
  estado: 'activo' | 'suspendido' | string;
  creado_en?: string;
  plan?: string | null;
  tiene_membresia_vigente?: boolean;
}

export interface InfoRolReconocido {
  rol: string;
  tipo_usuario: string;
  nombre_rol: string;
  icono: string;
  etiqueta: string;
  dominio: string;
  esDirector: boolean;
  esUniversitario: boolean;
  color: string;
}

export function reconocerRolPorCorreo(email: string, rolExplicit?: string | null): InfoRolReconocido {
  const em = (email || '').toLowerCase().trim();

  
  if (em === 'direc.teatro1@gmail.com' || em.startsWith('director') || rolExplicit === 'director' || rolExplicit === 'administrador') {
    return {
      rol: 'director',
      tipo_usuario: 'Director',
      nombre_rol: 'Director Escénico',
      icono: '🎭',
      etiqueta: '🎭 Director Escénico',
      dominio: em.split('@')[1] || 'teatro.ucb.edu.bo',
      esDirector: true,
      esUniversitario: true,
      color: '#F2C230'
    };
  }

  
  if (em.endsWith('@ucb.edu.bo')) {
    return {
      rol: 'espectador_universitario',
      tipo_usuario: 'Espectador Universitario / Estudiante Regular UCB',
      nombre_rol: 'Espectador Universitario UCB',
      icono: '🎓',
      etiqueta: '🎓 Espectador Universitario UCB (@ucb.edu.bo)',
      dominio: 'ucb.edu.bo',
      esDirector: false,
      esUniversitario: true,
      color: '#38BDF8'
    };
  }

  
  return {
    rol: 'espectador_regular',
    tipo_usuario: 'Usuario Espectador Regular',
    nombre_rol: 'Usuario Espectador Regular',
    icono: '👤',
    etiqueta: em.endsWith('@gmail.com') ? '👤 Espectador Regular (@gmail.com)' : '👤 Usuario Espectador Regular',
    dominio: em.split('@')[1] || 'gmail.com',
    esDirector: false,
    esUniversitario: false,
    color: '#4ADE80'
  };
}

export interface AuthResponse {
  token: string;
  usuario: Usuario;
}

export interface LoginPayload {
  email: string;
  password: string;
}

export interface RegistroPayload extends LoginPayload {
  nombre: string;
  rol?: string;
  foto_perfil?: string;
}
