/* Programa: src/app/models/plan.model.ts | Utilidad: Módulo componente de la plataforma Teatro UCB. */
export interface Plan {
  id_plan: number;
  nombre: string;
  slug: string;
  precio: number;
  moneda: string;
  duracion_dias: number;
  descripcion: string | null;
  activo: boolean;
}
