import { DOCUMENT } from '@angular/common';
import { Injectable, inject } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { SITIO } from '../data/sitio';

/** Datos de una página para buscadores y vistas previas de links. */
export interface DatosSeo {
  titulo: string;
  descripcion: string;
  /** Ruta de la página desde la raíz, por ejemplo `/proyectos/lechuceria`. */
  ruta: string;
}

/**
 * Actualiza el título, la descripción, la URL canónica y las etiquetas Open Graph
 * y de Twitter de la página actual. Con el prerender, quedan escritas en el HTML
 * de cada página, que es lo que leen Google, LinkedIn y WhatsApp.
 */
@Injectable({ providedIn: 'root' })
export class SeoService {
  private readonly titulo = inject(Title);
  private readonly meta = inject(Meta);
  private readonly documento = inject(DOCUMENT);

  actualizar({ titulo, descripcion, ruta }: DatosSeo): void {
    const url = SITIO.url + ruta;
    const imagen = SITIO.url + SITIO.imagen;

    this.titulo.setTitle(titulo);
    this.meta.updateTag({ name: 'description', content: descripcion });

    this.meta.updateTag({ property: 'og:type', content: 'website' });
    this.meta.updateTag({ property: 'og:locale', content: 'es_AR' });
    this.meta.updateTag({ property: 'og:title', content: titulo });
    this.meta.updateTag({ property: 'og:description', content: descripcion });
    this.meta.updateTag({ property: 'og:url', content: url });
    this.meta.updateTag({ property: 'og:image', content: imagen });
    this.meta.updateTag({ property: 'og:image:width', content: '1200' });
    this.meta.updateTag({ property: 'og:image:height', content: '630' });
    this.meta.updateTag({ property: 'og:image:alt', content: 'Keila Aristimuño, desarrolladora Full Stack' });

    this.meta.updateTag({ name: 'twitter:card', content: 'summary_large_image' });
    this.meta.updateTag({ name: 'twitter:title', content: titulo });
    this.meta.updateTag({ name: 'twitter:description', content: descripcion });
    this.meta.updateTag({ name: 'twitter:image', content: imagen });

    this.actualizarCanonica(url);
  }

  /** Indica a los buscadores cuál es la dirección principal de la página. */
  private actualizarCanonica(url: string): void {
    let enlace = this.documento.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!enlace) {
      enlace = this.documento.createElement('link');
      enlace.rel = 'canonical';
      this.documento.head.appendChild(enlace);
    }
    enlace.href = url;
  }
}
