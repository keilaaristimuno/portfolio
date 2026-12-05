import { DOCUMENT } from '@angular/common';
import { Injectable, afterNextRender, computed, inject, signal } from '@angular/core';

export type Tema = 'light' | 'dark';

const CLAVE = 'tema';

/**
 * Maneja el modo día/noche.
 * - Guarda la elección en localStorage para recordarla en la próxima visita.
 * - Si la persona nunca eligió, respeta el modo de su sistema (prefers-color-scheme).
 * - Aplica el tema poniendo data-theme="light|dark" en <html>; los colores salen de _tokens.scss.
 */
@Injectable({ providedIn: 'root' })
export class TemaService {
  private readonly document = inject(DOCUMENT);

  /**
   * Tema actual. Arranca en 'light' tanto en el build como en el navegador, para que el HTML
   * prerenderizado y el que arma Angular al hidratar coincidan (si no, Angular tira un error
   * de hidratación porque el ícono sol/luna no es el mismo).
   */
  readonly tema = signal<Tema>('light');
  readonly esNoche = computed(() => this.tema() === 'dark');

  constructor() {
    // afterNextRender corre SOLO en el navegador y DESPUÉS de hidratar.
    // Ahí ya podemos leer localStorage y el modo del sistema sin romper nada.
    afterNextRender(() => this.tema.set(this.leerPreferencia()));
  }

  alternar(): void {
    const nuevo: Tema = this.esNoche() ? 'light' : 'dark';
    this.tema.set(nuevo);
    this.document.documentElement.setAttribute('data-theme', nuevo);
    try {
      localStorage.setItem(CLAVE, nuevo); // solo se guarda cuando la persona elige
    } catch {
      // modo incógnito o almacenamiento bloqueado: funciona igual, solo no se recuerda
    }
  }

  private leerPreferencia(): Tema {
    try {
      const guardado = localStorage.getItem(CLAVE);
      if (guardado === 'light' || guardado === 'dark') return guardado;
    } catch {}
    // matchMedia no existe en el entorno de tests (jsdom), por eso el chequeo.
    const sistemaOscuro =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-color-scheme: dark)').matches;
    return sistemaOscuro ? 'dark' : 'light';
  }
}
