import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { buscarProyecto } from '../data/proyectos';

/** Permite entrar a `/proyectos/:id` solo si el proyecto existe; si no, vuelve a la sección de proyectos. */
export const proyectoExisteGuard: CanActivateFn = (route) =>
  buscarProyecto(route.paramMap.get('id'))
    ? true
    : inject(Router).createUrlTree(['/'], { fragment: 'proyectos' });
