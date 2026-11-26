-- Programa: src/database/seeds.sql | Utilidad: Script SQL de datos semilla iniciales para usuarios, obras, funciones, asistencias y reseñas.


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
(6, 'Contemporáneo',  'contemporaneo',  'Dramaturgia de vanguardia, experimentación escénica y nuevas autorías.',             6),
(7, 'Suspenso',       'suspenso',       'Tramas de misterio y tensión dramática.',                                            7),
(8, 'Romance',        'romance',        'Historias de amor y relaciones humanas.',                                            8);
SELECT setval('categorias_id_categoria_seq', (SELECT MAX(id_categoria) FROM categorias));

INSERT INTO planes (id_plan, nombre, slug, precio, moneda, duracion_dias, descripcion, activo) VALUES
(1, 'Plan Estudiantil UCB', 'estudiante-ucb',  59.00, 'BOB', 30,  'Acceso ilimitado al catálogo teatral para estudiantes UCB.',                                   TRUE),
(2, 'Plan Anual',           'anual',           549.00, 'BOB', 365, 'Membresía anual con acceso preferencial e ilimitado a todas las funciones y estrenos de la cartelera.', TRUE),
(3, 'Pase Función PPV',     'pase-ppv',         39.00, 'BOB', 1,   'Acceso individual de 24 horas a la obra seleccionada.',                                       TRUE);
SELECT setval('planes_id_plan_seq', (SELECT MAX(id_plan) FROM planes));

INSERT INTO usuarios (id_usuario, nombre, email, password_key, rol, tipo_usuario, tiene_membresia_vigente, foto_perfil, estado) VALUES
(1, 'Director Escénico Teatro UCB',    'direc.teatro1@gmail.com',        'scrypt$e3139229caca3d2db7aee5c27e4ef974$0bf74c1e1192ef142aca98f78dc28e789ed297045ca77f764ee2437d80986bd0fb071450d95ff691e403c613e9d5df21a7d87ae9bfa6547a764b705fd9896bb0', 'director',                 'Director',                                    TRUE,  'img/avatars/admin.png',    'activo'),
(2, 'Antonio Vargas — Estudiante UCB', 'antonio.vargas@ucb.edu.bo',      'scrypt$68b43caa21592d65b30b6ced0fa1f2f6$33510cf918bf587c1fef46a73b8402fb1142ab4f640a83f651830783c1faea022718f20f45c1edc7b7b2f6e838f0c645dd98f6d13ba9bc331a2e2e06dca3b6ab', 'espectador_universitario', 'Espectador Universitario / Estudiante Regular UCB', TRUE,  'img/avatars/antonio.png',  'activo'),
(3, 'Rodrigo Silva — Espectador Regular', 'espectador.regular@gmail.com', 'scrypt$2782e4f02a637aa6be3806be44d34f0c$81e813a3501cb66d4f6ef1e16f316e6d15a41ef6512c1d9b4ffc1d769dfebf0b8d5464f1d6b0542ab47926715f5bc93c00492cb3e49e29a98ef7bc9038234bbd', 'espectador_regular',       'Usuario Espectador Regular',                  TRUE,  'img/avatars/rodrigo.png',  'activo'),
(4, 'Carlos Mendoza — Regular Sin Membresía', 'cliente.sinplan@gmail.com', 'scrypt$9e6c42a5fc12d7b88ec7b0f5bc97a61d$91845bb02f6bc3400a455a29f8bf8516ee7cebba5a6234b9d0333d1c1cf984a9e4b6d498db2577609a34bc449339ff493b827e7d6676ba5019d146bf70bb2eb9', 'espectador_regular',       'Usuario Espectador Regular',                  FALSE, 'img/avatars/carlos.png',   'activo'),
(5, 'Sofía Romero — Estudiante UCB',   'sofia.romero@ucb.edu.bo',        'scrypt$33d7b88ec7b0f5bc97a61d9e6c42a5fc$f8bf8516ee7cebba5a6234b9d0333d1c1cf984a9e4b6d498db2577609a34bc449339ff493b827e7d6676ba5019d146bf70bb2eb991845bb02f6bc3400a455a29', 'espectador_universitario', 'Espectador Universitario / Estudiante Regular UCB', TRUE,  'img/avatars/sofia.png',    'activo'),
(6, 'Andy Burgoa — Estudiante UCB',     'andy.burgoa@ucb.edu.bo',         'scrypt$b0f5bc97a61d9e6c42a5fc33d7b88ec7$7cebba5a6234b9d0333d1c1cf984a9e4b6d498db2577609a34bc449339ff493b827e7d6676ba5019d146bf70bb2eb991845bb02f6bc3400a455a29f8bf8516ee', 'espectador_universitario', 'Espectador Universitario / Estudiante Regular UCB', TRUE,  'img/avatars/andy.png',     'activo'),
(7, 'Docente Evaluador SIS-214',        'docente.sis214@ucb.edu.bo',      'scrypt$a61d9e6c42a5fc33d7b88ec7b0f5bc97$34b9d0333d1c1cf984a9e4b6d498db2577609a34bc449339ff493b827e7d6676ba5019d146bf70bb2eb991845bb02f6bc3400a455a29f8bf8516ee7cebba5a62', 'docente',                 'Espectador Universitario / Estudiante Regular UCB', TRUE,  'img/avatars/docente.png',  'activo');
SELECT setval('usuarios_id_usuario_seq', (SELECT MAX(id_usuario) FROM usuarios));

