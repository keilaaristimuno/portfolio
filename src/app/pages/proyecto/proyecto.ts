import { Component, computed, effect, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PERFIL } from '../../core/data/perfil';
import { IdiomaService } from '../../core/services/idioma.service';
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

  protected readonly idioma = inject(IdiomaService);
  protected readonly textos = this.idioma.textos;

  /** El guard de la ruta garantiza que el proyecto existe. */
  protected readonly proyecto = computed(() => this.idioma.proyecto(this.id())!);

  /** Proyecto que sigue en la lista; después del último vuelve al primero. */
  protected readonly siguiente = computed(() => {
    const proyectos = this.idioma.proyectos();
    const i = proyectos.findIndex((p) => p.id === this.id());
    return proyectos[(i + 1) % proyectos.length];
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
