import { Component, inject } from '@angular/core';
import { GRUPOS, TECNOLOGIAS } from '../../../core/data/tecnologias';
import { IdiomaService } from '../../../core/services/idioma.service';
import { Aparecer } from '../../../shared/directives/aparecer';

/**
 * Sección de tecnologías agrupadas por área. Se resaltan las que se usaron
 * en proyectos publicados.
 */
@Component({
  selector: 'app-tecnologias',
  imports: [Aparecer],
  templateUrl: './tecnologias.html',
  styleUrl: './tecnologias.scss',
})
export class Tecnologias {
  protected readonly textos = inject(IdiomaService).textos;

  protected readonly grupos = GRUPOS.map((grupo) => ({
    nombre: grupo,
    tecnologias: TECNOLOGIAS.filter((t) => t.grupo === grupo),
  }));
}
