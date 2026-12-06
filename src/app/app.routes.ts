import { ResolveFn, Routes } from '@angular/router';
import { buscarProyecto } from './core/data/proyectos';
import { proyectoExisteGuard } from './core/guards/proyecto-existe.guard';

/** Título de la pestaña en la página de un proyecto, por ejemplo "Lechucería · Keila Aristimuño". */
const tituloProyecto: ResolveFn<string> = (route) =>
  `${buscarProyecto(route.paramMap.get('id'))?.nombre ?? 'Proyecto'} · Keila Aristimuño`;

export const routes: Routes = [
  {
    path: '',
    title: 'Keila Aristimuño · Desarrolladora Full Stack',
    loadComponent: () => import('./pages/inicio/inicio').then((m) => m.Inicio),
  },
  {
    path: 'proyectos/:id',
    title: tituloProyecto,
    canActivate: [proyectoExisteGuard],
    loadComponent: () => import('./pages/proyecto/proyecto').then((m) => m.Proyecto),
  },
  { path: '**', redirectTo: '' },
];
