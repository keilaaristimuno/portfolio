import { DestroyRef, Directive, ElementRef, afterNextRender, inject } from '@angular/core';

/**
 * Anima la entrada de un elemento (fundido y desplazamiento hacia arriba) la primera vez
 * que aparece en pantalla.
 *
 * El contenido es visible sin JavaScript: la clase que lo oculta se agrega solo en el
 * navegador y solo a los elementos que están fuera de la pantalla al cargar. No se anima
 * si el usuario tiene activado `prefers-reduced-motion`.
 *
 * @example <section appAparecer>...</section>
 */
@Directive({
  selector: '[appAparecer]',
  host: { class: 'aparecer' },
})
export class Aparecer {
  private readonly elemento = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly destroyRef = inject(DestroyRef);

  constructor() {
    afterNextRender(() => this.observar());
  }

  /** Oculta el elemento y lo muestra cuando al menos el 15 % entra en pantalla. */
  private observar(): void {
    const el = this.elemento.nativeElement;
    const sinAnimacion =
      !('IntersectionObserver' in window) ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (sinAnimacion || el.getBoundingClientRect().top < window.innerHeight) {
      return;
    }

    el.classList.add('aparecer--oculto');

    const observer = new IntersectionObserver(
      ([entrada]) => {
        if (entrada.isIntersecting) {
          el.classList.remove('aparecer--oculto');
          observer.disconnect();
        }
      },
      { threshold: 0.15 },
    );

    observer.observe(el);
    this.destroyRef.onDestroy(() => observer.disconnect());
  }
}
