/* Programa: src/app/core/models/plan.model.ts | Utilidad: Módulo componente de la plataforma Teatro UCB. */

export interface Plan {
  id_plan:       number;
  nombre:        string;
  slug:          string;
  precio:        number;
  moneda:        string;
  duracion_dias: number;
  descripcion:   string | null;
  activo:        boolean;
}

export interface Suscripcion {
  id_suscripcion: number;
  id_usuario:     number;
  id_plan:        number;
  fecha_inicio:   string;
  fecha_fin:      string;
  estado:         'activa' | 'vencida' | 'cancelada';
  auto_renovar:   boolean;
  creado_en:      string;
}
