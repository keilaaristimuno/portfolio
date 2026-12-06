import { RenderMode, ServerRoute } from '@angular/ssr';
import { PROYECTOS } from './core/data/proyectos';

export const serverRoutes: ServerRoute[] = [
  {
    // Genera un HTML estático por cada proyecto al compilar.
    path: 'proyectos/:id',
    renderMode: RenderMode.Prerender,
    getPrerenderParams: async () => PROYECTOS.map((p) => ({ id: p.id })),
  },
  {
    path: '**',
    renderMode: RenderMode.Prerender,
  },
];
