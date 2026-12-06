import { Routes } from '@angular/router';
import { proyectoExisteGuard } from './core/guards/proyecto-existe.guard';

/** El título y las etiquetas de cada página los define `SeoService` desde cada componente. */
export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./pages/inicio/inicio').then((m) => m.Inicio),
  },
  {
    path: 'proyectos/:id',
    canActivate: [proyectoExisteGuard],
    loadComponent: () => import('./pages/proyecto/proyecto').then((m) => m.Proyecto),
  },
  { path: '**', redirectTo: '' },
];
