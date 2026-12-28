import { Routes } from '@angular/router';
import { proyectoExisteGuard } from './core/guards/proyecto-existe.guard';

/** Páginas del sitio. Se repiten con y sin el prefijo de idioma. */
const PAGINAS: Routes = [
  {
    path: '',
    loadComponent: () => import('./pages/inicio/inicio').then((m) => m.Inicio),
  },
  {
    path: 'proyectos/:id',
    canActivate: [proyectoExisteGuard],
    loadComponent: () => import('./pages/proyecto/proyecto').then((m) => m.Proyecto),
  },
  // Cualquier otra ruta vuelve al inicio del mismo idioma.
  { path: '**', redirectTo: '' },
];

/**
 * El español es el idioma por defecto y no lleva prefijo; el inglés vive bajo `/en`.
 * El título y las etiquetas de cada página los define `SeoService` desde cada componente.
 */
export const routes: Routes = [
  { path: 'en', children: PAGINAS },
  { path: '', children: PAGINAS },
];
