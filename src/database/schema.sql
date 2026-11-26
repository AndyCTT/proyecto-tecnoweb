-- Programa: src/database/schema.sql | Utilidad: Definición DDL del esquema relacional completo de la base de datos Teatro UCB (tablas, llaves, restricciones y vistas).


CREATE SCHEMA IF NOT EXISTS teatro;
SET search_path TO teatro, public;

DROP VIEW IF EXISTS vista_bitacora_reciente CASCADE;
DROP VIEW IF EXISTS vista_recaudacion_por_obra CASCADE;
DROP VIEW IF EXISTS vista_estudiantes_ucb_beneficiados CASCADE;
DROP VIEW IF EXISTS vista_aforo_critico CASCADE;
DROP VIEW IF EXISTS vista_obras_mejor_valoradas CASCADE;
DROP VIEW IF EXISTS vista_usuarios_membresias CASCADE;
DROP VIEW IF EXISTS vista_reservas_detalladas CASCADE;
DROP VIEW IF EXISTS vista_funciones_disponibles CASCADE;
DROP VIEW IF EXISTS vista_criticas_especializadas CASCADE;
DROP VIEW IF EXISTS vista_obras_con_metascore CASCADE;
DROP VIEW IF EXISTS vista_obras_cartelera CASCADE;
DROP VIEW IF EXISTS vista_obras_calificaciones CASCADE;

DROP TABLE IF EXISTS puntos_espectador       CASCADE;
DROP TABLE IF EXISTS bitacora_sistema        CASCADE;
DROP TABLE IF EXISTS articulos_critica       CASCADE;
DROP TABLE IF EXISTS resenas                 CASCADE;
DROP TABLE IF EXISTS reservas_plazas         CASCADE;
DROP TABLE IF EXISTS funciones_teatro        CASCADE;
DROP TABLE IF EXISTS mensajes_contacto       CASCADE;
DROP TABLE IF EXISTS favoritos               CASCADE;
DROP TABLE IF EXISTS historial_reproduccion  CASCADE;
DROP TABLE IF EXISTS elenco                  CASCADE;
DROP TABLE IF EXISTS pagos                   CASCADE;
DROP TABLE IF EXISTS suscripciones           CASCADE;
DROP TABLE IF EXISTS obras                   CASCADE;
DROP TABLE IF EXISTS categorias              CASCADE;
DROP TABLE IF EXISTS planes                  CASCADE;
DROP TABLE IF EXISTS usuarios                CASCADE;

-- Bloque de tabla usuarios: almacena cuentas, roles y membresías de Teatro UCB
CREATE TABLE usuarios (
    id_usuario              SERIAL PRIMARY KEY,
    nombre                  VARCHAR(100)  NOT NULL,
    email                   VARCHAR(150)  NOT NULL UNIQUE,
    password_key            VARCHAR(255)  NOT NULL,
    rol                     VARCHAR(35)   NOT NULL DEFAULT 'espectador_regular'
                            CHECK (rol IN ('director','administrador','espectador_regular','cliente','usuario','espectador_universitario','estudiante','docente','critico','critico_teatral')),
    tipo_usuario            VARCHAR(70)   NOT NULL DEFAULT 'Usuario Espectador Regular'
                            CHECK (tipo_usuario IN ('Director', 'Director / Administrador', 'Usuario Espectador Regular', 'Usuario Regular / Cliente', 'Espectador Universitario / Estudiante Regular UCB', 'Crítico Teatral / Prensa Especializada')),
    tipo_membresia          VARCHAR(60)   NOT NULL DEFAULT 'Sin Membresía Activa',
    tiene_membresia_vigente BOOLEAN       NOT NULL DEFAULT FALSE,
    admin                   BOOLEAN       NOT NULL DEFAULT FALSE,
    foto_perfil             VARCHAR(255)  NOT NULL DEFAULT 'img/avatars/default.png',
    estado                  VARCHAR(20)   NOT NULL DEFAULT 'activo'
                            CHECK (estado IN ('activo','inactivo','suspendido')),
    creado_en               TIMESTAMPTZ   DEFAULT CURRENT_TIMESTAMP,
    actualizado_en          TIMESTAMPTZ   DEFAULT CURRENT_TIMESTAMP
);
COMMENT ON TABLE  usuarios IS 'Cuentas de usuario registradas con reconocimiento de 3 roles específicos: Director, Espectador Regular y Estudiante UCB';

CREATE TABLE planes (
    id_plan         SERIAL PRIMARY KEY,
    nombre          VARCHAR(50)   NOT NULL,
    slug            VARCHAR(50)   NOT NULL UNIQUE,
    precio          NUMERIC(10,2) NOT NULL CHECK (precio >= 0),
    moneda          VARCHAR(3)    NOT NULL DEFAULT 'BOB',
    duracion_dias   INT           NOT NULL CHECK (duracion_dias > 0),
    descripcion     TEXT          NOT NULL,
    activo          BOOLEAN       NOT NULL DEFAULT TRUE,
    creado_en       TIMESTAMPTZ   DEFAULT CURRENT_TIMESTAMP
);
COMMENT ON TABLE planes IS 'Planes de suscripción y pases PPV oficiales de Teatro UCB (Estudiantil 99 BOB, Plan Anual 549 BOB, Pase 59 BOB)';

CREATE TABLE categorias (
    id_categoria    SERIAL PRIMARY KEY,
    nombre          VARCHAR(50)  NOT NULL UNIQUE,
    slug            VARCHAR(50)  NOT NULL UNIQUE,
    descripcion     TEXT         NOT NULL,
    orden           INT          NOT NULL DEFAULT 0,
    activo          BOOLEAN      NOT NULL DEFAULT TRUE,
    creado_en       TIMESTAMPTZ  DEFAULT CURRENT_TIMESTAMP
);
COMMENT ON TABLE categorias IS 'Géneros teatrales para clasificación del repertorio escénico';

-- Bloque de tabla obras: catálogo maestro de producciones teatrales
CREATE TABLE obras (
    id_obra         SERIAL PRIMARY KEY,
    id_categoria    INT           NOT NULL,
    titulo          VARCHAR(150)  NOT NULL,
    slug            VARCHAR(150)  NOT NULL UNIQUE,
    sinopsis        TEXT          NOT NULL,
    duracion_min    INT           NOT NULL CHECK (duracion_min > 0),
    director        VARCHAR(100)  NOT NULL,
    dramaturgo      VARCHAR(100)  NOT NULL,
    anio_estreno    INT           NOT NULL CHECK (anio_estreno BETWEEN 1900 AND 2100),
    portada_url     VARCHAR(255)  NOT NULL,
    video_url       VARCHAR(255)  NOT NULL,
    video_backup_url VARCHAR(255) DEFAULT '',
    trailer_url     VARCHAR(255)  NOT NULL,
    es_destacada    BOOLEAN       NOT NULL DEFAULT FALSE,
    visible         BOOLEAN       NOT NULL DEFAULT TRUE,
    precio_base     NUMERIC(10,2) NOT NULL DEFAULT 50.00 CHECK (precio_base >= 0),
    veces_interpretada INT        NOT NULL DEFAULT 12 CHECK (veces_interpretada >= 0),
    veces_emitida   INT           NOT NULL DEFAULT 12 CHECK (veces_emitida >= 0),
    creado_en       TIMESTAMPTZ   DEFAULT CURRENT_TIMESTAMP,
    actualizado_en  TIMESTAMPTZ   DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_obras_categoria FOREIGN KEY (id_categoria) REFERENCES categorias(id_categoria) ON UPDATE CASCADE
);
COMMENT ON TABLE obras IS 'Catálogo oficial de producciones teatrales gestionadas por el Director';

-- Bloque de tabla funciones_teatro: programación de fechas, horarios y aforos
CREATE TABLE funciones_teatro (
    id_funcion          SERIAL PRIMARY KEY,
    id_obra             INT           NOT NULL,
    fecha_funcion       TIMESTAMPTZ   NOT NULL,
    sala                VARCHAR(120)  NOT NULL DEFAULT 'Teatro Michael Donahue UCB · Sala Principal',
    ciudad              VARCHAR(50)   NOT NULL DEFAULT 'La Paz',
    aforo_total         INT           NOT NULL DEFAULT 100 CHECK (aforo_total > 0),
    aforo_disponible    INT           NOT NULL DEFAULT 100 CHECK (aforo_disponible >= 0),
    precio_entrada      NUMERIC(10,2) NOT NULL DEFAULT 50.00 CHECK (precio_entrada >= 0),
    estado              VARCHAR(20)   NOT NULL DEFAULT 'programada'
                        CHECK (estado IN ('programada','en_curso','concluida','cancelada')),
    creado_en           TIMESTAMPTZ   DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_fn_obra FOREIGN KEY (id_obra) REFERENCES obras(id_obra) ON DELETE CASCADE ON UPDATE CASCADE
);
COMMENT ON TABLE funciones_teatro IS 'Programación de funciones con capacidad y control en tiempo real de butacas disponibles';

CREATE TABLE suscripciones (
    id_suscripcion  SERIAL PRIMARY KEY,
    id_usuario      INT         NOT NULL,
    id_plan         INT         NOT NULL,
    fecha_inicio    TIMESTAMPTZ NOT NULL,
    fecha_fin       TIMESTAMPTZ NOT NULL,
    estado          VARCHAR(20) NOT NULL DEFAULT 'activa'
                    CHECK (estado IN ('activa','cancelada','vencida','pendiente')),
    renovacion_auto BOOLEAN     NOT NULL DEFAULT TRUE,
    creado_en       TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_susc_usuario FOREIGN KEY (id_usuario) REFERENCES usuarios(id_usuario) ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT fk_susc_plan    FOREIGN KEY (id_plan)    REFERENCES planes(id_plan)       ON UPDATE CASCADE
);

