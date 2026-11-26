/* Programa: src/app/core/models/categoria.model.ts | Utilidad: Módulo componente de la plataforma Teatro UCB. */

export interface Categoria {
  id_categoria: number;
  nombre:       string;
  slug:         string;
  descripcion:  string | null;
  orden:        number;
}