INSERT INTO obras (id_obra, id_categoria, titulo, slug, sinopsis, duracion_min, director, dramaturgo, anio_estreno, portada_url, video_url, video_backup_url, trailer_url, es_destacada, visible, precio_base) VALUES
(1, 1, 'Antígona en los Andes', 'antigona-en-los-andes',
 'Una reinterpretación contemporánea de la tragedia griega clásica ambientada en las alturas de la cordillera andina, donde el deber moral choca con las leyes de la ciudad.',
 95, 'Marcelo Ortiz', 'Sofía Morales', 2024,
 'https://images.unsplash.com/photo-1507676184212-d03ab07a01bf?auto=format&fit=crop&w=1200&q=80',
 'assets/video/hero-teatro-ucb.mp4',
 'https://lh3.googleusercontent.com/d/1Bf83hK89-ZkWwYkR_8Y8Y2888',
 'https://www.youtube.com/watch?v=PMm7T9jXWYA', TRUE, TRUE, 50.00),

(2, 2, 'El Médico a Palos', 'el-medico-a-palos',
 'Adaptación paceña de la inmortal farsa de Molière. Don Bartolo, un leñador pícaro, es tomado por el más eminente doctor mediante una serie de divertidos malentendidos.',
 75, 'Camila Rocha', 'Molière (Adapt. Teatro UCB)', 2023,
 'https://images.unsplash.com/photo-1469488865564-c2de10f69f96?auto=format&fit=crop&w=1200&q=80',
 'assets/video/hero-teatro-ucb.mp4',
 '',
 'https://www.youtube.com/watch?v=PMm7T9jXWYA', TRUE, TRUE, 50.00),

(3, 3, 'Los Miserables: Voces de Libertad', 'los-miserables-voces-de-libertad',
 'Montaje sinfónico-coral estudiantil de la monumental obra inspirada en Víctor Hugo.',
 130, 'Fernando Barrientos', 'Alain Boublil & Claude-Michel Schönberg', 2025,
 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=1200&q=80',
 'assets/video/hero-teatro-ucb.mp4',
 '',
 'https://www.youtube.com/watch?v=PMm7T9jXWYA', TRUE, TRUE, 50.00),

(4, 1, 'La Casa de Bernarda Alba', 'la-casa-de-bernarda-alba',
 'La opresión familiar, el luto impuesto y la pasión contenida en un pueblo andino.',
 85, 'Valeria Paz', 'Federico García Lorca', 2022,
 'https://images.unsplash.com/photo-1460723237483-7a6dc9d0b212?auto=format&fit=crop&w=1200&q=80',
 'assets/video/hero-teatro-ucb.mp4',
 '',
 'https://www.youtube.com/watch?v=PMm7T9jXWYA', FALSE, TRUE, 50.00);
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
(1, 2, 2, 59.00,  'BOB', 'qr', 'PAG-UCB-2026-0001', 'completado'),
(2, 3, 3, 39.00,  'BOB', 'qr', 'PAG-UCB-2026-0002', 'completado'),
(3, 5, 4, 59.00,  'BOB', 'qr', 'PAG-UCB-2026-0003', 'completado');
SELECT setval('pagos_id_pago_seq', (SELECT MAX(id_pago) FROM pagos));

