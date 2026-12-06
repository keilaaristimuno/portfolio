import { Component, computed, effect, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PERFIL } from '../../core/data/perfil';
import { buscarProyecto, PROYECTOS } from '../../core/data/proyectos';
import { SeoService } from '../../core/services/seo.service';
import { Captura } from '../../core/models/proyecto.model';
import { ChipsStack } from '../../shared/components/chips-stack/chips-stack';
import { VisorImagenes } from '../../shared/components/visor-imagenes/visor-imagenes';

/**
 * Página de detalle de un proyecto (`/proyectos/:id`): capturas, problema,
 * qué se hizo, decisiones tomadas y aprendizajes.
 */
@Component({
  selector: 'app-proyecto',
  imports: [RouterLink, ChipsStack, VisorImagenes],
  templateUrl: './proyecto.html',
  styleUrl: './proyecto.scss',
})
export class Proyecto {
  /** Parámetro `:id` de la ruta, enlazado con `withComponentInputBinding`. */
  readonly id = input.required<string>();

  /** El guard de la ruta garantiza que el proyecto existe. */
  protected readonly proyecto = computed(() => buscarProyecto(this.id())!);

  /** Proyecto que sigue en la lista; después del último vuelve al primero. */
  protected readonly siguiente = computed(() => {
    const i = PROYECTOS.findIndex((p) => p.id === this.id());
    return PROYECTOS[(i + 1) % PROYECTOS.length];
  });

  constructor() {
    const seo = inject(SeoService);
    effect(() => {
      const p = this.proyecto();
      seo.actualizar({
        titulo: `${p.nombre} · ${PERFIL.nombre}`,
        descripcion: `${p.subtitulo}. ${p.resumen}`,
        ruta: `/proyectos/${p.id}`,
      });
    });
  }

  /** `true` si la captura es de celular (más alta que ancha). */
  protected esVertical(captura: Captura): boolean {
    return captura.alto > captura.ancho;
  }
}
