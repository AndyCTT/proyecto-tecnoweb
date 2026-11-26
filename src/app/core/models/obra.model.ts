/* Programa: src/app/core/models/obra.model.ts | Utilidad: Módulo componente de la plataforma Teatro UCB. */

export interface Obra {
  id_obra:        number;
  id_categoria:   number;
  titulo:         string;
  slug:           string;
  sinopsis:       string;
  duracion_min:   number;
  director:       string;
  dramaturgo:     string | null;
  sala_original:  string | null;
  anio_estreno:   number;
  clasificacion:  string;
  poster_url:     string;
  banner_url:     string | null;
  trailer_url:    string | null;
  video_url:      string;
  es_destacada:   boolean;
  es_estreno:     boolean;
  requiere_ppv:   boolean;
  vistas_totales: number;
  creado_en:      string;
}