CREATE TABLE pagos (
    id_pago         SERIAL PRIMARY KEY,
    id_usuario      INT           NOT NULL,
    id_suscripcion  INT,
    monto           NUMERIC(10,2) NOT NULL CHECK (monto >= 0),
    moneda          VARCHAR(3)    NOT NULL DEFAULT 'BOB',
    metodo_pago     VARCHAR(30)   NOT NULL DEFAULT 'qr'
                    CHECK (metodo_pago IN ('tarjeta_credito','tarjeta_debito','qr','transferencia','tigo_money')),
    referencia_pago VARCHAR(100)  NOT NULL UNIQUE,
    estado          VARCHAR(20)   NOT NULL DEFAULT 'completado'
                    CHECK (estado IN ('completado','pendiente','fallido','reembolsado')),
    creado_en       TIMESTAMPTZ   DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_pagos_usuario     FOREIGN KEY (id_usuario)     REFERENCES usuarios(id_usuario)     ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT fk_pagos_suscripcion FOREIGN KEY (id_suscripcion) REFERENCES suscripciones(id_suscripcion) ON DELETE SET NULL ON UPDATE CASCADE
);

CREATE TABLE elenco (
    id_elenco       SERIAL PRIMARY KEY,
    id_obra         INT          NOT NULL,
    nombre_actor    VARCHAR(100) NOT NULL,
    personaje       VARCHAR(100) NOT NULL,
    orden           INT          NOT NULL DEFAULT 0,
    foto_actor      VARCHAR(255) NOT NULL DEFAULT 'img/actors/default.png',
    CONSTRAINT fk_elenco_obra FOREIGN KEY (id_obra) REFERENCES obras(id_obra) ON DELETE CASCADE ON UPDATE CASCADE
);

CREATE TABLE historial_reproduccion (
    id_historial        SERIAL PRIMARY KEY,
    id_usuario          INT         NOT NULL,
    id_obra             INT         NOT NULL,
    segundo_pausa       INT         NOT NULL DEFAULT 0,
    completado          BOOLEAN     NOT NULL DEFAULT FALSE,
    actualizado_en      TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT uq_usuario_obra UNIQUE (id_usuario, id_obra),
    CONSTRAINT fk_hist_usuario FOREIGN KEY (id_usuario) REFERENCES usuarios(id_usuario) ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT fk_hist_obra    FOREIGN KEY (id_obra)    REFERENCES obras(id_obra)        ON DELETE CASCADE ON UPDATE CASCADE
);

CREATE TABLE favoritos (
    id_favorito     SERIAL PRIMARY KEY,
    id_usuario      INT         NOT NULL,
    id_obra         INT         NOT NULL,
    agregado_en     TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT uq_fav_usuario_obra UNIQUE (id_usuario, id_obra),
    CONSTRAINT fk_fav_usuario FOREIGN KEY (id_usuario) REFERENCES usuarios(id_usuario) ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT fk_fav_obra    FOREIGN KEY (id_obra)    REFERENCES obras(id_obra)        ON DELETE CASCADE ON UPDATE CASCADE
);

CREATE TABLE mensajes_contacto (
    id_mensaje      SERIAL PRIMARY KEY,
    nombre          VARCHAR(100) NOT NULL,
    email           VARCHAR(150) NOT NULL,
    telefono        VARCHAR(30)  DEFAULT '',
    asunto          VARCHAR(150) NOT NULL,
    mensaje         TEXT         NOT NULL,
    leido           BOOLEAN      NOT NULL DEFAULT FALSE,
    creado_en       TIMESTAMPTZ  DEFAULT CURRENT_TIMESTAMP
);

-- Bloque de tabla reservas_plazas: boletos emitidos y confirmación independiente por asistente
CREATE TABLE reservas_plazas (
    id_reserva              SERIAL PRIMARY KEY,
    id_usuario              INT           NOT NULL,
    id_obra                 INT           NOT NULL,
    id_funcion              INT,
    codigo_reserva          VARCHAR(60)   NOT NULL UNIQUE,
    asiento_plaza           VARCHAR(50)   NOT NULL,
    fila                    VARCHAR(5)    NOT NULL DEFAULT 'A',
    columna                 INT           NOT NULL CHECK (columna BETWEEN 1 AND 20),
    asistente_nombre        VARCHAR(150)  NOT NULL,
    asistente_email         VARCHAR(150)  DEFAULT '',
    id_usuario_asistente    INT           NULL,
    tipo_asistente          VARCHAR(30)   NOT NULL DEFAULT 'regular_invitado'
                            CHECK (tipo_asistente IN ('universitario_ucb', 'regular_registrado', 'regular_invitado')),
    confirmacion_asistencia VARCHAR(20)   NOT NULL DEFAULT 'pendiente'
                            CHECK (confirmacion_asistencia IN ('confirmada', 'pendiente', 'rechazada')),
    es_estudiante_ucb       BOOLEAN       NOT NULL DEFAULT FALSE,
    descuento_aplicado      NUMERIC(10,2) NOT NULL DEFAULT 0.00 CHECK (descuento_aplicado >= 0),
    precio_final            NUMERIC(10,2) NOT NULL DEFAULT 50.00 CHECK (precio_final >= 0),
    fecha_funcion           TIMESTAMPTZ   NOT NULL,
    estado                  VARCHAR(30)   NOT NULL DEFAULT 'pendiente'
                            CHECK (estado IN ('confirmada', 'pendiente', 'cancelada', 'asistida')),
    creado_en               TIMESTAMPTZ   DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_res_usuario FOREIGN KEY (id_usuario) REFERENCES usuarios(id_usuario) ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT fk_res_obra    FOREIGN KEY (id_obra)    REFERENCES obras(id_obra)        ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT fk_res_funcion FOREIGN KEY (id_funcion) REFERENCES funciones_teatro(id_funcion) ON DELETE SET NULL ON UPDATE CASCADE,
    CONSTRAINT fk_res_asistente_usr FOREIGN KEY (id_usuario_asistente) REFERENCES usuarios(id_usuario) ON DELETE SET NULL ON UPDATE CASCADE
);
COMMENT ON TABLE reservas_plazas IS 'Reservas de butacas con confirmación cruzada de asistencia grupal y tarifas diferenciadas (Estudiante UCB 50% desc, Regular Registrado 4 BOB desc, Regular No Registrado precio regular 50 BOB)';





-- Bloque de tabla asistencias: relación entre usuarios y obras para evidenciar asistencia en sala
CREATE TABLE asistencias (
    id_asistencia       SERIAL PRIMARY KEY,
    id_usuario          INT          NOT NULL,
    id_obra             INT          NOT NULL,
    id_funcion          INT          NULL,
    id_reserva          INT          NULL,
    codigo_reserva      VARCHAR(60)  DEFAULT '',
    asiento             VARCHAR(50)  DEFAULT '',
    fecha_asistencia    TIMESTAMPTZ  NOT NULL DEFAULT CURRENT_TIMESTAMP,
    metodo_verificacion VARCHAR(50)  NOT NULL DEFAULT 'escaneo_qr_sala'
                        CHECK (metodo_verificacion IN ('escaneo_qr_sala', 'acreditacion_prensa', 'registro_boleteria', 'asistencia_confirmada')),
    verificado_por      VARCHAR(100) DEFAULT 'Control de Acceso UCB',
    CONSTRAINT fk_asis_usuario FOREIGN KEY (id_usuario) REFERENCES usuarios(id_usuario) ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT fk_asis_obra    FOREIGN KEY (id_obra)    REFERENCES obras(id_obra)        ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT fk_asis_funcion FOREIGN KEY (id_funcion) REFERENCES funciones_teatro(id_funcion) ON DELETE SET NULL ON UPDATE CASCADE,
    CONSTRAINT fk_asis_reserva FOREIGN KEY (id_reserva) REFERENCES reservas_plazas(id_reserva) ON DELETE SET NULL ON UPDATE CASCADE
);
COMMENT ON TABLE asistencias IS 'Evidencia de asistencia a la sala teatral que habilita la publicación de reseñas y comentarios';

-- Bloque de tabla resenas: comentarios y calificaciones del público sobre las obras
CREATE TABLE resenas (
    id_resena           SERIAL PRIMARY KEY,
    id_obra             INT         NOT NULL,
    id_usuario          INT         NOT NULL,
    calificacion        INT         NOT NULL CHECK (calificacion BETWEEN 1 AND 5),
    titulo              VARCHAR(150),
    comentario          TEXT        NOT NULL,
    fecha_resena        TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_resena_obra    FOREIGN KEY (id_obra)    REFERENCES obras(id_obra)    ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT fk_resena_usuario FOREIGN KEY (id_usuario) REFERENCES usuarios(id_usuario) ON DELETE CASCADE ON UPDATE CASCADE
);
COMMENT ON TABLE resenas IS 'Reseñas públicas y valoraciones de 1 a 5 estrellas para obras teatrales';

