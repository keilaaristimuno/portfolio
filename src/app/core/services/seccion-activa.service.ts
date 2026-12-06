import { Injectable, signal } from '@angular/core';

/**
 * Sección de la página de inicio que se está viendo en pantalla.
 * La actualiza la página de inicio al hacer scroll y la lee el menú para resaltar su link.
 */
@Injectable({ providedIn: 'root' })
export class SeccionActivaService {
  private readonly actualInterna = signal<string | null>(null);

  /** `id` de la sección visible, o `null` si no hay ninguna (por ejemplo, fuera del inicio). */
  readonly actual = this.actualInterna.asReadonly();

  /**
   * Observa las secciones indicadas y actualiza `actual` con la que cruza
   * una línea imaginaria a media altura de la pantalla.
   *
   * @returns Función que deja de observar y limpia la sección activa.
   */
  observar(secciones: HTMLElement[]): () => void {
    if (!('IntersectionObserver' in window)) {
      return () => {};
    }

    const observer = new IntersectionObserver(
      (entradas) => {
        for (const entrada of entradas) {
          if (entrada.isIntersecting) {
            this.actualInterna.set(entrada.target.id);
          }
        }
      },
      // Reduce el área observada a una franja de 1px a mitad de pantalla:
      // solo una sección puede cruzarla a la vez.
      { rootMargin: '-50% 0px -50% 0px' },
    );

    secciones.forEach((s) => observer.observe(s));

    return () => {
      observer.disconnect();
      this.actualInterna.set(null);
    };
  }
}
