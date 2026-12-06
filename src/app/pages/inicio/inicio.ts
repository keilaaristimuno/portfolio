import { Component, DestroyRef, ElementRef, afterNextRender, inject } from '@angular/core';
import { PERFIL } from '../../core/data/perfil';
import { SITIO } from '../../core/data/sitio';
import { SeccionActivaService } from '../../core/services/seccion-activa.service';
import { SeoService } from '../../core/services/seo.service';
import { Contacto } from './contacto/contacto';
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
  imports: [Presentacion, Proyectos, Tecnologias, Recorrido, Contacto],
  templateUrl: './inicio.html',
  styleUrl: './inicio.scss',
})
export class Inicio {
  constructor() {
    const elemento = inject<ElementRef<HTMLElement>>(ElementRef);
    const seccionActiva = inject(SeccionActivaService);
    const destroyRef = inject(DestroyRef);

    inject(SeoService).actualizar({
      titulo: `${PERFIL.nombre} · ${PERFIL.rol}`,
      descripcion: SITIO.descripcion,
      ruta: '/',
    });

    afterNextRender(() => {
      const secciones = [...elemento.nativeElement.querySelectorAll<HTMLElement>('section[id]')];
      destroyRef.onDestroy(seccionActiva.observar(secciones));
    });
  }
}