CREATE TABLE articulos_critica (
    id_articulo         SERIAL PRIMARY KEY,
    id_obra             INT           NOT NULL,
    id_usuario          INT           NOT NULL,
    medio_prensa        VARCHAR(120)  NOT NULL DEFAULT 'Prensa Teatral Especializada',
    puntuacion_100      INT           NOT NULL CHECK (puntuacion_100 BETWEEN 0 AND 100),
    titulo_articulo     VARCHAR(200)  NOT NULL,
    articulo_detalle    TEXT          NOT NULL,
    veredicto_asertivo  VARCHAR(255)  NOT NULL,
    es_destacado        BOOLEAN       NOT NULL DEFAULT FALSE,
    fecha_publicacion   TIMESTAMPTZ   DEFAULT CURRENT_TIMESTAMP,
    actualizado_en      TIMESTAMPTZ   DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_critica_obra    FOREIGN KEY (id_obra)    REFERENCES obras(id_obra)    ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT fk_critica_usuario FOREIGN KEY (id_usuario) REFERENCES usuarios(id_usuario) ON DELETE CASCADE ON UPDATE CASCADE
);
COMMENT ON TABLE articulos_critica IS 'Artículos detallados y evaluaciones asertivas de Críticos Teatrales evaluados en escala de 0 a 100 puntos';

CREATE TABLE bitacora_sistema (
    id_bitacora         SERIAL PRIMARY KEY,
    usuario             VARCHAR(150) NOT NULL DEFAULT 'sistema',
    accion              VARCHAR(50)  NOT NULL, 
    tabla_afectada      VARCHAR(60)  NOT NULL,
    registro_id         VARCHAR(60),
    detalle             TEXT,
    ip_origen           VARCHAR(45)  DEFAULT '127.0.0.1',
    creado_en           TIMESTAMPTZ  DEFAULT CURRENT_TIMESTAMP
);
COMMENT ON TABLE bitacora_sistema IS 'Bitácora central de auditoría que registra automáticamente operaciones críticas del sistema';

CREATE TABLE puntos_espectador (
    id_punto            SERIAL PRIMARY KEY,
    id_usuario          INT          NOT NULL UNIQUE,
    puntos_acumulados   INT          NOT NULL DEFAULT 0 CHECK (puntos_acumulados >= 0),
    actualizado_en      TIMESTAMPTZ  DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_pts_usuario FOREIGN KEY (id_usuario) REFERENCES usuarios(id_usuario) ON DELETE CASCADE ON UPDATE CASCADE
);
COMMENT ON TABLE puntos_espectador IS 'Balance de puntos de fidelidad para espectadores teatrales (1 punto por cada 10 BOB gastados)';

CREATE TABLE notificaciones (
    id_notificacion         SERIAL PRIMARY KEY,
    id_usuario              INT           NOT NULL,
    id_reserva              INT           NULL,
    titulo                  VARCHAR(160)  NOT NULL,
    mensaje                 TEXT          NOT NULL,
    tipo                    VARCHAR(40)   NOT NULL DEFAULT 'recordatorio_plaza'
                            CHECK (tipo IN ('recordatorio_plaza', 'convocatoria_obra', 'confirmacion_asistencia', 'sistema')),
    leido                   BOOLEAN       NOT NULL DEFAULT FALSE,
    requiere_confirmacion   BOOLEAN       NOT NULL DEFAULT FALSE,
    estado_confirmacion     VARCHAR(20)   NOT NULL DEFAULT 'pendiente'
                            CHECK (estado_confirmacion IN ('pendiente', 'confirmada', 'rechazada')),
    fecha_creacion          TIMESTAMPTZ   DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_notif_usuario FOREIGN KEY (id_usuario) REFERENCES usuarios(id_usuario) ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT fk_notif_reserva FOREIGN KEY (id_reserva) REFERENCES reservas_plazas(id_reserva) ON DELETE SET NULL ON UPDATE CASCADE
);
COMMENT ON TABLE notificaciones IS 'Notificaciones a usuarios y campana interactiva con convocatorias grupales de asistencia a obras teatrales';

CREATE INDEX idx_usuarios_email         ON usuarios(email);
CREATE INDEX idx_usuarios_rol           ON usuarios(rol);
CREATE INDEX idx_obras_categoria        ON obras(id_categoria);
CREATE INDEX idx_obras_destacadas       ON obras(es_destacada) WHERE es_destacada = TRUE;
CREATE INDEX idx_obras_slug             ON obras(slug);
CREATE INDEX idx_funciones_obra         ON funciones_teatro(id_obra);
CREATE INDEX idx_funciones_fecha        ON funciones_teatro(fecha_funcion);
CREATE INDEX idx_funciones_disponibles  ON funciones_teatro(aforo_disponible) WHERE aforo_disponible > 0;
CREATE INDEX idx_reservas_usuario       ON reservas_plazas(id_usuario);
CREATE INDEX idx_reservas_obra_fecha    ON reservas_plazas(id_obra, fecha_funcion);
CREATE INDEX idx_reservas_butaca_fn     ON reservas_plazas(asiento_plaza, fecha_funcion);
CREATE INDEX idx_reservas_asistente_em  ON reservas_plazas(asistente_email);
CREATE INDEX idx_reservas_codigo        ON reservas_plazas(codigo_reserva);
CREATE INDEX idx_notificaciones_usuario ON notificaciones(id_usuario);
CREATE INDEX idx_notificaciones_reserva ON notificaciones(id_reserva);
CREATE INDEX idx_suscripciones_usr_act  ON suscripciones(id_usuario, estado, fecha_fin);
CREATE INDEX idx_pagos_usuario          ON pagos(id_usuario);
CREATE INDEX idx_resenas_obra_calif     ON resenas(id_obra, calificacion);
CREATE INDEX idx_bitacora_tabla_fecha   ON bitacora_sistema(tabla_afectada, creado_en);

CREATE OR REPLACE VIEW vista_obras_cartelera AS
SELECT 
    o.id_obra,
    o.titulo,
    o.slug,
    c.nombre AS categoria,
    o.duracion_min,
    o.director,
    o.anio_estreno,
    o.es_destacada,
    o.precio_base,
    o.veces_interpretada,
    o.veces_emitida,
    COALESCE(ROUND(AVG(r.calificacion), 1), 0.0) AS promedio_estrellas,
    COUNT(DISTINCT r.id_resena) AS total_resenas,
    COUNT(DISTINCT f.id_funcion) AS total_funciones_programadas
FROM obras o
JOIN categorias c ON o.id_categoria = c.id_categoria
LEFT JOIN resenas r ON o.id_obra = r.id_obra
LEFT JOIN funciones_teatro f ON o.id_obra = f.id_obra AND f.fecha_funcion >= CURRENT_TIMESTAMP
WHERE o.visible = TRUE
GROUP BY o.id_obra, o.titulo, o.slug, c.nombre, o.duracion_min, o.director, o.anio_estreno, o.es_destacada, o.precio_base, o.veces_interpretada, o.veces_emitida;

CREATE OR REPLACE VIEW vista_funciones_disponibles AS
SELECT 
    f.id_funcion,
    f.id_obra,
    o.titulo AS obra_titulo,
    c.nombre AS categoria,
    f.fecha_funcion,
    f.sala,
    f.ciudad,
    f.aforo_total,
    f.aforo_disponible,
    (f.aforo_total - f.aforo_disponible) AS butacas_ocupadas,
    f.precio_entrada
FROM funciones_teatro f
JOIN obras o ON f.id_obra = o.id_obra
JOIN categorias c ON o.id_categoria = c.id_categoria
WHERE f.fecha_funcion >= CURRENT_TIMESTAMP AND f.aforo_disponible > 0;

CREATE OR REPLACE VIEW vista_reservas_detalladas AS
SELECT 
    r.id_reserva,
    r.codigo_reserva,
    r.asiento_plaza,
    r.fila,
    r.columna,
    r.asistente_nombre,
    r.asistente_email,
    r.es_estudiante_ucb,
    r.descuento_aplicado,
    r.precio_final,
    r.fecha_funcion,
    r.estado AS estado_reserva,
    u.id_usuario AS id_titular,
    u.nombre AS titular_nombre,
    u.email AS titular_email,
    o.id_obra,
    o.titulo AS obra_titulo
FROM reservas_plazas r
JOIN usuarios u ON r.id_usuario = u.id_usuario
JOIN obras o ON r.id_obra = o.id_obra;

CREATE OR REPLACE VIEW vista_usuarios_membresias AS
SELECT 
    u.id_usuario,
    u.nombre,
    u.email,
    u.rol,
    u.tipo_usuario,
    u.tiene_membresia_vigente,
    COALESCE(p.nombre, 'Sin Plan Activo') AS nombre_plan,
    s.fecha_inicio AS membresia_inicio,
    s.fecha_fin AS membresia_vence,
    COUNT(r.id_reserva) AS total_plazas_reservadas,
    COALESCE(SUM(r.precio_final), 0.00) AS total_invertido_boletos
FROM usuarios u
LEFT JOIN suscripciones s ON u.id_usuario = s.id_usuario AND s.estado = 'activa' AND s.fecha_fin > CURRENT_TIMESTAMP
LEFT JOIN planes p ON s.id_plan = p.id_plan
LEFT JOIN reservas_plazas r ON u.id_usuario = r.id_usuario AND r.estado = 'confirmada'
GROUP BY u.id_usuario, u.nombre, u.email, u.rol, u.tipo_usuario, u.tiene_membresia_vigente, p.nombre, s.fecha_inicio, s.fecha_fin;

CREATE OR REPLACE VIEW vista_obras_mejor_valoradas AS
SELECT 
    o.id_obra,
    o.titulo,
    o.director,
    c.nombre AS categoria,
    COUNT(r.id_resena) AS cantidad_resenas,
    ROUND(AVG(r.calificacion), 2) AS calificacion_promedio
FROM obras o
JOIN categorias c ON o.id_categoria = c.id_categoria
JOIN resenas r ON o.id_obra = r.id_obra
GROUP BY o.id_obra, o.titulo, o.director, c.nombre
HAVING AVG(r.calificacion) >= 4.0;

