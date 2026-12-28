import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { buscarProyecto } from '../data/proyectos';
import { idiomaDeUrl, rutaEnIdioma } from '../services/idioma.service';

/**
 * Permite entrar a `/proyectos/:id` (o `/en/proyectos/:id`) solo si el proyecto existe;
 * si no, vuelve a la sección de proyectos del mismo idioma.
 */
export const proyectoExisteGuard: CanActivateFn = (route, state) =>
  buscarProyecto(route.paramMap.get('id'))
    ? true
    : inject(Router).createUrlTree([rutaEnIdioma('/', idiomaDeUrl(state.url))], {
        fragment: 'proyectos',
      });
