import { DOCUMENT } from '@angular/common';
import { Injectable, inject } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { SITIO } from '../data/sitio';
import { Idioma } from '../i18n/textos';
import { IdiomaService, rutaEnIdioma } from './idioma.service';

/** Datos de una página para buscadores y vistas previas de links. */
export interface DatosSeo {
  titulo: string;
  descripcion: string;
  /**
   * Ruta de la página sin el prefijo de idioma, por ejemplo `/proyectos/lechuceria`.
   * El servicio arma la dirección de cada idioma.
   */
  ruta: string;
}

/** Código regional de Open Graph para cada idioma. */
const LOCALES: Record<Idioma, string> = { es: 'es_AR', en: 'en_US' };

/** Idiomas del sitio, en el orden en que se declaran las versiones alternativas. */
const IDIOMAS: Idioma[] = ['es', 'en'];

/**
 * Actualiza el título, la descripción, la URL canónica, las versiones en otros idiomas
 * y las etiquetas Open Graph y de Twitter de la página actual. Con el prerender, quedan
 * escritas en el HTML de cada página, que es lo que leen Google, LinkedIn y WhatsApp.
 */
@Injectable({ providedIn: 'root' })
export class SeoService {
  private readonly titulo = inject(Title);
  private readonly meta = inject(Meta);
  private readonly documento = inject(DOCUMENT);
  private readonly idioma = inject(IdiomaService);

  actualizar({ titulo, descripcion, ruta }: DatosSeo): void {
    const idioma = this.idioma.idioma();
    const url = this.urlEn(ruta, idioma);
    const imagen = SITIO.url + SITIO.imagen;

    this.titulo.setTitle(titulo);
    this.meta.updateTag({ name: 'description', content: descripcion });

    this.meta.updateTag({ property: 'og:type', content: 'website' });
    this.meta.updateTag({ property: 'og:locale', content: LOCALES[idioma] });
    this.meta.updateTag({
      property: 'og:locale:alternate',
      content: LOCALES[idioma === 'es' ? 'en' : 'es'],
    });
    this.meta.updateTag({ property: 'og:title', content: titulo });
    this.meta.updateTag({ property: 'og:description', content: descripcion });
    this.meta.updateTag({ property: 'og:url', content: url });
    this.meta.updateTag({ property: 'og:image', content: imagen });
    this.meta.updateTag({ property: 'og:image:width', content: '1200' });
    this.meta.updateTag({ property: 'og:image:height', content: '630' });
    this.meta.updateTag({ property: 'og:image:alt', content: SITIO.imagenAlt[idioma] });

    this.meta.updateTag({ name: 'twitter:card', content: 'summary_large_image' });
    this.meta.updateTag({ name: 'twitter:title', content: titulo });
    this.meta.updateTag({ name: 'twitter:description', content: descripcion });
    this.meta.updateTag({ name: 'twitter:image', content: imagen });

    this.actualizarEnlace('link[rel="canonical"]', { rel: 'canonical' }, url);
    this.actualizarAlternativas(ruta);
  }

  /** Dirección completa de una ruta en el idioma indicado. */
  private urlEn(ruta: string, idioma: Idioma): string {
    return SITIO.url + rutaEnIdioma(ruta, idioma);
  }

  /**
   * Declara la página equivalente en cada idioma (`hreflang`), para que los buscadores
   * muestren la versión que corresponde a cada persona. `x-default` es la versión
   * para quien no habla ninguno de los dos idiomas: la española.
   */
  private actualizarAlternativas(ruta: string): void {
    for (const idioma of IDIOMAS) {
      this.actualizarEnlace(
        `link[rel="alternate"][hreflang="${idioma}"]`,
        { rel: 'alternate', hreflang: idioma },
        this.urlEn(ruta, idioma),
      );
    }
    this.actualizarEnlace(
      'link[rel="alternate"][hreflang="x-default"]',
      { rel: 'alternate', hreflang: 'x-default' },
      this.urlEn(ruta, 'es'),
    );
  }

  /** Crea el `<link>` indicado en `<head>` si no existe y actualiza su dirección. */
  private actualizarEnlace(
    selector: string,
    atributos: Record<string, string>,
    href: string,
  ): void {
    let enlace = this.documento.head.querySelector<HTMLLinkElement>(selector);
    if (!enlace) {
      enlace = this.documento.createElement('link');
      for (const [nombre, valor] of Object.entries(atributos)) {
        enlace.setAttribute(nombre, valor);
      }
      this.documento.head.appendChild(enlace);
    }
    enlace.href = href;
  }
}
