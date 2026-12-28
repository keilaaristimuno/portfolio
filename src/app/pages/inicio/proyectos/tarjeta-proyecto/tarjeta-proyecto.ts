import { Component, computed, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Proyecto } from '../../../../core/models/proyecto.model';
import { IdiomaService } from '../../../../core/services/idioma.service';
import { ChipsStack } from '../../../../shared/components/chips-stack/chips-stack';

/**
 * Tarjeta de un proyecto: portada, contexto, resumen, tecnologías y enlaces
 * a la demo, al código y a la página de detalle.
 */
@Component({
  selector: 'app-tarjeta-proyecto',
  imports: [RouterLink, ChipsStack],
  templateUrl: './tarjeta-proyecto.html',
  styleUrl: './tarjeta-proyecto.scss',
  host: {
    class: 'tarjeta',
    '[class.tarjeta--destacada]': 'proyecto().destacado',
  },
})
export class TarjetaProyecto {
  readonly proyecto = input.required<Proyecto>();

  protected readonly idioma = inject(IdiomaService);
  protected readonly textos = this.idioma.textos;

  /** `true` si la portada es una captura de celular (más alta que ancha). */
  protected readonly portadaVertical = computed(() => {
    const portada = this.proyecto().portada;
    return !!portada && portada.alto > portada.ancho;
  });
}
