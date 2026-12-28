import { Component, ElementRef, computed, inject, input, signal, viewChild } from '@angular/core';
import { Captura } from '../../../core/models/proyecto.model';
import { IdiomaService } from '../../../core/services/idioma.service';

/**
 * Visor de imágenes a pantalla completa sobre la misma página.
 * Usa un `<dialog>` modal: se cierra con la cruz, con Escape o tocando fuera de la imagen,
 * y al cerrarse el foco vuelve al elemento que lo abrió. Con más de una imagen,
 * permite pasar de una a otra con las flechas de la pantalla o del teclado.
 */
@Component({
  selector: 'app-visor-imagenes',
  templateUrl: './visor-imagenes.html',
  styleUrl: './visor-imagenes.scss',
})
export class VisorImagenes {
  readonly imagenes = input.required<Captura[]>();

  protected readonly textos = inject(IdiomaService).textos;

  private readonly dialogo = viewChild.required<ElementRef<HTMLDialogElement>>('dialogo');

  /** Posición de la imagen visible, o `null` si el visor está cerrado. */
  protected readonly indice = signal<number | null>(null);

  protected readonly actual = computed(() => {
    const i = this.indice();
    return i === null ? null : this.imagenes()[i];
  });

  /** Abre el visor en la imagen indicada. */
  abrir(indice: number): void {
    this.indice.set(indice);
    const dialogo = this.dialogo().nativeElement;
    if (!dialogo.open) {
      dialogo.showModal();
    }
  }

  /** Cierra el visor. */
  cerrar(): void {
    this.dialogo().nativeElement.close();
  }

  /** Pasa a la imagen anterior (`-1`) o siguiente (`1`), en forma circular. */
  protected mover(paso: number): void {
    const total = this.imagenes().length;
    this.indice.update((i) => (i === null ? null : (i + paso + total) % total));
  }

  /** Cierra si el clic fue en el fondo y no sobre la imagen o los botones. */
  protected alHacerClic(evento: MouseEvent): void {
    if (evento.target === evento.currentTarget) {
      this.cerrar();
    }
  }

  protected alPresionarTecla(evento: KeyboardEvent): void {
    if (evento.key === 'ArrowLeft') {
      this.mover(-1);
    } else if (evento.key === 'ArrowRight') {
      this.mover(1);
    }
  }
}
