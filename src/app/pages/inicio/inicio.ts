import { Component, DestroyRef, ElementRef, afterNextRender, inject } from '@angular/core';
import { SeccionActivaService } from '../../core/services/seccion-activa.service';
import { Aparecer } from '../../shared/directives/aparecer';
import { Presentacion } from './presentacion/presentacion';
import { Proyectos } from './proyectos/proyectos';
import { Recorrido } from './recorrido/recorrido';
import { Tecnologias } from './tecnologias/tecnologias';

/**
 * Página principal: reúne todas las secciones del portfolio e informa al menú
 * cuál se está viendo.
 */
@Component({
  selector: 'app-inicio',
  imports: [Aparecer, Presentacion, Proyectos, Tecnologias, Recorrido],
  templateUrl: './inicio.html',
  styleUrl: './inicio.scss',
})
export class Inicio {
  protected readonly secciones = [{ id: 'contacto', titulo: 'Contacto' }];

  constructor() {
    const elemento = inject<ElementRef<HTMLElement>>(ElementRef);
    const seccionActiva = inject(SeccionActivaService);
    const destroyRef = inject(DestroyRef);

    afterNextRender(() => {
      const secciones = [...elemento.nativeElement.querySelectorAll<HTMLElement>('section[id]')];
      destroyRef.onDestroy(seccionActiva.observar(secciones));
    });
  }
}
