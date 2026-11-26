/* Programa: src/App.jsx | Utilidad: Componente raíz React que articula navegación, cartelera, calendario, reseñas y reserva de butacas. */
import React, { useState, useEffect } from 'react';
import { useAuth } from './context/AuthContext';
import { OBRAS_DATA, FUNCIONES_CALENDARIO, RESENAS_SEMILLA, ARTICULOS_CRITICA_SEMILLA } from './data/obrasData';

export default function App() {
  const {
    usuarioActual,
    isAdminMode,
    toggleAdmin,
    obtenerFechaSistema,
    ajustarTiempoMinutos,
    fijarHoraExacta,
    timeOffsetMs,
    login,
    logout,
    register,
    verificarVigenciaMembresia
  } = useAuth();

  
  const [pantallaActual, setPantallaActual] = useState('inicio');

  
  const [horaDisplay, setHoraDisplay] = useState('');
  const [fechaDisplay, setFechaDisplay] = useState('');

  
  const [modalResenasObra, setModalResenasObra] = useState(null);
  const [modalButacasObra, setModalButacasObra] = useState(null);
  const [modalTicket, setModalTicket] = useState(null);
  const [modalVideo, setModalVideo] = useState(null);
  const [modalRelojAdmin, setModalRelojAdmin] = useState(false);
  const [modalAuth, setModalAuth] = useState(false);
  const [modalAuthMode, setModalAuthMode] = useState('login'); 

  
  const [toast, setToast] = useState(null);

  const mostrarNotificacion = (titulo, mensaje) => {
    setToast({ titulo, mensaje });
    setTimeout(() => setToast(null), 4000);
  };

  
  useEffect(() => {
    const timer = setInterval(() => {
      const fecha = obtenerFechaSistema();
      setHoraDisplay(fecha.toTimeString().split(' ')[0]);
      setFechaDisplay(
        fecha.toLocaleDateString('es-BO', {
          weekday: 'short',
          day: '2-digit',
          month: 'short'
        })
      );
    }, 1000);
    return () => clearInterval(timer);
  }, [timeOffsetMs]);

  
  const [telonAbierto, setTelonAbierto] = useState(false);

  
  const [categoriaActiva, setCategoriaActiva] = useState('todos');
  const [busqueda, setBusqueda] = useState('');
  const [favoritos, setFavoritos] = useState(() => {
    try {
      const saved = localStorage.getItem('teatro_favoritos_ids');
      return saved ? JSON.parse(saved) : [1, 4];
    } catch (e) {
      return [1, 4];
    }
  });

  const toggleFavorito = (idObra, e) => {
    e.stopPropagation();
    setFavoritos(prev => {
      const nuevo = prev.includes(idObra) ? prev.filter(id => id !== idObra) : [...prev, idObra];
      localStorage.setItem('teatro_favoritos_ids', JSON.stringify(nuevo));
      return nuevo;
    });
  };

  
  const obrasFiltradas = OBRAS_DATA.filter(obra => {
    const matchCat =
      categoriaActiva === 'todos' ||
      (categoriaActiva === 'transcurridas' ? obra.transcurrida : obra.categoria === categoriaActiva);
    const matchTxt =
      !busqueda ||
      obra.titulo.toLowerCase().includes(busqueda.toLowerCase()) ||
      obra.director.toLowerCase().includes(busqueda.toLowerCase());
    return matchCat && matchTxt;
  });

  
  const verificarEstadoEstreno = (obra) => {
    if (!obra) return { habilitada: false };
    const ahoraMs = obtenerFechaSistema().getTime();
    if (obra.fecha_estreno_iso) {
      const msEstreno = new Date(obra.fecha_estreno_iso).getTime();
      const msDesbloqueo = msEstreno + (3 * 60 * 60 * 1000);
      const fechaDesbloqueo = new Date(msDesbloqueo);
      const yaDesbloqueada = ahoraMs >= msDesbloqueo;
      const msFaltantes = msDesbloqueo - ahoraMs;
      const minsFaltantes = Math.ceil(msFaltantes / 60000);

      return {
        habilitada: yaDesbloqueada,
        estrenada: ahoraMs >= msEstreno,
        textoDesbloqueo: fechaDesbloqueo.toLocaleTimeString('es-BO', { hour: '2-digit', minute: '2-digit' }),
        detalleTiempo: minsFaltantes > 60 ? `${(msFaltantes / 3600000).toFixed(1)} horas` : `${minsFaltantes} minutos`
      };
    }
    return { habilitada: obra.transcurrida === true, estrenada: obra.transcurrida === true };
  };

  
  const usuarioTieneAsistencia = (idObra) => {
    if (!usuarioActual) return false;
    if (usuarioActual.admin === true) return true;
    try {
      const asistencias = JSON.parse(localStorage.getItem('teatro_asistencias_db') || '[]');
      return asistencias.some(a => a.id_obra === idObra && (a.id_usuario === usuarioActual.id_usuario || a.usuario_email === usuarioActual.email));
    } catch (e) {
      return false;
    }
  };

  
  const [butacasSeleccionadas, setButacasSeleccionadas] = useState([]);
  const [asistentes, setAsistentes] = useState([]);

  const toggleButaca = (fila, num) => {
    const id = `${fila}-${num}`;
    setButacasSeleccionadas(prev => {
      if (prev.includes(id)) return prev.filter(b => b !== id);
      if (prev.length >= 3) {
        mostrarNotificacion('Límite de Butacas', 'Solo puedes reservar hasta 3 butacas por función.');
        return prev;
      }
      return [...prev, id];
    });
  };

  
  const confirmarReservaButacas = () => {
    if (butacasSeleccionadas.length === 0) {
      mostrarNotificacion('Selección Requerida', 'Por favor selecciona al menos una butaca.');
      return;
    }
    const codigo = 'RES-UCB-' + Math.floor(1000 + Math.random() * 9000);
    const precioBase = 25.00;
    const ticketData = {
      codigo,
      obra: modalButacasObra.titulo,
      funcion: 'Viernes 28 de Noviembre de 2026 — 19:30 hrs',
      sala: modalButacasObra.sala_original || 'Teatro Michael Donahue UCB · Sala Principal',
      butacas: butacasSeleccionadas,
      titular: usuarioActual?.nombre || 'Invitado',
      asistente1: asistentes[0]?.nombre || usuarioActual?.nombre || 'Invitado Registrado',
      precioTotal: (butacasSeleccionadas.length * precioBase).toFixed(2),
      moneda: 'BOB'
    };

    
    try {
      const asists = JSON.parse(localStorage.getItem('teatro_asistencias_db') || '[]');
      asists.push({
        id_asistencia: asists.length + 1,
        id_usuario: usuarioActual?.id_usuario || 99,
        usuario_nombre: usuarioActual?.nombre || 'Invitado',
        usuario_email: usuarioActual?.email || '',
        id_obra: modalButacasObra.id_obra,
        obra_titulo: modalButacasObra.titulo,
        tipo_asistencia: 'boleto_electronico_confirmado'
      });
      localStorage.setItem('teatro_asistencias_db', JSON.stringify(asists));
    } catch (e) {}

    setModalButacasObra(null);
    setButacasSeleccionadas([]);
    setModalTicket(ticketData);
    mostrarNotificacion('¡Reserva Confirmada!', `Boleto emitido con código ${codigo}`);
  };

  return (
    <div className="teatro-ucb-app dark-cinema">
      {}
      <nav className="navbar" role="banner" style={{ height: 56, minHeight: 56 }}>
        <div className="navbar__inner" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: '100%' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <div
              className="navbar__brand-icon ucb-official-brand-icon"
              style={{
                width: 36,
                height: 36,
                borderRadius: 8,
                background: 'rgba(0,82,137,0.14)',
                border: '1px solid rgba(242,194,48,0.4)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer'
              }}
              title="Escudo Oficial Universidad Católica Boliviana San Pablo"
            >
              <img
                src="assets/images/logo-ucb.png"
                alt="Logo UCB"
                style={{ width: 30, height: 30, objectFit: 'contain' }}
              />
            </div>
            <div style={{ marginLeft: '6px' }}>
              <div className="navbar__brand-name" style={{ fontSize: '1.25rem', fontWeight: 800 }}>
                PRIMER ACTO <b style={{ color: 'var(--color-ucb-dorado, #F2C230)' }}>ACTO</b>
              </div>
              <div className="navbar__brand-sub" style={{ fontSize: '11px', color: '#94A3B8' }}>
                Universidad Católica Boliviana "San Pablo"
              </div>
            </div>
          </div>

          {}
          <div
            id="navbar-reloj-box"
            onClick={() => setModalRelojAdmin(true)}
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              padding: '4px 14px',
              background: 'rgba(255,255,255,0.035)',
              border: '1px solid rgba(242,194,48,0.22)',
              borderRadius: '10px',
              cursor: 'pointer',
              position: 'relative'
            }}
            title="Hacer clic para manipular la fecha y hora del sistema"
          >
            <span style={{ fontFamily: 'monospace', fontSize: 14, fontWeight: 700, color: 'var(--color-ucb-dorado, #F2C230)' }}>
              {horaDisplay || '12:00:00'}
            </span>
            <span style={{ fontSize: '10.5px', color: '#94A3B8', textTransform: 'capitalize' }}>
              {fechaDisplay || 'Hoy'}
            </span>
            {timeOffsetMs !== 0 && (
              <span style={{ position: 'absolute', bottom: -7, background: '#EF4444', color: '#fff', fontSize: '8.5px', fontWeight: 800, padding: '1px 5px', borderRadius: 6 }}>
                SIMULADO
              </span>
            )}
          </div>

          {}
          <ul className="navbar__links" style={{ display: 'flex', listStyle: 'none', gap: '8px', margin: 0, padding: 0 }}>
            {['inicio', 'catalogo', 'calendario', 'membresias', 'perfil'].map((tab) => (
              <li key={tab}>
                <button
                  type="button"
                  className={`navbar__link ${pantallaActual === tab ? 'is-active' : ''}`}
                  onClick={() => setPantallaActual(tab)}
                  style={{
                    background: pantallaActual === tab ? 'var(--color-ucb-dorado, #F2C230)' : 'transparent',
                    color: pantallaActual === tab ? '#0B1020' : '#CBD5E1',
                    border: 'none',
                    padding: '8px 14px',
                    borderRadius: '8px',
                    fontWeight: 700,
                    cursor: 'pointer',
                    textTransform: 'capitalize'
                  }}
                >
                  {tab === 'catalogo' ? 'Catálogo' : tab === 'membresias' ? 'Membresías' : tab}
                </button>
              </li>
            ))}
          </ul>

          {/* Switch Modo Administrador */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div
              className={`admin-switch-container ${isAdminMode ? 'active' : ''}`}
              onClick={toggleAdmin}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                background: isAdminMode ? 'rgba(239,68,68,0.15)' : 'rgba(255,255,255,0.05)',
                border: `1px solid ${isAdminMode ? '#EF4444' : 'rgba(255,255,255,0.15)'}`,
                padding: '4px 10px',
                borderRadius: '20px',
                cursor: 'pointer'
              }}
              title="Alternar rol de Administrador"
            >
              <span style={{ fontSize: '11px', fontWeight: 700, color: isAdminMode ? '#EF4444' : '#94A3B8' }}>
                {isAdminMode ? '🛡️ Admin Activo' : '👤 Modo Usuario'}
              </span>
            </div>

            {usuarioActual ? (
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span style={{ fontSize: '12px', color: '#F8FAFC', fontWeight: 600 }}>{usuarioActual.nombre.split('—')[0]}</span>
                <button
                  type="button"
                  onClick={logout}
                  style={{ background: 'transparent', border: '1px solid rgba(255,255,255,0.2)', color: '#94A3B8', borderRadius: '6px', padding: '4px 8px', fontSize: '11px', cursor: 'pointer' }}
                >
                  Salir
                </button>
              </div>
            ) : (
              <button
                type="button"
                className="btn btn--gold"
                onClick={() => { setModalAuthMode('login'); setModalAuth(true); }}
                style={{ padding: '6px 14px', fontSize: '12px', borderRadius: '8px', fontWeight: 700 }}
              >
                Ingresar
              </button>
            )}
          </div>
        </div>
      </nav>

      {}
      <main style={{ minHeight: '80vh', padding: '2rem 1.5rem' }}>
        {}
        {pantallaActual === 'inicio' && (
          <section className="pantalla-inicio">
            <div className="hero-banner" style={{ position: 'relative', minHeight: 460, borderRadius: 20, overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '3rem', background: '#0B1020', border: '1px solid rgba(242,194,48,0.2)' }}>
              <div style={{ maxWidth: 520, zIndex: 2 }}>
                <span style={{ color: 'var(--color-ucb-dorado, #F2C230)', fontSize: 12, fontWeight: 800, letterSpacing: '2px', textTransform: 'uppercase' }}>
                  TEATRO DIGITAL UCB
                </span>
                <h1 style={{ fontSize: '2.8rem', color: '#F8FAFC', margin: '10px 0', lineHeight: 1.15 }}>
                  El arte teatral se vive <em style={{ color: 'var(--color-ucb-dorado, #F2C230)', fontStyle: 'normal' }}>en cada butaca.</em>
                </h1>
                <p style={{ color: '#94A3B8', fontSize: 14, lineHeight: 1.6, marginBottom: '1.5rem' }}>
                  Producciones escénicas universitarias de alta calidad. Explora obras transcurridas, consulta las reseñas y reserva tus localidades en sala.
                </p>
                <button
                  type="button"
                  className="btn btn--gold"
                  onClick={() => setPantallaActual('catalogo')}
                  style={{ padding: '12px 24px', fontSize: 14, fontWeight: 800, borderRadius: 8, cursor: 'pointer' }}
                >
                  🎭 Explorar Cartelera
                </button>
              </div>

              {}
              <div
                className={`compuerta-portal-wrapper ${telonAbierto ? 'is-open' : ''}`}
                onMouseEnter={() => setTelonAbierto(true)}
                onMouseLeave={() => setTelonAbierto(false)}
                onClick={() => setPantallaActual('catalogo')}
                style={{ zIndex: 2 }}
                title="Pasa el cursor para abrir el telón e ingresar a la Cartelera"
              >
                <div className="compuerta-portal" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <div className={`compuerta-hoja compuerta-hoja--izq ${telonAbierto ? 'is-open' : ''}`} />
                  <div className={`compuerta-hoja compuerta-hoja--der ${telonAbierto ? 'is-open' : ''}`} />
                  <div style={{ textAlign: 'center', zIndex: 1 }}>
                    <span style={{ fontSize: 48, display: 'block' }}>🎭</span>
                    <strong style={{ color: 'var(--color-ucb-dorado, #F2C230)', fontSize: 14, display: 'block', marginTop: 8 }}>
                      ENTRAR A LA CARTELERA
                    </strong>
                  </div>
                </div>
              </div>
            </div>

            {}
            <div style={{ marginTop: '3rem' }}>
              <h2 style={{ color: '#F8FAFC', fontSize: '1.6rem', fontWeight: 800, marginBottom: '1rem' }}>
                ⭐ Obras Teatrales Destacadas
              </h2>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem' }}>
                {OBRAS_DATA.slice(0, 3).map(obra => (
                  <article key={obra.id_obra} className="obra-card" style={{ background: '#131B2E', borderRadius: 14, overflow: 'hidden', border: '1px solid rgba(255,255,255,0.08)' }}>
                    <div
                      style={{ position: 'relative', aspectRatio: '2/3', cursor: 'pointer' }}
                      onClick={() => setModalResenasObra(obra)}
                      title={`Ver reseñas de ${obra.titulo}`}
                    >
                      <img src={obra.poster_url} alt={obra.titulo} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                      <span style={{ position: 'absolute', top: 10, left: 10, background: 'rgba(11,16,32,0.85)', color: '#F8FAFC', fontSize: 11, fontWeight: 700, padding: '3px 8px', borderRadius: 4 }}>
                        {obra.clasificacion}
                      </span>
                    </div>
                    <div style={{ padding: '1.2rem' }}>
                      <h3
                        style={{ fontSize: '1.15rem', color: '#F8FAFC', margin: '0 0 4px', fontWeight: 700, cursor: 'pointer' }}
                        onClick={() => setModalResenasObra(obra)}
                      >
                        {obra.titulo}
                      </h3>
                      <p style={{ color: 'var(--color-ucb-dorado, #F2C230)', fontSize: 12, margin: '0 0 10px' }}>Dir. {obra.director}</p>
                      <div style={{ display: 'flex', gap: '8px' }}>
                        <button
                          type="button"
                          className="btn btn--gold"
                          style={{ flex: 1, padding: '8px 10px', fontSize: 12, fontWeight: 700 }}
                          onClick={() => setModalButacasObra(obra)}
                        >
                          🎟️ Reservar Plaza
                        </button>
                        <button
                          type="button"
                          className="btn btn--outline"
                          style={{ padding: '8px 12px', fontSize: 12, fontWeight: 600, color: '#F8FAFC', border: '1px solid rgba(255,255,255,0.2)' }}
                          onClick={() => setModalResenasObra(obra)}
                        >
                          ⭐ Reseñas
                        </button>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* VISTA: CATÁLOGO */}
        {pantallaActual === 'catalogo' && (
          <section className="pantalla-catalogo">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 16, marginBottom: '2rem' }}>
              <div>
                <span style={{ color: 'var(--color-ucb-dorado, #F2C230)', fontSize: 12, fontWeight: 700 }}>CATÁLOGO REPERTORIO UCB</span>
                <h2 style={{ fontSize: '2.2rem', color: '#F8FAFC', margin: '4px 0 0', fontWeight: 800 }}>Cartelera de Obras</h2>
              </div>
              <input
                type="text"
                placeholder="Buscar por título o director..."
                value={busqueda}
                onChange={e => setBusqueda(e.target.value)}
                style={{ background: '#131B2E', border: '1px solid rgba(255,255,255,0.15)', color: '#F8FAFC', padding: '10px 16px', borderRadius: 8, minWidth: 260 }}
              />
            </div>

            {/* Chips de Categorías */}
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: '2rem' }}>
              {['todos', 'drama', 'comedia', 'musical', 'stand-up', 'clasico', 'transcurridas'].map(cat => (
                <button
                  key={cat}
                  type="button"
                  className={`chip ${categoriaActiva === cat ? 'is-active' : ''}`}
                  onClick={() => setCategoriaActiva(cat)}
                  style={{
                    background: categoriaActiva === cat ? 'var(--color-ucb-dorado, #F2C230)' : 'rgba(255,255,255,0.06)',
                    color: categoriaActiva === cat ? '#0B1020' : '#CBD5E1',
                    border: '1px solid rgba(255,255,255,0.12)',
                    padding: '6px 14px',
                    borderRadius: 20,
                    fontSize: 12,
                    fontWeight: 700,
                    cursor: 'pointer',
                    textTransform: 'capitalize'
                  }}
                >
                  {cat === 'transcurridas' ? 'Temporadas Concluidas' : cat}
                </button>
              ))}
            </div>

            {/* Grilla de Obras */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem' }}>
              {obrasFiltradas.map(obra => {
                const est = verificarEstadoEstreno(obra);
                return (
                  <article key={obra.id_obra} className="obra-card" style={{ background: '#131B2E', borderRadius: 14, overflow: 'hidden', border: '1px solid rgba(255,255,255,0.08)' }}>
                    <div
                      style={{ position: 'relative', aspectRatio: '2/3', cursor: 'pointer' }}
                      onClick={() => setModalResenasObra(obra)}
                      title={`Ver reseñas de ${obra.titulo}`}
                    >
                      <img src={obra.poster_url} alt={obra.titulo} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                      <span style={{ position: 'absolute', top: 10, left: 10, background: 'rgba(11,16,32,0.85)', color: '#F8FAFC', fontSize: 11, fontWeight: 700, padding: '3px 8px', borderRadius: 4 }}>
                        {obra.clasificacion}
                      </span>
                      <button
                        type="button"
                        onClick={(e) => toggleFavorito(obra.id_obra, e)}
                        style={{ position: 'absolute', top: 10, right: 10, background: 'rgba(11,16,32,0.75)', border: 'none', width: 34, height: 34, borderRadius: '50%', color: favoritos.includes(obra.id_obra) ? '#ef4444' : '#fff', cursor: 'pointer', fontSize: 16 }}
                      >
                        {favoritos.includes(obra.id_obra) ? '♥' : '♡'}
                      </button>
                    </div>

                    <div style={{ padding: '1.2rem', display: 'flex', flexDirection: 'column' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', color: '#94A3B8', fontSize: 12, marginBottom: 4 }}>
                        <span>{obra.categoriaNombre}</span>
                        <span>{obra.duracion_min} min</span>
                      </div>
                      <h3
                        style={{ fontSize: '1.15rem', color: '#F8FAFC', margin: '0 0 4px', fontWeight: 700, cursor: 'pointer' }}
                        onClick={() => setModalResenasObra(obra)}
                      >
                        {obra.titulo}
                      </h3>
                      <p style={{ color: 'var(--color-ucb-dorado, #F2C230)', fontSize: 12, margin: '0 0 10px' }}>Dir. {obra.director}</p>

                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
                        <div
                          className="rating-media-pill"
                          onClick={() => setModalResenasObra(obra)}
                          style={{ cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: 6, background: 'rgba(242,194,48,0.08)', padding: '4px 8px', borderRadius: 6, border: '1px solid rgba(242,194,48,0.3)' }}
                        >
                          <span style={{ color: '#F59E0B', fontSize: 12 }}>★★★★★</span>
                          <strong style={{ color: 'var(--color-ucb-dorado, #F2C230)', fontSize: 11 }}>5.0</strong>
                        </div>
                        {!est.habilitada && (
                          <span style={{ fontSize: 11, color: '#F59E0B' }}>
                            Estreno Próximo
                          </span>
                        )}
                      </div>

                      <div style={{ display: 'flex', gap: 6, marginTop: 'auto' }}>
                        <button
                          type="button"
                          className="btn btn--gold"
                          style={{ flex: 1.2, padding: '9px 10px', fontSize: '12.5px', fontWeight: 700 }}
                          onClick={() => setModalButacasObra(obra)}
                        >
                          🎟️ Reservar Plaza
                        </button>
                        <button
                          type="button"
                          className="btn btn--outline"
                          style={{ flex: '0 0 auto', padding: '9px 12px', fontSize: '12.5px', fontWeight: 600, color: '#F8FAFC', border: '1px solid rgba(255,255,255,0.2)' }}
                          onClick={() => setModalResenasObra(obra)}
                          title="Ver reseñas y calificaciones de la obra"
                        >
                          ⭐ Reseñas
                        </button>
                        <button
                          type="button"
                          className="btn btn--outline"
                          style={{ flex: '0 0 auto', padding: '9px 12px', fontSize: '12.5px', fontWeight: 600, color: '#F8FAFC', border: '1px solid rgba(255,255,255,0.2)' }}
                          onClick={() => setModalVideo(obra)}
                        >
                          ▶ Ver
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </section>
        )}

        {/* VISTA: MEMBRESÍAS */}
        {pantallaActual === 'membresias' && (
          <section className="pantalla-membresias" style={{ maxWidth: 960, margin: '0 auto' }}>
            <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
              <span style={{ color: 'var(--color-ucb-dorado, #F2C230)', fontSize: 12, fontWeight: 800, letterSpacing: 2 }}>PLANES DE ACCESO</span>
              <h2 style={{ fontSize: '2.4rem', color: '#F8FAFC', margin: '6px 0 10px', fontWeight: 800 }}>Membresías Primer Acto</h2>
              <p style={{ color: '#94A3B8', fontSize: 14 }}>Acceso a funciones teatrales exclusivas en vivo, grabaciones y reserva preferencial de butacas.</p>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem' }}>
              {/* REGLA ESTRICTA: "Platea Estudiantil UCB" solo visible para usuarios con correo @ucb.edu.bo */}
              {(!usuarioActual || usuarioActual.email.toLowerCase().endsWith('@ucb.edu.bo')) && (
                <div style={{ background: '#131B2E', border: '2px solid var(--color-ucb-dorado, #F2C230)', borderRadius: 16, padding: '2rem', display: 'flex', flexDirection: 'column' }}>
                  <span style={{ background: 'rgba(242,194,48,0.2)', color: 'var(--color-ucb-dorado, #F2C230)', padding: '4px 10px', borderRadius: 12, fontSize: 11, fontWeight: 800, width: 'fit-content', marginBottom: 12 }}>
                    🎓 EXCLUSIVO ESTUDIANTES UCB
                  </span>
                  <h3 style={{ color: '#F8FAFC', fontSize: '1.4rem', margin: '0 0 6px' }}>Platea Estudiantil UCB</h3>
                  <div style={{ fontSize: '2rem', fontWeight: 900, color: 'var(--color-ucb-dorado, #F2C230)', margin: '10px 0' }}>25 BOB <span style={{ fontSize: 13, color: '#94A3B8' }}>/ mes</span></div>
                  <ul style={{ listStyle: 'none', padding: 0, color: '#CBD5E1', fontSize: 13, lineHeight: 1.8, marginBottom: '2rem' }}>
                    <li>✓ Acceso a todas las funciones en vivo</li>
                    <li>✓ Reserva de hasta 3 butacas por función</li>
                    <li>✓ Emisión de comentarios y calificaciones</li>
                  </ul>
                  <button type="button" className="btn btn--gold" style={{ marginTop: 'auto', padding: '12px', fontWeight: 700, borderRadius: 8 }}>
                    Suscribirse con Cuenta UCB
                  </button>
                </div>
              )}

              {/* Plan General Anual */}
              <div style={{ background: '#131B2E', border: '1px solid rgba(255,255,255,0.15)', borderRadius: 16, padding: '2rem', display: 'flex', flexDirection: 'column' }}>
                <span style={{ background: 'rgba(56,189,248,0.15)', color: '#38BDF8', padding: '4px 10px', borderRadius: 12, fontSize: 11, fontWeight: 800, width: 'fit-content', marginBottom: 12 }}>
                  ANUAL PREFERENCIAL
                </span>
                <h3 style={{ color: '#F8FAFC', fontSize: '1.4rem', margin: '0 0 6px' }}>Abono Anual Temporada</h3>
                <div style={{ fontSize: '2rem', fontWeight: 900, color: '#F8FAFC', margin: '10px 0' }}>240 BOB <span style={{ fontSize: 13, color: '#94A3B8' }}>/ año</span></div>
                <ul style={{ listStyle: 'none', padding: 0, color: '#CBD5E1', fontSize: 13, lineHeight: 1.8, marginBottom: '2rem' }}>
                  <li>✓ Acceso ilimitado toda la temporada</li>
                  <li>✓ Butacas preferenciales garantizadas</li>
                  <li>✓ Grabaciones y catálogo histórico</li>
                </ul>
                <button type="button" className="btn btn--gold" style={{ marginTop: 'auto', padding: '12px', fontWeight: 700, borderRadius: 8 }}>
                  Adquirir Abono Anual
                </button>
              </div>

              {/* Pase PPV 24h */}
              <div style={{ background: '#131B2E', border: '1px solid rgba(255,255,255,0.15)', borderRadius: 16, padding: '2rem', display: 'flex', flexDirection: 'column' }}>
                <span style={{ background: 'rgba(168,85,247,0.15)', color: '#A855F7', padding: '4px 10px', borderRadius: 12, fontSize: 11, fontWeight: 800, width: 'fit-content', marginBottom: 12 }}>
                  PASE DIGITAL 24H
                </span>
                <h3 style={{ color: '#F8FAFC', fontSize: '1.4rem', margin: '0 0 6px' }}>Pase Función Única (PPV)</h3>
                <div style={{ fontSize: '2rem', fontWeight: 900, color: '#F8FAFC', margin: '10px 0' }}>35 BOB <span style={{ fontSize: 13, color: '#94A3B8' }}>/ evento</span></div>
                <ul style={{ listStyle: 'none', padding: 0, color: '#CBD5E1', fontSize: 13, lineHeight: 1.8, marginBottom: '2rem' }}>
                  <li>✓ Acceso a 1 función en vivo específica</li>
                  <li>✓ Transmisión en directo HD</li>
                  <li>✓ Sin renovación automática</li>
                </ul>
                <button type="button" className="btn btn--gold" style={{ marginTop: 'auto', padding: '12px', fontWeight: 700, borderRadius: 8 }}>
                  Comprar Pase 24h
                </button>
              </div>
            </div>
          </section>
        )}

        {/* VISTA: PERFIL */}
        {pantallaActual === 'perfil' && (
          <section className="pantalla-perfil" style={{ maxWidth: 760, margin: '0 auto' }}>
            <h2 style={{ fontSize: '2rem', color: '#F8FAFC', fontWeight: 800, marginBottom: '1.5rem' }}>Perfil de Usuario</h2>
            {usuarioActual ? (
              <div style={{ background: '#131B2E', border: '1px solid rgba(255,255,255,0.12)', borderRadius: 16, padding: '2rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: '1.5rem' }}>
                  <div style={{ width: 60, height: 60, borderRadius: '50%', background: 'var(--color-ucb-dorado, #F2C230)', color: '#0B1020', fontSize: 24, fontWeight: 800, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    {usuarioActual.avatar || 'US'}
                  </div>
                  <div>
                    <h3 style={{ color: '#F8FAFC', margin: 0, fontSize: '1.3rem' }}>{usuarioActual.nombre}</h3>
                    <p style={{ color: '#94A3B8', margin: '2px 0 0', fontSize: 13 }}>{usuarioActual.email}</p>
                  </div>
                </div>

                {/* REGLA: Si la membresía está caducada, el recuadro debe quedar en blanco / vacío */}
                {verificarVigenciaMembresia(usuarioActual).vigente ? (
                  <div style={{ background: 'rgba(242,194,48,0.08)', border: '1px solid rgba(242,194,48,0.3)', padding: 16, borderRadius: 10, marginBottom: '1.5rem' }}>
                    <strong style={{ color: 'var(--color-ucb-dorado, #F2C230)', display: 'block', fontSize: 14 }}>Membresía Activa: {usuarioActual.plan}</strong>
                    <span style={{ color: '#CBD5E1', fontSize: 12 }}>Vigente hasta la fecha oficial registrada.</span>
                  </div>
                ) : (
                  <div style={{ padding: 16, borderRadius: 10, marginBottom: '1.5rem', background: 'transparent' }} />
                )}

                <button type="button" className="btn btn--outline" onClick={logout} style={{ color: '#EF4444', borderColor: '#EF4444', padding: '8px 16px', borderRadius: 8, cursor: 'pointer' }}>
                  Cerrar Sesión
                </button>
              </div>
            ) : (
              <p style={{ color: '#94A3B8' }}>No has iniciado sesión.</p>
            )}
          </section>
        )}

        {/* VISTA: CALENDARIO */}
        {pantallaActual === 'calendario' && (
          <section className="pantalla-calendario" style={{ maxWidth: 860, margin: '0 auto' }}>
            <h2 style={{ fontSize: '2.2rem', color: '#F8FAFC', fontWeight: 800, marginBottom: '1.5rem' }}>Calendario Teatral</h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1rem' }}>
              {FUNCIONES_CALENDARIO.map(fn => (
                <div key={fn.id_funcion} style={{ background: '#131B2E', border: '1px solid rgba(255,255,255,0.1)', padding: '1.5rem', borderRadius: 12 }}>
                  <span style={{ color: 'var(--color-ucb-dorado, #F2C230)', fontSize: 11, fontWeight: 700 }}>📅 {fn.fecha_texto} · {fn.horario_texto}</span>
                  <h3 style={{ color: '#F8FAFC', margin: '8px 0 4px', fontSize: '1.2rem' }}>{fn.titulo}</h3>
                  <p style={{ color: '#94A3B8', fontSize: 12, margin: '0 0 14px' }}>📍 {fn.sala}</p>
                  <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                    <button
                      type="button"
                      className="btn btn--gold"
                      onClick={() => {
                        const obra = OBRAS_DATA.find(o => o.id_obra === fn.id_obra);
                        if (obra) setModalButacasObra(obra);
                      }}
                      style={{ padding: '8px 14px', fontSize: 12, fontWeight: 700, borderRadius: 6, cursor: 'pointer' }}
                    >
                      🎟️ Reservar Butacas
                    </button>
                    <button
                      type="button"
                      className="btn btn--outline"
                      onClick={() => {
                        const obra = OBRAS_DATA.find(o => o.id_obra === fn.id_obra);
                        if (obra) setModalResenasObra(obra);
                      }}
                      style={{ padding: '8px 12px', fontSize: 12, fontWeight: 600, borderRadius: 6, cursor: 'pointer', background: 'transparent', border: '1px solid rgba(255,255,255,0.2)', color: '#fff' }}
                    >
                      ⭐ Reseñas
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}
      </main>

      {/* =========================================================================
          3. MODALES DE LA APLICACIÓN
         ========================================================================= */}

      {/* MODAL 1: RESEÑAS Y CALIFICACIONES (Siempre accesible para ver) */}
      {modalResenasObra && (
        <div className="modal-backdrop" onClick={() => setModalResenasObra(null)} style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.85)', zIndex: 10005, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div className="auth-card" onClick={e => e.stopPropagation()} style={{ background: '#0B1020', border: '2px solid var(--color-ucb-dorado, #F2C230)', borderRadius: 16, padding: '2rem', maxWidth: 720, width: '92%', maxHeight: '90vh', overflowY: 'auto' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
              <div>
                <h2 style={{ color: '#F8FAFC', margin: 0, fontSize: '1.4rem' }}>Reseñas: {modalResenasObra.titulo}</h2>
                <span style={{ color: '#94A3B8', fontSize: 12 }}>Dir. {modalResenasObra.director} · {modalResenasObra.categoriaNombre}</span>
              </div>
              <button type="button" onClick={() => setModalResenasObra(null)} style={{ background: 'transparent', border: 'none', color: '#fff', fontSize: 24, cursor: 'pointer' }}>×</button>
            </div>

            {/* Metascore y Audiencia */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, padding: 14, background: '#131B2E', borderRadius: 10, marginBottom: '1.5rem', textAlign: 'center' }}>
              <div>
                <span style={{ fontSize: 11, color: 'var(--color-ucb-dorado, #F2C230)', fontWeight: 700 }}>⭐ AUDIENCIA GENERAL</span>
                <div style={{ fontSize: 36, fontWeight: 900, color: 'var(--color-ucb-dorado, #F2C230)' }}>4.9</div>
                <span style={{ fontSize: 11, color: '#94A3B8' }}>Público Verificado</span>
              </div>
              <div>
                <span style={{ fontSize: 11, color: '#C084FC', fontWeight: 700 }}>🖋️ METASCORE PRENSA</span>
                <div style={{ fontSize: 36, fontWeight: 900, color: '#C084FC' }}>94 <span style={{ fontSize: 14 }}>/ 100</span></div>
                <span style={{ fontSize: 11, color: '#94A3B8' }}>Crítica Especializada</span>
              </div>
            </div>

            {/* Listado de Reseñas Públicas (Siempre visible) */}
            <h4 style={{ color: '#F8FAFC', margin: '0 0 10px', fontSize: 14 }}>Opiniones de la Audiencia:</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: '1.5rem' }}>
              {RESENAS_SEMILLA.filter(r => r.id_obra === modalResenasObra.id_obra).length > 0 ? (
                RESENAS_SEMILLA.filter(r => r.id_obra === modalResenasObra.id_obra).map(r => (
                  <div key={r.id_resena} style={{ background: 'rgba(255,255,255,0.03)', padding: 12, borderRadius: 8, border: '1px solid rgba(255,255,255,0.06)' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                      <strong style={{ color: '#F8FAFC', fontSize: 13 }}>{r.usuario_nombre}</strong>
                      <span style={{ color: '#F59E0B', fontSize: 12 }}>{'★'.repeat(r.calificacion)}</span>
                    </div>
                    <p style={{ color: '#CBD5E1', fontSize: 12.5, margin: 0 }}>"{r.comentario}"</p>
                  </div>
                ))
              ) : (
                <p style={{ color: '#94A3B8', fontSize: 12 }}>Aún no hay reseñas registradas para esta obra.</p>
              )}
            </div>

            {/* Formulario de comentarios: Siempre visible; valida +3h post-estreno y haber visto/asistido al publicar */}
            <div style={{ borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: '1rem' }}>
              <div style={{ background: 'rgba(255,255,255,0.02)', padding: 16, borderRadius: 10 }}>
                <strong style={{ color: '#F8FAFC', display: 'block', marginBottom: 8, fontSize: 13 }}>Dejar tu Comentario sobre la Obra:</strong>
                <textarea id="react-resena-texto" placeholder="Comparte tu apreciación escénica..." style={{ width: '100%', background: '#131B2E', border: '1px solid rgba(255,255,255,0.15)', color: '#F8FAFC', padding: 10, borderRadius: 6, minHeight: 70 }} />
                <button
                  type="button"
                  className="btn btn--gold"
                  style={{ marginTop: 8, padding: '8px 16px', fontWeight: 700, borderRadius: 6 }}
                  onClick={() => {
                    const est = verificarEstadoEstreno(modalResenasObra);
                    if (!est.habilitada) {
                      mostrarNotificacion('Acción denegada', `Aún no han pasado 3 horas desde el estreno de la obra (faltan ${est.detalleTiempo}).`);
                      return;
                    }
                    if (!usuarioTieneAsistencia(modalResenasObra.id_obra)) {
                      mostrarNotificacion('Acción denegada', 'Debes haber visto la obra o asistido a su función para poder comentar.');
                      return;
                    }
                    mostrarNotificacion('Reseña Publicada', 'Tu comentario fue registrado correctamente.');
                  }}
                >
                  Publicar Comentario
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* MODAL 2: SELECCIÓN DE BUTACAS (Combo Box inactivo de fecha y hora) */}
      {modalButacasObra && (
        <div className="modal-backdrop" onClick={() => setModalButacasObra(null)} style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.85)', zIndex: 10005, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div className="auth-card" onClick={e => e.stopPropagation()} style={{ background: '#0B1020', border: '2px solid var(--color-ucb-dorado, #F2C230)', borderRadius: 16, padding: '2rem', maxWidth: 760, width: '92%', maxHeight: '90vh', overflowY: 'auto' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
              <div>
                <h2 style={{ color: '#F8FAFC', margin: 0, fontSize: '1.4rem' }}>Seleccionar Butacas Teatrales</h2>
                <span style={{ color: '#94A3B8', fontSize: 12 }}>{modalButacasObra.titulo} · Máximo 3 entradas por usuario</span>
              </div>
              <button type="button" onClick={() => setModalButacasObra(null)} style={{ background: 'transparent', border: 'none', color: '#fff', fontSize: 24, cursor: 'pointer' }}>×</button>
            </div>

            {/* REGLA ESTRICTA: El combo box de fecha y función teatral debe estar inactivo, solo mostrar mensaje de fecha y hora */}
            <div style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 10, padding: 12, marginBottom: '1.5rem' }}>
              <label style={{ display: 'block', fontSize: 11, color: '#CBD5E1', fontWeight: 700, marginBottom: 4 }}>Fecha y Función Teatral (Fijada):</label>
              <div
                id="display-butacas-funcion"
                style={{
                  width: '100%',
                  padding: '9px 12px',
                  background: 'rgba(255,255,255,0.04)',
                  border: '1px solid rgba(255,255,255,0.15)',
                  borderRadius: 8,
                  color: '#F8FAFC',
                  fontSize: 12,
                  display: 'flex',
                  alignItems: 'center',
                  gap: 8,
                  cursor: 'default',
                  userSelect: 'none'
                }}
              >
                <span>📅</span>
                <span style={{ color: 'var(--color-ucb-dorado, #F2C230)', fontWeight: 700 }}>
                  Viernes 28 de Noviembre de 2026 — 19:30 hrs
                </span>
              </div>
            </div>

            {/* Escenario */}
            <div style={{ textAlign: 'center', marginBottom: '1.5rem' }}>
              <div style={{ height: 4, background: 'var(--color-ucb-dorado, #F2C230)', borderRadius: 2, marginBottom: 4 }} />
              <span style={{ fontSize: 11, color: '#94A3B8', letterSpacing: 2 }}>ESCENARIO PRINCIPAL</span>
            </div>

            {/* Mapa de Butacas */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8, alignItems: 'center', marginBottom: '1.5rem' }}>
              {['A', 'B', 'C', 'D'].map(fila => (
                <div key={fila} style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
                  <span style={{ width: 20, color: '#94A3B8', fontSize: 12, fontWeight: 700 }}>{fila}</span>
                  {[1, 2, 3, 4, 5, 6, 7, 8].map(num => {
                    const id = `${fila}-${num}`;
                    const sel = butacasSeleccionadas.includes(id);
                    return (
                      <button
                        key={id}
                        type="button"
                        onClick={() => toggleButaca(fila, num)}
                        style={{
                          width: 32,
                          height: 32,
                          borderRadius: 6,
                          background: sel ? 'var(--color-ucb-dorado, #F2C230)' : 'rgba(255,255,255,0.12)',
                          color: sel ? '#0B1020' : '#F8FAFC',
                          border: 'none',
                          fontSize: 11,
                          fontWeight: 700,
                          cursor: 'pointer'
                        }}
                      >
                        {num}
                      </button>
                    );
                  })}
                </div>
              ))}
            </div>

            {/* Resumen y Botón Continuar */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: 14 }}>
              <div>
                <span style={{ color: '#94A3B8', fontSize: 12 }}>Seleccionadas: </span>
                <strong style={{ color: '#F8FAFC' }}>{butacasSeleccionadas.join(', ') || 'Ninguna'}</strong>
              </div>
              <button
                type="button"
                className="btn btn--gold"
                onClick={confirmarReservaButacas}
                disabled={butacasSeleccionadas.length === 0}
                style={{ padding: '10px 20px', fontWeight: 800, borderRadius: 8, cursor: 'pointer' }}
              >
                Confirmar Reserva
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL 3: BOLETO ELECTRÓNICO CONFIRMADO (Precio BOB y Nombre de Asistente #1) */}
      {modalTicket && (
        <div className="modal-backdrop" onClick={() => setModalTicket(null)} style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.85)', zIndex: 10006, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div className="auth-card" onClick={e => e.stopPropagation()} style={{ background: '#0B1020', border: '2px solid var(--color-ucb-dorado, #F2C230)', borderRadius: 16, padding: '2rem', maxWidth: 460, width: '90%' }}>
            <div style={{ textAlign: 'center', borderBottom: '1px dashed rgba(255,255,255,0.2)', paddingBottom: 14, marginBottom: 14 }}>
              <span style={{ fontSize: 32 }}>🎟️</span>
              <h3 style={{ color: '#F8FAFC', margin: '4px 0 2px' }}>Boleto Electrónico de Entrada</h3>
              <span style={{ color: 'var(--color-ucb-dorado, #F2C230)', fontSize: 13, fontWeight: 800 }}>Código: {modalTicket.codigo}</span>
            </div>

            <div style={{ fontSize: 13, color: '#CBD5E1', display: 'flex', flexDirection: 'column', gap: 8, marginBottom: 16 }}>
              <div><strong>Obra:</strong> {modalTicket.obra}</div>
              <div><strong>Función:</strong> {modalTicket.funcion}</div>
              <div><strong>Sala:</strong> {modalTicket.sala}</div>
              <div><strong>Butacas:</strong> {modalTicket.butacas.join(', ')}</div>
              <div><strong>Asistente #1: </strong> <span style={{ color: 'var(--color-ucb-dorado, #F2C230)', fontWeight: 700 }}>{modalTicket.asistente1}</span></div>
              <div><strong>Importe Total:</strong> <span style={{ color: '#22C55E', fontWeight: 800 }}>{modalTicket.precioTotal} {modalTicket.moneda}</span></div>
            </div>

            <button type="button" className="btn btn--gold" onClick={() => setModalTicket(null)} style={{ width: '100%', padding: '10px', fontWeight: 800, borderRadius: 8 }}>
              Aceptar y Cerrar
            </button>
          </div>
        </div>
      )}

      {/* MODAL 4: CONTROL DE TIEMPO ADMIN */}
      {modalRelojAdmin && (
        <div className="modal-backdrop" onClick={() => setModalRelojAdmin(false)} style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.85)', zIndex: 10007, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div className="auth-card" onClick={e => e.stopPropagation()} style={{ background: '#0B1020', border: '2px solid var(--color-ucb-dorado, #F2C230)', borderRadius: 16, padding: '2rem', maxWidth: 440, width: '90%' }}>
            <h3 style={{ color: '#F8FAFC', margin: '0 0 10px' }}>⏱️ Simulación de Reloj del Sistema</h3>
            <p style={{ color: '#94A3B8', fontSize: 12, marginBottom: 14 }}>
              Adelanta o retrocede el tiempo para probar la ventana de 3 horas de las reseñas y la vigencia de membresías.
            </p>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, marginBottom: 14 }}>
              <button type="button" className="btn btn--outline" onClick={() => ajustarTiempoMinutos(60)} style={{ padding: 8, fontSize: 12, color: '#fff' }}>+1 Hora</button>
              <button type="button" className="btn btn--outline" onClick={() => ajustarTiempoMinutos(180)} style={{ padding: 8, fontSize: 12, color: 'var(--color-ucb-dorado, #F2C230)', fontWeight: 700 }}>+3 Horas (+3h)</button>
              <button type="button" className="btn btn--outline" onClick={() => ajustarTiempoMinutos(1440)} style={{ padding: 8, fontSize: 12, color: '#fff' }}>+1 Día</button>
              <button type="button" className="btn btn--outline" onClick={() => ajustarTiempoMinutos(-timeOffsetMs / 60000)} style={{ padding: 8, fontSize: 12, color: '#EF4444' }}>Restablecer</button>
            </div>
            <button type="button" className="btn btn--gold" onClick={() => setModalRelojAdmin(false)} style={{ width: '100%', padding: 8, fontWeight: 700 }}>
              Cerrar
            </button>
          </div>
        </div>
      )}

      {/* MODAL 5: VIDEO CINEMA */}
      {modalVideo && (
        <div className="modal-backdrop" onClick={() => setModalVideo(null)} style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.92)', zIndex: 10008, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div className="auth-card" onClick={e => e.stopPropagation()} style={{ background: '#0B1020', borderRadius: 16, padding: '1.5rem', maxWidth: 800, width: '95%' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 10 }}>
              <h3 style={{ color: '#F8FAFC', margin: 0 }}>▶ Función Grabada: {modalVideo.titulo}</h3>
              <button type="button" onClick={() => setModalVideo(null)} style={{ background: 'transparent', border: 'none', color: '#fff', fontSize: 24, cursor: 'pointer' }}>×</button>
            </div>
            <div style={{ position: 'relative', aspectRatio: '16/9', background: '#000', borderRadius: 8, overflow: 'hidden' }}>
              <iframe
                src={modalVideo.video_url}
                title={modalVideo.titulo}
                style={{ width: '100%', height: '100%', border: 'none' }}
                allow="autoplay; encrypted-media"
                allowFullScreen
              />
            </div>
            <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: 12 }}>
              <button
                type="button"
                onClick={() => {
                  const obra = modalVideo;
                  setModalVideo(null);
                  setModalResenasObra(obra);
                }}
                style={{ padding: '8px 14px', fontSize: 12, fontWeight: 600, borderRadius: 6, cursor: 'pointer', background: 'transparent', border: '1px solid rgba(242,194,48,0.5)', color: '#F2C230' }}
              >
                ⭐ Ver Reseñas de esta Obra
              </button>
            </div>
          </div>
        </div>
      )}

      {/* TOAST DE NOTIFICACIONES */}
      {toast && (
        <div style={{ position: 'fixed', bottom: 24, right: 24, background: '#131B2E', border: '1.5px solid var(--color-ucb-dorado, #F2C230)', padding: '12px 20px', borderRadius: 10, boxShadow: '0 8px 30px rgba(0,0,0,0.6)', zIndex: 10010 }}>
          <strong style={{ color: 'var(--color-ucb-dorado, #F2C230)', display: 'block', fontSize: 13 }}>{toast.titulo}</strong>
          <span style={{ color: '#CBD5E1', fontSize: 12 }}>{toast.mensaje}</span>
        </div>
      )}
    </div>
  );
}
