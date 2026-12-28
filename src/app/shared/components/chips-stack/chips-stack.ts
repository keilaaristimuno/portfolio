import { Component, computed, inject, input } from '@angular/core';
import { TECNOLOGIAS } from '../../../core/data/tecnologias';
import { Tecnologia, TecnologiaId } from '../../../core/models/tecnologia.model';
import { IdiomaService } from '../../../core/services/idioma.service';

const POR_ID = new Map<TecnologiaId, Tecnologia>(TECNOLOGIAS.map((t) => [t.id, t]));

/** Lista de tecnologías de un proyecto, cada una con su ícono y su nombre. */
@Component({
  selector: 'app-chips-stack',
  template: `
    <ul class="stack" [attr.aria-label]="textos().tecnologias.listado">
      @for (t of tecnologias(); track t.id) {
        <li><img [src]="'/iconos/' + t.id + '.svg'" alt="" width="18" height="18" />{{ t.nombre }}</li>
      }
    </ul>
  `,
  styleUrl: './chips-stack.scss',
})
export class ChipsStack {
  /** Ids de las tecnologías, en el orden en que se muestran. */
  readonly ids = input.required<TecnologiaId[]>();

  protected readonly textos = inject(IdiomaService).textos;

  protected readonly tecnologias = computed(() =>
    this.ids()
      .map((id) => POR_ID.get(id))
      .filter((t): t is Tecnologia => t !== undefined),
  );
}