CREATE OR REPLACE VIEW vista_aforo_critico AS
SELECT 
    f.id_funcion,
    o.titulo AS obra,
    f.fecha_funcion,
    f.sala,
    f.aforo_disponible,
    ROUND((f.aforo_disponible::numeric / f.aforo_total::numeric) * 100, 1) AS porcentaje_disponible
FROM funciones_teatro f
JOIN obras o ON f.id_obra = o.id_obra
WHERE f.aforo_disponible <= 15 AND f.fecha_funcion >= CURRENT_TIMESTAMP;

CREATE OR REPLACE VIEW vista_estudiantes_ucb_beneficiados AS
SELECT 
    r.id_reserva,
    r.codigo_reserva,
    r.asistente_nombre,
    r.asistente_email,
    r.asiento_plaza,
    o.titulo AS obra,
    r.fecha_funcion,
    r.descuento_aplicado,
    r.precio_final
FROM reservas_plazas r
JOIN obras o ON r.id_obra = o.id_obra
WHERE r.es_estudiante_ucb = TRUE;

CREATE OR REPLACE VIEW vista_recaudacion_por_obra AS
SELECT 
    o.id_obra,
    o.titulo AS obra,
    COUNT(r.id_reserva) AS total_entradas_vendidas,
    COALESCE(SUM(r.precio_final), 0.00) AS total_recaudado_bob,
    COALESCE(SUM(r.descuento_aplicado), 0.00) AS total_descuento_ucb_otorgado
FROM obras o
LEFT JOIN reservas_plazas r ON o.id_obra = r.id_obra AND r.estado = 'confirmada'
GROUP BY o.id_obra, o.titulo;

CREATE OR REPLACE VIEW vista_bitacora_reciente AS
SELECT 
    id_bitacora,
    usuario,
    accion,
    tabla_afectada,
    registro_id,
    detalle,
    creado_en
FROM bitacora_sistema
ORDER BY creado_en DESC
LIMIT 50;

CREATE OR REPLACE FUNCTION fn_es_estudiante_ucb(p_email VARCHAR, p_id_usuario INT DEFAULT NULL)
RETURNS BOOLEAN AS $$
DECLARE
    v_es_estudiante BOOLEAN := FALSE;
BEGIN
    IF p_email ILIKE '%@ucb.edu.bo' THEN
        RETURN TRUE;
    END IF;

    IF p_id_usuario IS NOT NULL THEN
        SELECT (rol IN ('espectador_universitario','estudiante') OR tipo_usuario ILIKE '%Universitario%')
        INTO v_es_estudiante
        FROM usuarios
        WHERE id_usuario = p_id_usuario;
    END IF;

    RETURN COALESCE(v_es_estudiante, FALSE);
END;
$$ LANGUAGE plpgsql;

CREATE OR REPLACE FUNCTION fn_calcular_tarifa_butaca(p_es_estudiante BOOLEAN, p_precio_base NUMERIC DEFAULT 50.00)
RETURNS NUMERIC AS $$
BEGIN
    IF p_es_estudiante THEN
        RETURN ROUND(p_precio_base * 0.50, 2); 
    ELSE
        RETURN ROUND(p_precio_base, 2);        
    END IF;
END;
$$ LANGUAGE plpgsql;

CREATE OR REPLACE FUNCTION fn_aforo_disponible_funcion(p_id_funcion INT)
RETURNS INT AS $$
DECLARE
    v_disponible INT := 0;
BEGIN
    SELECT aforo_disponible INTO v_disponible
    FROM funciones_teatro
    WHERE id_funcion = p_id_funcion;
    RETURN COALESCE(v_disponible, 0);
END;
$$ LANGUAGE plpgsql;

CREATE OR REPLACE FUNCTION fn_total_reservas_usuario(p_id_usuario INT)
RETURNS INT AS $$
DECLARE
    v_total INT := 0;
BEGIN
    SELECT COUNT(*) INTO v_total
    FROM reservas_plazas
    WHERE id_usuario = p_id_usuario AND estado = 'confirmada';
    RETURN v_total;
END;
$$ LANGUAGE plpgsql;

CREATE OR REPLACE FUNCTION fn_promedio_estrellas_obra(p_id_obra INT)
RETURNS NUMERIC AS $$
DECLARE
    v_promedio NUMERIC := 0.0;
BEGIN
    SELECT COALESCE(ROUND(AVG(calificacion), 1), 0.0) INTO v_promedio
    FROM resenas
    WHERE id_obra = p_id_obra;
    RETURN v_promedio;
END;
$$ LANGUAGE plpgsql;

CREATE OR REPLACE FUNCTION fn_tiene_membresia_vigente(p_id_usuario INT)
RETURNS BOOLEAN AS $$
DECLARE
    v_vigente BOOLEAN := FALSE;
BEGIN
    SELECT EXISTS (
        SELECT 1 FROM suscripciones
        WHERE id_usuario = p_id_usuario AND estado = 'activa' AND fecha_fin > CURRENT_TIMESTAMP
    ) INTO v_vigente;
    RETURN v_vigente;
END;
$$ LANGUAGE plpgsql;

CREATE OR REPLACE FUNCTION fn_total_recaudado_obra(p_id_obra INT)
RETURNS NUMERIC AS $$
DECLARE
    v_total NUMERIC := 0.00;
BEGIN
    SELECT COALESCE(SUM(precio_final), 0.00) INTO v_total
    FROM reservas_plazas
    WHERE id_obra = p_id_obra AND estado = 'confirmada';
    RETURN v_total;
END;
$$ LANGUAGE plpgsql;

CREATE OR REPLACE FUNCTION fn_formato_duracion(p_minutos INT)
RETURNS VARCHAR AS $$
BEGIN
    RETURN (p_minutos / 60)::VARCHAR || 'h ' || (p_minutos % 60)::VARCHAR || 'min';
END;
$$ LANGUAGE plpgsql;

CREATE OR REPLACE PROCEDURE sp_registrar_reserva_butaca(
    p_id_usuario       INT,
    p_id_obra          INT,
    p_asiento_plaza    VARCHAR,
    p_asistente_nombre VARCHAR,
    p_asistente_email  VARCHAR,
    p_fecha_funcion    TIMESTAMPTZ,
    INOUT p_codigo_generado VARCHAR DEFAULT NULL,
    INOUT p_precio_cobrado  NUMERIC DEFAULT NULL
)
LANGUAGE plpgsql AS $$
DECLARE
    v_es_estudiante BOOLEAN;
    v_descuento NUMERIC;
    v_precio NUMERIC;
    v_fila VARCHAR;
    v_columna INT;
    v_id_funcion INT;
BEGIN
    
    IF NOT fn_tiene_membresia_vigente(p_id_usuario) THEN
        RAISE EXCEPTION 'El usuario ID % no posee una membresía activa vigente', p_id_usuario;
    END IF;

    
    SELECT id_funcion INTO v_id_funcion
    FROM funciones_teatro
    WHERE id_obra = p_id_obra AND fecha_funcion = p_fecha_funcion
    LIMIT 1;

    
    IF EXISTS (
        SELECT 1 FROM reservas_plazas
        WHERE id_obra = p_id_obra AND fecha_funcion = p_fecha_funcion
          AND asiento_plaza = p_asiento_plaza AND estado = 'confirmada'
    ) THEN
        RAISE EXCEPTION 'La butaca % ya se encuentra ocupada para esta función', p_asiento_plaza;
    END IF;

    
    v_es_estudiante := fn_es_estudiante_ucb(p_asistente_email, p_id_usuario);
    v_precio := fn_calcular_tarifa_butaca(v_es_estudiante, 50.00);
    v_descuento := 50.00 - v_precio;

    
    v_fila := SUBSTRING(p_asiento_plaza FROM '([A-E])');
    IF v_fila IS NULL THEN v_fila := 'A'; END IF;
    v_columna := COALESCE(SUBSTRING(p_asiento_plaza FROM '(\d+)')::INT, 1);

    
    p_codigo_generado := 'RES-UCB-2026-' || LPAD((FLOOR(RANDOM() * 9000) + 1000)::TEXT, 4, '0');
    p_precio_cobrado := v_precio;

    
    INSERT INTO reservas_plazas (
        id_usuario, id_obra, id_funcion, codigo_reserva, asiento_plaza,
        fila, columna, asistente_nombre, asistente_email, es_estudiante_ucb,
        descuento_aplicado, precio_final, fecha_funcion, estado
    ) VALUES (
        p_id_usuario, p_id_obra, v_id_funcion, p_codigo_generado, p_asiento_plaza,
        v_fila, v_columna, p_asistente_nombre, p_asistente_email, v_es_estudiante,
        v_descuento, v_precio, p_fecha_funcion, 'confirmada'
    );

    
    INSERT INTO bitacora_sistema (usuario, accion, tabla_afectada, registro_id, detalle)
    VALUES (
        (SELECT email FROM usuarios WHERE id_usuario = p_id_usuario),
        'RESERVA', 'reservas_plazas', p_codigo_generado,
        'Reserva emitida: ' || p_asiento_plaza || ' para ' || p_asistente_nombre || ' (Precio: ' || v_precio || ' BOB)'
    );
END;
$$;

