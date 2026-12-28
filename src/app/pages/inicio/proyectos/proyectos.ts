import { Component, computed, inject } from '@angular/core';
import { IdiomaService } from '../../../core/services/idioma.service';
import { Aparecer } from '../../../shared/directives/aparecer';
import { TarjetaProyecto } from './tarjeta-proyecto/tarjeta-proyecto';

/** Sección de proyectos del inicio: el destacado primero y después el resto. */
@Component({
  selector: 'app-proyectos',
  imports: [Aparecer, TarjetaProyecto],
  templateUrl: './proyectos.html',
  styleUrl: './proyectos.scss',
})
export class Proyectos {
  private readonly idioma = inject(IdiomaService);
  protected readonly textos = this.idioma.textos;

  protected readonly proyectos = computed(() =>
    [...this.idioma.proyectos()].sort((a, b) => Number(!!b.destacado) - Number(!!a.destacado)),
  );
}
