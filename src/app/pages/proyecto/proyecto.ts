import { Component, computed, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { buscarProyecto, PROYECTOS } from '../../core/data/proyectos';
import { Captura } from '../../core/models/proyecto.model';
import { ChipsStack } from '../../shared/components/chips-stack/chips-stack';

/**
 * Página de detalle de un proyecto (`/proyectos/:id`): capturas, problema,
 * qué se hizo, decisiones tomadas y aprendizajes.
 */
@Component({
  selector: 'app-proyecto',
  imports: [RouterLink, ChipsStack],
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

  /** `true` si la captura es de celular (más alta que ancha). */
  protected esVertical(captura: Captura): boolean {
    return captura.alto > captura.ancho;
  }
}