CREATE OR REPLACE PROCEDURE sp_cancelar_reserva_butaca(
    p_codigo_reserva VARCHAR,
    p_motivo         TEXT DEFAULT 'Cancelación solicitada por el usuario'
)
LANGUAGE plpgsql AS $$
BEGIN
    UPDATE reservas_plazas
    SET estado = 'cancelada'
    WHERE codigo_reserva = p_codigo_reserva AND estado = 'confirmada';

    IF NOT FOUND THEN
        RAISE EXCEPTION 'Reserva con código % no encontrada o ya cancelada', p_codigo_reserva;
    END IF;

    INSERT INTO bitacora_sistema (usuario, accion, tabla_afectada, registro_id, detalle)
    VALUES ('sistema', 'CANCELACION', 'reservas_plazas', p_codigo_reserva, p_motivo);
END;
$$;

CREATE OR REPLACE PROCEDURE sp_registrar_obra_catalogo(
    p_id_director   INT,
    p_id_categoria  INT,
    p_titulo        VARCHAR,
    p_sinopsis      TEXT,
    p_duracion_min  INT,
    p_director_obra VARCHAR,
    p_dramaturgo    VARCHAR,
    p_anio_estreno  INT,
    p_portada_url   VARCHAR,
    p_video_url     VARCHAR,
    p_trailer_url   VARCHAR,
    p_veces_interpretada INT DEFAULT 12
)
LANGUAGE plpgsql AS $$
DECLARE
    v_slug VARCHAR;
    v_rol VARCHAR;
BEGIN
    SELECT rol INTO v_rol FROM usuarios WHERE id_usuario = p_id_director;
    IF v_rol NOT IN ('director','administrador') THEN
        RAISE EXCEPTION 'Acceso denegado: Solo el Director o Administrador pueden registrar obras al catálogo';
    END IF;

    v_slug := LOWER(REGEXP_REPLACE(p_titulo, '[^a-zA-Z0-9]+', '-', 'g'));

    INSERT INTO obras (
        id_categoria, titulo, slug, sinopsis, duracion_min, director,
        dramaturgo, anio_estreno, portada_url, video_url, trailer_url, veces_interpretada, veces_emitida
    ) VALUES (
        p_id_categoria, p_titulo, v_slug, p_sinopsis, p_duracion_min, p_director_obra,
        p_dramaturgo, p_anio_estreno, p_portada_url, p_video_url, p_trailer_url, p_veces_interpretada, p_veces_interpretada
    );

    INSERT INTO bitacora_sistema (usuario, accion, tabla_afectada, registro_id, detalle)
    VALUES (
        (SELECT email FROM usuarios WHERE id_usuario = p_id_director),
        'INSERT', 'obras', v_slug, 'Nueva obra añadida: ' || p_titulo
    );
END;
$$;

CREATE OR REPLACE PROCEDURE sp_agregar_favorito(p_id_usuario INT, p_id_obra INT)
LANGUAGE plpgsql AS $$
BEGIN
    INSERT INTO favoritos (id_usuario, id_obra)
    VALUES (p_id_usuario, p_id_obra)
    ON CONFLICT (id_usuario, id_obra) DO NOTHING;
END;
$$;

CREATE OR REPLACE PROCEDURE sp_eliminar_favorito(p_id_usuario INT, p_id_obra INT)
LANGUAGE plpgsql AS $$
BEGIN
    DELETE FROM favoritos WHERE id_usuario = p_id_usuario AND id_obra = p_id_obra;
END;
$$;

CREATE OR REPLACE PROCEDURE sp_renovar_suscripcion(
    p_id_usuario INT,
    p_id_plan    INT,
    p_metodo_pago VARCHAR DEFAULT 'qr'
)
LANGUAGE plpgsql AS $$
DECLARE
    v_dias INT;
    v_precio NUMERIC;
    v_id_susc INT;
    v_ref VARCHAR;
BEGIN
    SELECT duracion_dias, precio INTO v_dias, v_precio FROM planes WHERE id_plan = p_id_plan;

    
    UPDATE suscripciones SET estado = 'vencida' WHERE id_usuario = p_id_usuario AND estado = 'activa';

    
    INSERT INTO suscripciones (id_usuario, id_plan, fecha_inicio, fecha_fin, estado)
    VALUES (p_id_usuario, p_id_plan, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP + (v_dias || ' days')::INTERVAL, 'activa')
    RETURNING id_suscripcion INTO v_id_susc;

    
    v_ref := 'PAG-UCB-' || FLOOR(RANDOM()*1000000)::TEXT;
    INSERT INTO pagos (id_usuario, id_suscripcion, monto, moneda, metodo_pago, referencia_pago, estado)
    VALUES (p_id_usuario, v_id_susc, v_precio, 'BOB', p_metodo_pago, v_ref, 'completado');

    
    UPDATE usuarios SET tiene_membresia_vigente = TRUE WHERE id_usuario = p_id_usuario;

    
    INSERT INTO puntos_espectador (id_usuario, puntos_acumulados)
    VALUES (p_id_usuario, FLOOR(v_precio / 10)::INT)
    ON CONFLICT (id_usuario) DO UPDATE
    SET puntos_acumulados = puntos_espectador.puntos_acumulados + FLOOR(v_precio / 10)::INT;
END;
$$;

CREATE OR REPLACE PROCEDURE sp_registrar_resena_obra(
    p_id_usuario   INT,
    p_id_obra      INT,
    p_calificacion INT,
    p_titulo       VARCHAR,
    p_comentario   TEXT
)
LANGUAGE plpgsql AS $$
BEGIN
    IF p_calificacion NOT BETWEEN 1 AND 5 THEN
        RAISE EXCEPTION 'La calificación debe estar entre 1 y 5 estrellas';
    END IF;

    INSERT INTO resenas (id_obra, id_usuario, calificacion, titulo, comentario)
    VALUES (p_id_obra, p_id_usuario, p_calificacion, p_titulo, p_comentario);
END;
$$;

CREATE OR REPLACE PROCEDURE sp_registrar_articulo_critico(
    IN p_id_obra INT,
    IN p_id_usuario INT,
    IN p_medio VARCHAR(120),
    IN p_puntuacion INT,
    IN p_titulo VARCHAR(200),
    IN p_detalle TEXT,
    IN p_veredicto VARCHAR(255)
)
LANGUAGE plpgsql
AS $$
DECLARE
    v_rol VARCHAR(30);
    v_transcurrida BOOLEAN;
BEGIN
    
    SELECT rol INTO v_rol FROM usuarios WHERE id_usuario = p_id_usuario;
    IF v_rol IS NULL OR v_rol NOT IN ('critico', 'critico_teatral') THEN
        RAISE EXCEPTION 'El usuario % no cuenta con el rol de Crítico Teatral / Prensa Especializada.', p_id_usuario;
    END IF;

    
    SELECT transcurrida INTO v_transcurrida FROM obras WHERE id_obra = p_id_obra;
    IF v_transcurrida IS NOT TRUE THEN
        RAISE EXCEPTION 'Solo se permite publicar críticas y evaluaciones sobre obras cuya temporada haya transcurrido.';
    END IF;

    
    IF p_puntuacion < 0 OR p_puntuacion > 100 THEN
        RAISE EXCEPTION 'La puntuación de la crítica debe situarse entre 0 y 100 puntos.';
    END IF;

    INSERT INTO articulos_critica (id_obra, id_usuario, medio_prensa, puntuacion_100, titulo_articulo, articulo_detalle, veredicto_asertivo)
    VALUES (p_id_obra, p_id_usuario, p_medio, p_puntuacion, p_titulo, p_detalle, p_veredicto);

    INSERT INTO bitacora_sistema (usuario, accion, tabla_afectada, registro_id, detalle)
    VALUES (
        (SELECT email FROM usuarios WHERE id_usuario = p_id_usuario),
        'INSERT',
        'articulos_critica',
        p_id_obra::TEXT,
        FORMAT('Artículo crítico publicado por %s (%s/100): "%s"', p_medio, p_puntuacion, p_titulo)
    );
END;
$$;

CREATE OR REPLACE FUNCTION fn_trg_actualizar_timestamp()
RETURNS TRIGGER AS $$
BEGIN
    NEW.actualizado_en = CURRENT_TIMESTAMP;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trg_usuarios_timestamp
BEFORE UPDATE ON usuarios FOR EACH ROW
EXECUTE FUNCTION fn_trg_actualizar_timestamp();

CREATE TRIGGER trg_obras_timestamp
BEFORE UPDATE ON obras FOR EACH ROW
EXECUTE FUNCTION fn_trg_actualizar_timestamp();

CREATE OR REPLACE FUNCTION fn_trg_descontar_aforo()
RETURNS TRIGGER AS $$
BEGIN
    IF NEW.estado = 'confirmada' AND NEW.id_funcion IS NOT NULL THEN
        UPDATE funciones_teatro
        SET aforo_disponible = GREATEST(0, aforo_disponible - 1)
        WHERE id_funcion = NEW.id_funcion;
    END IF;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trg_actualizar_aforo_reserva
AFTER INSERT ON reservas_plazas FOR EACH ROW
EXECUTE FUNCTION fn_trg_descontar_aforo();

CREATE OR REPLACE FUNCTION fn_trg_recuperar_aforo()
RETURNS TRIGGER AS $$
BEGIN
    IF OLD.estado = 'confirmada' AND NEW.estado = 'cancelada' AND NEW.id_funcion IS NOT NULL THEN
        UPDATE funciones_teatro
        SET aforo_disponible = LEAST(aforo_total, aforo_disponible + 1)
        WHERE id_funcion = NEW.id_funcion;
    END IF;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trg_recuperar_aforo_cancelacion
AFTER UPDATE ON reservas_plazas FOR EACH ROW
EXECUTE FUNCTION fn_trg_recuperar_aforo();