INSERT INTO reservas_plazas (id_reserva, id_usuario, id_obra, id_funcion, codigo_reserva, asiento_plaza, fila, columna, asistente_nombre, asistente_email, id_usuario_asistente, tipo_asistente, confirmacion_asistencia, es_estudiante_ucb, descuento_aplicado, precio_final, fecha_funcion, estado) VALUES
(1, 2, 1, 1, 'RES-UCB-2026-A101', 'Platea Central F-12', 'F', 12, 'Antonio Vargas', 'antonio.vargas@ucb.edu.bo', 2, 'universitario_ucb', 'confirmada', TRUE, 25.00, 25.00, '2026-11-28 19:30:00+00', 'confirmada'),
(2, 3, 2, 3, 'RES-UCB-2026-B202', 'Platea Baja C-08',     'C', 8,  'Rodrigo Silva',  'espectador.regular@gmail.com', 3, 'regular_registrado', 'confirmada', FALSE, 4.00, 46.00, '2026-11-30 18:00:00+00', 'confirmada'),
(3, 1, 4, 4, 'RES-UCB-2026-DIR1', 'Palco Oficial P-01',   'P', 1,  'Director Escénico Teatro UCB', 'direc.teatro1@gmail.com', 1, 'universitario_ucb', 'confirmada', FALSE, 0.00, 50.00, '2026-12-07 19:00:00+00', 'confirmada');
SELECT setval('reservas_plazas_id_reserva_seq', (SELECT MAX(id_reserva) FROM reservas_plazas));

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
(1, 1, 8, 'Revista Escénica Boliviana & Artes UCB', 94, 
 'Catarsis en las alturas: La consagración de un clásico universal con alma andina',
 'La adaptación de Antígona en los Andes constituye un hito para el teatro universitario boliviano. La dirección de Diego Aramburo acierta al trasladar la tensión del mito tebano a los paisajes altiplánicos, donde la tierra y el honor adquieren una dimensión mística y telúrica. El trabajo actoral demuestra un rigor técnico admirable, destacando una proyección de voz impecable y un aprovechamiento magistral de la iluminación en claroscuro. La fusión de instrumentos autóctonos en vivo aporta una atmósfera de sobrecogedora solemnidad.',
 'Aclamación de la Crítica (94/100) — Una puesta en escena brillante, madura y asertiva que trasciende la academia.', TRUE, '2026-11-21 21:30:00+00'),

(2, 1, 9, 'Cuadernos de Crítica Teatral Latinoamericana', 90,
 'Dramaturgia de resistencia: El vigor poético de Antígona en la escena contemporánea',
 'Pocas veces se observa en escenarios estudiantiles una articulación tan madura entre dramaturgia clásica e identidad autóctona. El montaje respeta el núcleo trágico del texto mientras dialoga fluidamente con problemáticas sociales vigentes. La escenografía minimalista potencia las actuaciones, permitiendo que el conflicto entre la ley humana y la ley divina resuene con fuerza incontestable.',
 'Excelente (90/100) — Montaje riguroso, potente y de gran madurez escénica.', FALSE, '2026-11-22 18:00:00+00'),

(3, 2, 8, 'Diario Crítica Cultural', 88,
 'Molière con gracia criolla: Sátira médica y ritmo cómico impecable',
 'El Médico a Palos logra un equilibrio sumamente difícil: conservar el espíritu de la farsa francesa del siglo XVII mientras conecta con la picardía y el humor del público boliviano. El elenco demuestra una coordinación rítmica impecable en las escenas corales y los gags físicos. Una lección de comedia que deleita sin caer en la caricatura fácil.',
 'Muy Favorable (88/100) — Ritmo cómico vertiginoso y dirección asertiva.', TRUE, '2026-11-20 20:00:00+00'),

(4, 4, 9, 'Revista Iberoamericana de Teatro', 96,
 'Opresión, silencio y luto: El sobrecogedor universo lorquiano en el escenario UCB',
 'La producción de La Casa de Bernarda Alba bajo la dirección del elenco de la UCB es una revelación. El clima asfixiante del encierro femenino se transmite con una opresión visceral que atrapa al espectador desde el primer minuto. Las actuaciones son de un dramatismo desgarrador y la tensión contenida estalla con una fuerza visual conmovedora. Sin duda, una de las mejores adaptaciones lorquianas vistas en el país.',
 'Obra Maestra (96/100) — Intensidad dramática absoluta y dirección de arte sobresaliente.', TRUE, '2026-11-22 22:00:00+00'),

(5, 6, 8, 'Revista Escénica Boliviana & Artes UCB', 91,
 'El dilema existencial en claroscuro: Un Hamlet reflexivo y desafiante',
 'Abordar Hamlet siempre es un desafío mayúsculo; el elenco universitario lo asume con valentía y precisión conceptual. Los soliloquios se interpretan con una hondura psicológica que conmueve, alejándose de la grandilocuencia vacía para explorar la angustia íntima de la duda. El tratamiento de la luz y el vestuario austero sitúan el foco en la densidad del texto shakespeariano.',
 'Sobresaliente (91/100) — Excelente trabajo actoral y madurez conceptual.', TRUE, '2026-11-19 19:30:00+00');
