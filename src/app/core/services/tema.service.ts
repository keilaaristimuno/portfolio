import { DOCUMENT } from '@angular/common';
import { Injectable, afterNextRender, computed, inject, signal } from '@angular/core';

export type Tema = 'light' | 'dark';

/** Clave de localStorage donde se guarda el tema elegido. */
const CLAVE = 'tema';

/**
 * Administra el modo día/noche de la aplicación.
 *
 * - Si el usuario eligió un tema, se guarda en localStorage y se respeta en las próximas visitas.
 * - Si nunca eligió, se usa la preferencia del sistema operativo (`prefers-color-scheme`).
 * - El tema se aplica con el atributo `data-theme` en `<html>`; los colores se definen en `_tokens.scss`.
 */
@Injectable({ providedIn: 'root' })
export class TemaService {
  private readonly document = inject(DOCUMENT);

  /**
   * Tema actual. Comienza en 'light' tanto en el prerender como en el navegador para que
   * el HTML generado y el de la hidratación coincidan; la preferencia real se aplica después.
   */
  readonly tema = signal<Tema>('light');

  /** `true` cuando el tema activo es el oscuro. */
  readonly esNoche = computed(() => this.tema() === 'dark');

  constructor() {
    // Solo se ejecuta en el navegador y luego de la hidratación.
    afterNextRender(() => this.tema.set(this.leerPreferencia()));
  }

  /** Cambia entre día y noche, lo aplica al documento y lo guarda. */
  alternar(): void {
    const nuevo: Tema = this.esNoche() ? 'light' : 'dark';
    this.tema.set(nuevo);
    this.document.documentElement.setAttribute('data-theme', nuevo);
    try {
      localStorage.setItem(CLAVE, nuevo);
    } catch {
      // Almacenamiento no disponible (modo incógnito o bloqueado): el cambio funciona sin persistir.
    }
  }

  /**
   * Devuelve el tema guardado o, si no hay, el del sistema operativo.
   * `matchMedia` se verifica porque no existe en el entorno de tests (jsdom).
   */
  private leerPreferencia(): Tema {
    try {
      const guardado = localStorage.getItem(CLAVE);
      if (guardado === 'light' || guardado === 'dark') return guardado;
    } catch {}
    const sistemaOscuro =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-color-scheme: dark)').matches;
    return sistemaOscuro ? 'dark' : 'light';
  }
}