CREATE OR REPLACE FUNCTION fn_trg_validar_descuento()
RETURNS TRIGGER AS $$
BEGIN
    IF NEW.descuento_aplicado > (50.00 * 0.50) THEN
        RAISE EXCEPTION 'El descuento aplicado no puede superar el límite comercial del 50%% (25.00 BOB)';
    END IF;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trg_validar_porcentaje_descuento
BEFORE INSERT OR UPDATE ON reservas_plazas FOR EACH ROW
EXECUTE FUNCTION fn_trg_validar_descuento();

CREATE OR REPLACE FUNCTION fn_trg_validar_estrellas()
RETURNS TRIGGER AS $$
BEGIN
    IF NEW.calificacion < 1 OR NEW.calificacion > 5 THEN
        RAISE EXCEPTION 'La calificación debe ubicarse obligatoriamente entre 1 y 5 estrellas';
    END IF;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trg_validar_estrellas_resena
BEFORE INSERT OR UPDATE ON resenas FOR EACH ROW
EXECUTE FUNCTION fn_trg_validar_estrellas();

CREATE OR REPLACE FUNCTION fn_trg_validar_eliminar_categoria()
RETURNS TRIGGER AS $$
BEGIN
    IF EXISTS (SELECT 1 FROM obras WHERE id_categoria = OLD.id_categoria) THEN
        RAISE EXCEPTION 'No es posible eliminar la categoría % porque posee obras vinculadas en el catálogo', OLD.nombre;
    END IF;
    RETURN OLD;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trg_validar_eliminar_categoria
BEFORE DELETE ON categorias FOR EACH ROW
EXECUTE FUNCTION fn_trg_validar_eliminar_categoria();

CREATE OR REPLACE FUNCTION fn_trg_bitacora_obras()
RETURNS TRIGGER AS $$
BEGIN
    IF TG_OP = 'INSERT' THEN
        INSERT INTO bitacora_sistema (usuario, accion, tabla_afectada, registro_id, detalle)
        VALUES ('director', 'INSERT', 'obras', NEW.id_obra::TEXT, 'Obra creada: ' || NEW.titulo);
    ELSIF TG_OP = 'UPDATE' THEN
        INSERT INTO bitacora_sistema (usuario, accion, tabla_afectada, registro_id, detalle)
        VALUES ('director', 'UPDATE', 'obras', NEW.id_obra::TEXT, 'Obra actualizada: ' || NEW.titulo);
    ELSIF TG_OP = 'DELETE' THEN
        INSERT INTO bitacora_sistema (usuario, accion, tabla_afectada, registro_id, detalle)
        VALUES ('director', 'DELETE', 'obras', OLD.id_obra::TEXT, 'Obra eliminada: ' || OLD.titulo);
    END IF;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trg_bitacora_obras
AFTER INSERT OR UPDATE OR DELETE ON obras FOR EACH ROW
EXECUTE FUNCTION fn_trg_bitacora_obras();

CREATE OR REPLACE FUNCTION fn_trg_bitacora_reservas()
RETURNS TRIGGER AS $$
BEGIN
    INSERT INTO bitacora_sistema (usuario, accion, tabla_afectada, registro_id, detalle)
    VALUES (
        NEW.asistente_email,
        'RESERVA', 'reservas_plazas', NEW.codigo_reserva,
        'Butaca: ' || NEW.asiento_plaza || ' · Asistente: ' || NEW.asistente_nombre || 
        ' · Descuento UCB: ' || CASE WHEN NEW.es_estudiante_ucb THEN 'SÍ (-25 BOB)' ELSE 'NO' END
    );
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trg_bitacora_reservas
AFTER INSERT ON reservas_plazas FOR EACH ROW
EXECUTE FUNCTION fn_trg_bitacora_reservas();

CREATE OR REPLACE FUNCTION fn_promedio_criticos_obra(p_id_obra INT)
RETURNS NUMERIC AS $$
DECLARE
    v_promedio NUMERIC := 0.0;
BEGIN
    SELECT COALESCE(ROUND(AVG(puntuacion_100), 1), 0.0) INTO v_promedio
    FROM articulos_critica
    WHERE id_obra = p_id_obra;
    RETURN v_promedio;
END;
$$ LANGUAGE plpgsql;

SET search_path TO teatro, public;

TRUNCATE TABLE puntos_espectador, bitacora_sistema, resenas, reservas_plazas,
               funciones_teatro, mensajes_contacto, favoritos, historial_reproduccion,
               elenco, pagos, suscripciones, obras, categorias, planes, usuarios
RESTART IDENTITY CASCADE;

INSERT INTO categorias (id_categoria, nombre, slug, descripcion, orden) VALUES
(1, 'Drama',          'drama',         'Obras de profunda carga dramática, tensión psicológica y conflicto humano.',          1),
(2, 'Comedia',        'comedia',        'Humor, enredos familiares, farsa clásica y sátira de costumbres.',                   2),
(3, 'Musical',        'musical',        'Producciones que integran canto, orquesta sinfónica y coreografía.',                 3),
(4, 'Stand-Up',       'stand-up',       'Monólogos de humor en vivo, comedia de observación y café concert.',                 4),
(5, 'Clásico',        'clasico',        'Obras cumbres del repertorio universal (Shakespeare, Molière, Lorca).',              5),
(6, 'Contemporáneo',  'contemporaneo',  'Dramaturgia de vanguardia, experimentación escénica y nuevas autorías.',            6),
(7, 'Suspenso',       'suspenso',       'Tramas de misterio y tensión dramática.',                                            7),
(8, 'Romance',        'romance',        'Historias de amor y relaciones humanas.',                                            8);
SELECT setval('categorias_id_categoria_seq', (SELECT MAX(id_categoria) FROM categorias));

INSERT INTO planes (id_plan, nombre, slug, precio, moneda, duracion_dias, descripcion, activo) VALUES
(1, 'Plan Estudiantil UCB', 'estudiante-ucb',  99.00, 'BOB', 30,  'Acceso ilimitado al catálogo teatral para estudiantes UCB.',                                   TRUE),
(2, 'Plan Anual',           'anual',           549.00, 'BOB', 365, 'Membresía anual con acceso preferencial e ilimitado a todas las funciones y estrenos de la cartelera.', TRUE),
(3, 'Pase Función PPV',     'pase-ppv',         59.00, 'BOB', 1,   'Acceso individual de 24 horas a la obra seleccionada.',                                       TRUE);
SELECT setval('planes_id_plan_seq', (SELECT MAX(id_plan) FROM planes));

INSERT INTO usuarios (id_usuario, nombre, email, password_key, rol, tipo_usuario, tipo_membresia, tiene_membresia_vigente, admin, foto_perfil, estado) VALUES
(1, 'Director Escénico Teatro UCB',    'direc.teatro1@gmail.com',        'scrypt$e3139229caca3d2db7aee5c27e4ef974$0bf74c1e1192ef142aca98f78dc28e789ed297045ca77f764ee2437d80986bd0fb071450d95ff691e403c613e9d5df21a7d87ae9bfa6547a764b705fd9896bb0', 'director',                 'Director',                                    'Plan Anual',         TRUE,  FALSE, 'img/avatars/admin.png',    'activo'),
(2, 'Antonio Vargas — Estudiante UCB', 'antonio.vargas@ucb.edu.bo',      'scrypt$68b43caa21592d65b30b6ced0fa1f2f6$33510cf918bf587c1fef46a73b8402fb1142ab4f640a83f651830783c1faea022718f20f45c1edc7b7b2f6e838f0c645dd98f6d13ba9bc331a2e2e06dca3b6ab', 'espectador_universitario', 'Espectador Universitario / Estudiante Regular UCB', 'Platea Estudiantil', TRUE,  TRUE,  'img/avatars/antonio.png',  'activo'),
(3, 'Rodrigo Silva — Espectador Regular', 'espectador.regular@gmail.com', 'scrypt$2782e4f02a637aa6be3806be44d34f0c$81e813a3501cb66d4f6ef1e16f316e6d15a41ef6512c1d9b4ffc1d769dfebf0b8d5464f1d6b0542ab47926715f5bc93c00492cb3e49e29a98ef7bc9038234bbd', 'espectador_regular',       'Usuario Espectador Regular',                  'Pase Función PPV',   TRUE,  FALSE, 'img/avatars/rodrigo.png',  'activo'),
(4, 'Carlos Mendoza — Regular Sin Membresía', 'cliente.sinplan@gmail.com', 'scrypt$9e6c42a5fc12d7b88ec7b0f5bc97a61d$91845bb02f6bc3400a455a29f8bf8516ee7cebba5a6234b9d0333d1c1cf984a9e4b6d498db2577609a34bc449339ff493b827e7d6676ba5019d146bf70bb2eb9', 'espectador_regular',       'Usuario Espectador Regular',                  'Sin Membresía',      FALSE, FALSE, 'img/avatars/carlos.png',   'activo'),
(5, 'Sofía Romero — Estudiante UCB',   'sofia.romero@ucb.edu.bo',        'scrypt$33d7b88ec7b0f5bc97a61d9e6c42a5fc$f8bf8516ee7cebba5a6234b9d0333d1c1cf984a9e4b6d498db2577609a34bc449339ff493b827e7d6676ba5019d146bf70bb2eb991845bb02f6bc3400a455a29', 'espectador_universitario', 'Espectador Universitario / Estudiante Regular UCB', 'Platea Estudiantil', TRUE,  FALSE, 'img/avatars/sofia.png',    'activo'),
(6, 'Andy Burgoa — Estudiante UCB',     'andy.burgoa@ucb.edu.bo',         'scrypt$b0f5bc97a61d9e6c42a5fc33d7b88ec7$7cebba5a6234b9d0333d1c1cf984a9e4b6d498db2577609a34bc449339ff493b827e7d6676ba5019d146bf70bb2eb991845bb02f6bc3400a455a29f8bf8516ee', 'espectador_universitario', 'Espectador Universitario / Estudiante Regular UCB', 'Platea Estudiantil', TRUE,  TRUE,  'img/avatars/andy.png',     'activo'),
(7, 'Docente Evaluador SIS-214',        'docente.sis214@ucb.edu.bo',      'scrypt$a61d9e6c42a5fc33d7b88ec7b0f5bc97$34b9d0333d1c1cf984a9e4b6d498db2577609a34bc449339ff493b827e7d6676ba5019d146bf70bb2eb991845bb02f6bc3400a455a29f8bf8516ee7cebba5a62', 'docente',                 'Espectador Universitario / Estudiante Regular UCB', 'Plan Anual',         TRUE,  FALSE, 'img/avatars/docente.png',  'activo'),
(8, 'Lic. Marcelo Arduz — Crítico Teatral', 'marcelo.arduz@gmail.com', 'scrypt$2782e4f02a637aa6be3806be44d34f0c$81e813a3501cb66d4f6ef1e16f316e6d15a41ef6512c1d9b4ffc1d769dfebf0b8d5464f1d6b0542ab47926715f5bc93c00492cb3e49e29a98ef7bc9038234bbd', 'critico',                 'Crítico Teatral / Prensa Especializada',     'Prensa & Crítica',   TRUE,  FALSE, 'img/avatars/marcelo.png',  'activo'),
(9, 'Dra. Valeria Quiroga — Crítica de Artes', 'valeria.quiroga@gmail.com', 'scrypt$9e6c42a5fc12d7b88ec7b0f5bc97a61d$91845bb02f6bc3400a455a29f8bf8516ee7cebba5a6234b9d0333d1c1cf984a9e4b6d498db2577609a34bc449339ff493b827e7d6676ba5019d146bf70bb2eb9', 'critico',                 'Crítico Teatral / Prensa Especializada',     'Prensa & Crítica',   TRUE,  FALSE, 'img/avatars/valeria.png',  'activo'),
(10, 'Dylan Ortuno — Estudiante UCB',   'dylan.ortuno@ucb.edu.bo',        'scrypt$c1d9e6c42a5fc33d7b88ec7b0f5bc97a$9ff493b827e7d6676ba5019d146bf70bb2eb991845bb02f6bc3400a455a29f8bf8516ee7cebba5a6234b9d0333d1c1cf984a9e4b6d498db2577609a34bc44',     'espectador_universitario', 'Espectador Universitario / Estudiante Regular UCB', 'Platea Estudiantil', TRUE,  TRUE,  'img/avatars/dylan.png',    'activo');
SELECT setval('usuarios_id_usuario_seq', (SELECT MAX(id_usuario) FROM usuarios));

