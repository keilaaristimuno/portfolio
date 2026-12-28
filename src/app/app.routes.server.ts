import { RenderMode, ServerRoute } from '@angular/ssr';
import { PROYECTOS } from './core/data/proyectos';

/** Parámetros de cada proyecto para generar su página al compilar. */
const parametrosProyectos = async () => PROYECTOS.map((p) => ({ id: p.id }));

export const serverRoutes: ServerRoute[] = [
  {
    // Genera un HTML estático por cada proyecto y por cada idioma al compilar.
    path: 'proyectos/:id',
    renderMode: RenderMode.Prerender,
    getPrerenderParams: parametrosProyectos,
  },
  {
    path: 'en/proyectos/:id',
    renderMode: RenderMode.Prerender,
    getPrerenderParams: parametrosProyectos,
  },
  {
    path: '**',
    renderMode: RenderMode.Prerender,
  },
];
