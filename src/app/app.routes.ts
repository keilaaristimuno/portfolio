import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    title: 'Keila Aristimuño · Desarrolladora Full Stack',
    loadComponent: () => import('./pages/inicio/inicio').then((m) => m.Inicio),
  },
  { path: '**', redirectTo: '' },
];