INSERT INTO obras (id_obra, id_categoria, titulo, slug, sinopsis, duracion_min, director, dramaturgo, anio_estreno, portada_url, video_url, video_backup_url, trailer_url, es_destacada, visible, precio_base, veces_interpretada, veces_emitida) VALUES
(1, 1, 'Antígona en los Andes', 'antigona-en-los-andes',
 'Una reinterpretación contemporánea de la tragedia griega clásica ambientada en las alturas de la cordillera andina, donde el deber moral choca con las leyes de la ciudad.',
 95, 'Marcelo Ortiz', 'Sofía Morales', 2024,
 'https://images.unsplash.com/photo-1507676184212-d03ab07a01bf?auto=format&fit=crop&w=1200&q=80',
 'assets/video/hero-teatro-ucb.mp4',
 'https://lh3.googleusercontent.com/d/1Bf83hK89-ZkWwYkR_8Y8Y2888',
 'https://www.youtube.com/watch?v=PMm7T9jXWYA', TRUE, TRUE, 50.00, 12, 12),

(2, 2, 'El Médico a Palos', 'el-medico-a-palos',
 'Adaptación paceña de la inmortal farsa de Molière. Don Bartolo, un leñador pícaro, es tomado por el más eminente doctor mediante una serie de divertidos malentendidos.',
 75, 'Camila Rocha', 'Molière (Adapt. Teatro UCB)', 2023,
 'https://images.unsplash.com/photo-1469488865564-c2de10f69f96?auto=format&fit=crop&w=1200&q=80',
 'assets/video/hero-teatro-ucb.mp4',
 '',
 'https://www.youtube.com/watch?v=PMm7T9jXWYA', TRUE, TRUE, 50.00, 12, 12),

(3, 3, 'Los Miserables: Voces de Libertad', 'los-miserables-voces-de-libertad',
 'Montaje sinfónico-coral estudiantil de la monumental obra inspirada en Víctor Hugo.',
 130, 'Fernando Barrientos', 'Alain Boublil & Claude-Michel Schönberg', 2025,
 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=1200&q=80',
 'assets/video/hero-teatro-ucb.mp4',
 '',
 'https://www.youtube.com/watch?v=PMm7T9jXWYA', TRUE, TRUE, 50.00, 12, 12),

(4, 1, 'La Casa de Bernarda Alba', 'la-casa-de-bernarda-alba',
 'La opresión familiar, el luto impuesto y la pasión contenida en un pueblo andino.',
 85, 'Valeria Paz', 'Federico García Lorca', 2022,
 'https://images.unsplash.com/photo-1460723237483-7a6dc9d0b212?auto=format&fit=crop&w=1200&q=80',
 'assets/video/hero-teatro-ucb.mp4',
 '',
 'https://www.youtube.com/watch?v=PMm7T9jXWYA', FALSE, TRUE, 50.00, 12, 12);
SELECT setval('obras_id_obra_seq', (SELECT MAX(id_obra) FROM obras));

INSERT INTO funciones_teatro (id_funcion, id_obra, fecha_funcion, sala, ciudad, aforo_total, aforo_disponible, precio_entrada, estado) VALUES
(1, 1, '2026-11-28 19:30:00+00', 'Teatro Michael Donahue UCB · Sala Principal', 'La Paz', 100, 42, 50.00, 'programada'),
(2, 1, '2026-11-29 20:00:00+00', 'Teatro Michael Donahue UCB · Sala Principal', 'La Paz', 100, 28, 50.00, 'programada'),
(3, 2, '2026-11-30 18:00:00+00', 'Teatro Municipal Alberto Saavedra Pérez',    'La Paz', 100, 55, 50.00, 'programada'),
(4, 4, '2026-12-07 19:00:00+00', 'Teatro Doña Albina · Espacio Simón I. Patiño', 'La Paz', 100, 31, 50.00, 'programada');
SELECT setval('funciones_teatro_id_funcion_seq', (SELECT MAX(id_funcion) FROM funciones_teatro));

INSERT INTO suscripciones (id_suscripcion, id_usuario, id_plan, fecha_inicio, fecha_fin, estado, renovacion_auto) VALUES
(1, 1, 2, '2026-01-01 00:00:00+00', '2026-12-31 23:59:59+00', 'activa', TRUE),
(2, 2, 1, '2026-11-01 00:00:00+00', '2026-12-01 23:59:59+00', 'activa', TRUE),
(3, 3, 3, '2026-11-20 00:00:00+00', '2026-11-21 23:59:59+00', 'activa', FALSE),
(4, 5, 1, '2026-11-05 00:00:00+00', '2026-12-05 23:59:59+00', 'activa', TRUE),
(5, 6, 1, '2026-11-10 00:00:00+00', '2026-12-10 23:59:59+00', 'activa', TRUE),
(6, 7, 2, '2026-02-01 00:00:00+00', '2027-02-01 23:59:59+00', 'activa', TRUE);
SELECT setval('suscripciones_id_suscripcion_seq', (SELECT MAX(id_suscripcion) FROM suscripciones));

INSERT INTO pagos (id_pago, id_usuario, id_suscripcion, monto, moneda, metodo_pago, referencia_pago, estado) VALUES
(1, 2, 2, 99.00,  'BOB', 'qr', 'PAG-UCB-2026-0001', 'completado'),
(2, 3, 3, 59.00,  'BOB', 'qr', 'PAG-UCB-2026-0002', 'completado'),
(3, 5, 4, 99.00,  'BOB', 'qr', 'PAG-UCB-2026-0003', 'completado');
SELECT setval('pagos_id_pago_seq', (SELECT MAX(id_pago) FROM pagos));

INSERT INTO reservas_plazas (id_reserva, id_usuario, id_obra, id_funcion, codigo_reserva, asiento_plaza, fila, columna, asistente_nombre, asistente_email, id_usuario_asistente, tipo_asistente, confirmacion_asistencia, es_estudiante_ucb, descuento_aplicado, precio_final, fecha_funcion, estado) VALUES
(1, 2, 1, 1, 'RES-UCB-2026-A101', 'Platea Central F-12', 'F', 12, 'Antonio Vargas', 'antonio.vargas@ucb.edu.bo', 2, 'universitario_ucb', 'confirmada', TRUE, 25.00, 25.00, '2026-11-28 19:30:00+00', 'confirmada'),
(2, 3, 2, 3, 'RES-UCB-2026-B202', 'Platea Baja C-08',     'C', 8,  'Rodrigo Silva',  'espectador.regular@gmail.com', 3, 'regular_registrado', 'confirmada', FALSE, 4.00, 46.00, '2026-11-30 18:00:00+00', 'confirmada'),
(3, 1, 4, 4, 'RES-UCB-2026-DIR1', 'Palco Oficial P-01',   'P', 1,  'Director Escénico Teatro UCB', 'direc.teatro1@gmail.com', 1, 'universitario_ucb', 'confirmada', FALSE, 0.00, 50.00, '2026-12-07 19:00:00+00', 'confirmada');
SELECT setval('reservas_plazas_id_reserva_seq', (SELECT MAX(id_reserva) FROM reservas_plazas));

