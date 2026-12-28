import { DOCUMENT, Location } from '@angular/common';
import { Injectable, computed, effect, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router } from '@angular/router';
import { filter, map } from 'rxjs';
import { PERFILES, PROYECTOS_POR_IDIOMA } from '../data/contenido';
import { Idioma, TEXTOS } from '../i18n/textos';
import { Proyecto } from '../models/proyecto.model';

/** Prefijo de las rutas en inglés. El español, idioma por defecto, no lleva prefijo. */
const PREFIJO_EN = '/en';

/** Quita de una URL la consulta (`?…`) y el fragmento (`#…`). */
function soloRuta(url: string): string {
  return url.split(/[?#]/)[0] || '/';
}

/** Idioma de una URL según su prefijo: `/en` y `/en/…` son inglés; el resto, español. */
export function idiomaDeUrl(url: string): Idioma {
  const ruta = soloRuta(url);
  return ruta === PREFIJO_EN || ruta.startsWith(`${PREFIJO_EN}/`) ? 'en' : 'es';
}

/**
 * Convierte una ruta en la ruta equivalente de otro idioma.
 * Acepta rutas con o sin prefijo: `('/proyectos/x', 'en')` y `('/en/proyectos/x', 'en')`
 * devuelven `/en/proyectos/x`.
 */
export function rutaEnIdioma(url: string, idioma: Idioma): string {
  const ruta = soloRuta(url);
  const base = idiomaDeUrl(ruta) === 'en' ? ruta.slice(PREFIJO_EN.length) || '/' : ruta;
  if (idioma === 'es') {
    return base;
  }
  return base === '/' ? PREFIJO_EN : PREFIJO_EN + base;
}

/**
 * Idioma de la aplicación (español o inglés).
 *
 * - El idioma sale de la URL: cada idioma tiene sus propias páginas prerenderizadas,
 *   con su propio link para compartir e indexar.
 * - Expone los textos de la interfaz y el contenido (perfil y proyectos) del idioma actual,
 *   y arma los links internos
 *   para que respeten el idioma en el que se está navegando.
 * - Mantiene actualizado el atributo `lang` de `<html>`, que usan los lectores de pantalla
 *   y los buscadores.
 */
@Injectable({ providedIn: 'root' })
export class IdiomaService {
  private readonly router = inject(Router);
  private readonly document = inject(DOCUMENT);

  /**
   * URL actual. El valor inicial se toma de `Location` (y no del router) porque el menú
   * se crea antes de que termine la primera navegación: así el prerender y la hidratación
   * arrancan con el mismo idioma.
   */
  private readonly url = toSignal(
    this.router.events.pipe(
      filter((e): e is NavigationEnd => e instanceof NavigationEnd),
      map((e) => e.urlAfterRedirects),
    ),
    { initialValue: inject(Location).path() || '/' },
  );

  /** Idioma actual. */
  readonly idioma = computed(() => idiomaDeUrl(this.url()));

  /** Textos de la interfaz en el idioma actual. */
  readonly textos = computed(() => TEXTOS[this.idioma()]);

  /** Perfil en el idioma actual. */
  readonly perfil = computed(() => PERFILES[this.idioma()]);

  /** Proyectos en el idioma actual. */
  readonly proyectos = computed(() => PROYECTOS_POR_IDIOMA[this.idioma()]);

  /** Idioma al que lleva el botón de cambio. */
  readonly otroIdioma = computed<Idioma>(() => (this.idioma() === 'es' ? 'en' : 'es'));

  /** La página actual en el otro idioma, para el botón de cambio. */
  readonly rutaOtroIdioma = computed(() => rutaEnIdioma(this.url(), this.otroIdioma()));

  constructor() {
    effect(() => {
      this.document.documentElement.lang = this.idioma();
    });
  }

  /** Devuelve el proyecto con el id indicado en el idioma actual, o `undefined` si no existe. */
  proyecto(id: string): Proyecto | undefined {
    return this.proyectos().find((p) => p.id === id);
  }

  /** Devuelve una ruta interna con el prefijo del idioma actual, por ejemplo `/proyectos/x` → `/en/proyectos/x`. */
  ruta(ruta: string): string {
    return rutaEnIdioma(ruta, this.idioma());
  }
}
