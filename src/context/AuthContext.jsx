/* Programa: src/context/AuthContext.jsx | Utilidad: Proveedor de contexto React para gestionar la sesión y autenticación de usuarios. */
import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext(null);

const USUARIOS_INICIALES = [
  {
    id_usuario: 1,
    nombre: 'Director Escénico Teatro UCB',
    email: 'direc.teatro1@gmail.com',
    password: 'password123',
    rol: 'director',
    tipo_usuario: 'Director',
    avatar: 'DIR',
    admin: true,
    plan: 'Abono Anual Preferencial',
    tiene_membresia_vigente: true,
    fecha_fin_membresia: '2027-11-20T23:59:59Z'
  },
  {
    id_usuario: 2,
    nombre: 'Antonio Vargas — Estudiante UCB',
    email: 'antonio.vargas@ucb.edu.bo',
    password: 'password123',
    rol: 'estudiante',
    tipo_usuario: 'Estudiante UCB',
    avatar: 'AV',
    admin: false,
    plan: 'Platea Estudiantil UCB',
    tiene_membresia_vigente: true,
    fecha_fin_membresia: '2026-12-20T23:59:59Z'
  },
  {
    id_usuario: 3,
    nombre: 'Rodrigo Silva — Espectador Regular',
    email: 'espectador.regular@gmail.com',
    password: 'password123',
    rol: 'espectador_regular',
    tipo_usuario: 'Usuario Regular',
    avatar: 'RS',
    admin: false,
    plan: 'Pase Digital PPV (24h)',
    tiene_membresia_vigente: true,
    fecha_fin_membresia: '2026-11-26T23:59:59Z'
  },
  {
    id_usuario: 11,
    nombre: 'Dylan Ortuno — Estudiante UCB',
    email: 'dylan.ortuno@ucb.edu.bo',
    password: 'password123',
    rol: 'estudiante',
    tipo_usuario: 'Estudiante UCB',
    avatar: 'DO',
    admin: false,
    plan: 'Platea Estudiantil UCB',
    tiene_membresia_vigente: true,
    fecha_fin_membresia: '2026-12-25T23:59:59Z'
  }
];

export function AuthProvider({ children }) {
  const [usuarios, setUsuarios] = useState(() => {
    try {
      const stored = localStorage.getItem('teatro_usuarios_db');
      if (stored) return JSON.parse(stored);
    } catch (e) {}
    localStorage.setItem('teatro_usuarios_db', JSON.stringify(USUARIOS_INICIALES));
    return USUARIOS_INICIALES;
  });

  const [usuarioActual, setUsuarioActual] = useState(() => {
    try {
      const stored = localStorage.getItem('teatro_usuario_actual');
      if (stored) return JSON.parse(stored);
    } catch (e) {}
    return USUARIOS_INICIALES[1]; 
  });

  const [timeOffsetMs, setTimeOffsetMs] = useState(() => {
    try {
      const stored = localStorage.getItem('teatro_admin_desfase_ms');
      return stored ? parseInt(stored, 10) : 0;
    } catch (e) {
      return 0;
    }
  });

  const [isAdminMode, setIsAdminMode] = useState(() => {
    return usuarioActual?.admin === true;
  });

  
  useEffect(() => {
    if (usuarioActual) {
      localStorage.setItem('teatro_usuario_actual', JSON.stringify(usuarioActual));
    }
  }, [usuarioActual]);

  const obtenerFechaSistema = () => {
    return new Date(Date.now() + timeOffsetMs);
  };

  const ajustarTiempoMinutos = (minutos) => {
    const nuevo = timeOffsetMs + (minutos * 60 * 1000);
    setTimeOffsetMs(nuevo);
    localStorage.setItem('teatro_admin_desfase_ms', String(nuevo));
  };

  const fijarHoraExacta = (fechaIso) => {
    const target = new Date(fechaIso);
    if (!isNaN(target.getTime())) {
      const nuevo = target.getTime() - Date.now();
      setTimeOffsetMs(nuevo);
      localStorage.setItem('teatro_admin_desfase_ms', String(nuevo));
    }
  };

  const toggleAdmin = () => {
    const nuevo = !isAdminMode;
    setIsAdminMode(nuevo);
    if (usuarioActual) {
      setUsuarioActual(prev => ({ ...prev, admin: nuevo }));
    }
  };

  const login = (email, password) => {
    const found = usuarios.find(u => u.email.toLowerCase() === email.toLowerCase());
    if (!found) {
      return { success: false, message: 'Usuario no encontrado' };
    }
    if (found.password && found.password !== password) {
      return { success: false, message: 'Contraseña incorrecta' };
    }
    setUsuarioActual(found);
    setIsAdminMode(found.admin === true);
    return { success: true, user: found };
  };

  const logout = () => {
    setUsuarioActual(null);
    setIsAdminMode(false);
    localStorage.removeItem('teatro_usuario_actual');
  };

  const register = ({ nombre, email, password, rol = 'espectador_regular' }) => {
    const esEstudiante = email.toLowerCase().endsWith('@ucb.edu.bo');
    let nombreFinal = nombre.trim();
    if (esEstudiante && !nombreFinal.includes('— Estudiante UCB')) {
      nombreFinal = `${nombreFinal} — Estudiante UCB`;
    }

    const nuevoUsuario = {
      id_usuario: usuarios.length + 1,
      nombre: nombreFinal,
      email: email.trim().toLowerCase(),
      password,
      rol: esEstudiante ? 'estudiante' : rol,
      tipo_usuario: esEstudiante ? 'Estudiante UCB' : 'Usuario Regular',
      avatar: nombreFinal.slice(0, 2).toUpperCase(),
      admin: false,
      plan: esEstudiante ? 'Platea Estudiantil UCB' : 'Sin Membresía',
      tiene_membresia_vigente: esEstudiante,
      fecha_fin_membresia: esEstudiante ? new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString() : null
    };

    const nuevaLista = [...usuarios, nuevoUsuario];
    setUsuarios(nuevaLista);
    localStorage.setItem('teatro_usuarios_db', JSON.stringify(nuevaLista));
    setUsuarioActual(nuevoUsuario);
    return { success: true, user: nuevoUsuario };
  };

  const verificarVigenciaMembresia = (user = usuarioActual) => {
    if (!user || !user.plan || user.plan.toLowerCase().includes('sin') || user.tiene_membresia_vigente === false) {
      return { vigente: false, motivo: 'Sin membresía activa' };
    }
    if (!user.fecha_fin_membresia) {
      return { vigente: true, plan: user.plan };
    }
    const fin = new Date(user.fecha_fin_membresia).getTime();
    const ahora = obtenerFechaSistema().getTime();
    if (ahora >= fin) {
      return { vigente: false, caducada: true, motivo: 'Membresía caducada' };
    }
    return { vigente: true, plan: user.plan, fechaFin: user.fecha_fin_membresia };
  };

  return (
    <AuthContext.Provider
      value={{
        usuarioActual,
        usuarios,
        isAdminMode,
        timeOffsetMs,
        obtenerFechaSistema,
        ajustarTiempoMinutos,
        fijarHoraExacta,
        toggleAdmin,
        login,
        logout,
        register,
        verificarVigenciaMembresia,
        setUsuarioActual
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth debe ser usado dentro de un AuthProvider');
  }
  return context;
}