INSERT INTO asistencias (id_asistencia, id_usuario, id_obra, id_funcion, id_reserva, codigo_reserva, asiento, fecha_asistencia, metodo_verificacion, verificado_por) VALUES
(1, 2, 1, 1, 1, 'RES-UCB-2026-A101', 'Platea Central F-12', '2026-11-15 19:45:00+00', 'escaneo_qr_sala', 'Control Puerta Principal Donahue'),
(2, 3, 1, 1, NULL, 'RES-UCB-2026-GEN1', 'Platea Baja C-05', '2026-11-15 19:40:00+00', 'escaneo_qr_sala', 'Control Puerta Principal Donahue'),
(3, 5, 2, 3, NULL, 'RES-UCB-2026-SOF1', 'Platea Central D-10', '2026-11-18 20:10:00+00', 'escaneo_qr_sala', 'Control Sala San Pedro'),
(4, 2, 4, 4, NULL, 'RES-UCB-2026-ANT4', 'Platea Baja B-04', '2026-11-20 20:15:00+00', 'escaneo_qr_sala', 'Control Sala Doña Albina'),
(5, 2, 6, NULL, NULL, 'RES-UCB-2026-HAM1', 'Platea Central E-08', '2026-10-28 19:40:00+00', 'registro_boleteria', 'Taquilla Central UCB'),
(6, 9, 1, 1, NULL, 'PRENSA-ARDUZ-01', 'Palco de Prensa 01', '2026-11-15 19:30:00+00', 'acreditacion_prensa', 'Comisión Cultural UCB'),
(7, 10, 1, 1, NULL, 'PRENSA-QUIROGA-02', 'Palco de Prensa 02', '2026-11-15 19:30:00+00', 'acreditacion_prensa', 'Comisión Cultural UCB');
SELECT setval('asistencias_id_asistencia_seq', (SELECT MAX(id_asistencia) FROM asistencias));

INSERT INTO resenas (id_resena, id_obra, id_usuario, calificacion, titulo, comentario) VALUES
(1, 1, 2, 5, '¡Puesta en escena sobrecogedora!', 'La adaptación de Antígona con tintes andinos es una obra maestra de dramaturgia boliviana contemporánea.'),
(2, 1, 3, 5, 'Actuaciones sublimes', 'El elenco de la UCB demostró un nivel técnico y emotivo excepcional. Totalmente recomendada.'),
(3, 2, 5, 4, 'Muy divertida y fresca', 'La adaptación al contexto paceño funciona de maravilla, risas de principio a fin.');
SELECT setval('resenas_id_resena_seq', (SELECT MAX(id_resena) FROM resenas));

INSERT INTO puntos_espectador (id_usuario, puntos_acumulados) VALUES
(1, 50),
(2, 35),
(3, 15),
(5, 20),
(6, 10);

INSERT INTO bitacora_sistema (usuario, accion, tabla_afectada, registro_id, detalle) VALUES
('sistema', 'BOOTSTRAP', 'teatro', 'V1.0', 'Inicialización completa de la base de datos de Teatro UCB con triggers y SPs'),
('direc.teatro1@gmail.com', 'INSERT', 'obras', '1', 'Publicación de la obra Antígona en los Andes'),
('direc.teatro1@gmail.com', 'INSERT', 'obras', '2', 'Publicación de la obra El Médico a Palos'),
('antonio.vargas@ucb.edu.bo', 'RESERVA', 'reservas_plazas', 'RES-UCB-2026-A101', 'Reserva Butaca F-12 con 50% de Descuento Estudiantil UCB');

INSERT INTO notificaciones (id_notificacion, id_usuario, id_reserva, titulo, mensaje, tipo, leido, requiere_confirmacion, estado_confirmacion) VALUES
(1, 2, 1, 'Recordatorio de Función Próxima', 'Tu reserva para Antígona en los Andes está confirmada. Preséntate 15 minutos antes de la tercera llamada.', 'recordatorio_plaza', FALSE, FALSE, 'confirmada'),
(2, 3, 2, 'Descuento de Usuario Registrado Aplicado', 'Se aplicó exitosamente tu descuento de 4.00 BOB por ser usuario regular registrado en Teatro UCB.', 'sistema', FALSE, FALSE, 'confirmada'),
(3, 5, 1, '🎭 ¡Has sido convocado a una obra teatral!', 'Antonio Vargas te ha convocado a la obra "Antígona en los Andes" en la butaca F-13. Confirma tu asistencia para asegurar ambas plazas del grupo.', 'convocatoria_obra', FALSE, TRUE, 'pendiente');
SELECT setval('notificaciones_id_notificacion_seq', (SELECT MAX(id_notificacion) FROM notificaciones));

INSERT INTO articulos_critica (id_articulo, id_obra, id_usuario, medio_prensa, puntuacion_100, titulo_articulo, articulo_detalle, veredicto_asertivo, es_destacado, fecha_publicacion) VALUES
(1, 1, 9, 'Revista Escénica Boliviana & Artes UCB', 94, 
 'Catarsis en las alturas: La consagración de un clásico universal con alma andina',
 'La adaptación de Antígona en los Andes constituye un hito para el teatro universitario boliviano. La dirección de Diego Aramburo acierta al trasladar la tensión del mito tebano a los paisajes altiplánicos, donde la tierra y el honor adquieren una dimensión mística y telúrica. El trabajo actoral demuestra un rigor técnico admirable, destacando una proyección de voz impecable y un aprovechamiento magistral de la iluminación en claroscuro. La fusión de instrumentos autóctonos en vivo aporta una atmósfera de sobrecogedora solemnidad.',
 'Aclamación de la Crítica (94/100) — Una puesta en escena brillante, madura y asertiva que trasciende la academia.', TRUE, '2026-11-21 21:30:00+00'),

(2, 1, 10, 'Cuadernos de Crítica Teatral Latinoamericana', 90,
 'Dramaturgia de resistencia: El vigor poético de Antígona en la escena contemporánea',
 'Pocas veces se observa en escenarios estudiantiles una articulación tan madura entre dramaturgia clásica e identidad autóctona. El montaje respeta el núcleo trágico del texto mientras dialoga fluidamente con problemáticas sociales vigentes. La escenografía minimalista potencia las actuaciones, permitiendo que el conflicto entre la ley humana y la ley divina resuene con fuerza incontestable.',
 'Excelente (90/100) — Montaje riguroso, potente y de gran madurez escénica.', FALSE, '2026-11-22 18:00:00+00'),

(3, 2, 9, 'Diario Crítica Cultural', 88,
 'Molière con gracia criolla: Sátira médica y ritmo cómico impecable',
 'El Médico a Palos logra un equilibrio sumamente difícil: conservar el espíritu de la farsa francesa del siglo XVII mientras conecta con la picardía y el humor del público boliviano. El elenco demuestra una coordinación rítmica impecable en las escenas corales y los gags físicos. Una lección de comedia que deleita sin caer en la caricatura fácil.',
 'Muy Favorable (88/100) — Ritmo cómico vertiginoso y dirección asertiva.', TRUE, '2026-11-20 20:00:00+00'),

(4, 4, 10, 'Revista Iberoamericana de Teatro', 96,
 'Opresión, silencio y luto: El sobrecogedor universo lorquiano en el escenario UCB',
 'La producción de La Casa de Bernarda Alba bajo la dirección del elenco de la UCB es una revelación. El clima asfixiante del encierro femenino se transmite con una opresión visceral que atrapa al espectador desde el primer minuto. Las actuaciones son de un dramatismo desgarrador y la tensión contenida estalla con una fuerza visual conmovedora. Sin duda, una de las mejores adaptaciones lorquianas vistas en el país.',
 'Obra Maestra (96/100) — Intensidad dramática absoluta y dirección de arte sobresaliente.', TRUE, '2026-11-22 22:00:00+00'),

(5, 6, 9, 'Revista Escénica Boliviana & Artes UCB', 91,
 'El dilema existencial en claroscuro: Un Hamlet reflexivo y desafiante',
 'Abordar Hamlet siempre es un desafío mayúsculo; el elenco universitario lo asume con valentía y precisión conceptual. Los soliloquios se interpretan con una hondura psicológica que conmueve, alejándose de la grandilocuencia vacía para explorar la angustia íntima de la duda. El tratamiento de la luz y el vestuario austero sitúan el foco en la densidad del texto shakespeariano.',
 'Sobresaliente (91/100) — Excelente trabajo actoral y madurez conceptual.', TRUE, '2026-11-19 19:30:00+00');


-- Vista relacional para consultar rápidamente qué usuarios asistieron a cada obra
CREATE OR REPLACE VIEW v_asistencia_usuarios_obras AS
SELECT
    a.id_asistencia,
    u.id_usuario,
    u.nombre AS nombre_usuario,
    u.email AS email_usuario,
    o.id_obra,
    o.titulo AS titulo_obra,
    a.asiento,
    a.fecha_asistencia,
    a.metodo_verificacion
FROM asistencias a
INNER JOIN usuarios u ON a.id_usuario = u.id_usuario
INNER JOIN obras o ON a.id_obra = o.id_obra;
