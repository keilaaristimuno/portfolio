import { Component, DestroyRef, ElementRef, afterNextRender, inject } from '@angular/core';
import { SITIO } from '../../core/data/sitio';
import { IdiomaService } from '../../core/services/idioma.service';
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

    const idioma = inject(IdiomaService);
    const perfil = idioma.perfil();
    inject(SeoService).actualizar({
      titulo: `${perfil.nombre} · ${perfil.rol}`,
      descripcion: SITIO.descripcion[idioma.idioma()],
      ruta: '/',
    });

    afterNextRender(() => {
      const secciones = [...elemento.nativeElement.querySelectorAll<HTMLElement>('section[id]')];
      destroyRef.onDestroy(seccionActiva.observar(secciones));
    });
  }
}
