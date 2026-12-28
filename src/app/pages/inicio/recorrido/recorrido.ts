import { Component, inject } from '@angular/core';
import { IdiomaService } from '../../../core/services/idioma.service';
import { Aparecer } from '../../../shared/directives/aparecer';

/** Sección "Sobre mí": presentación personal y línea de tiempo de formación y experiencia. */
@Component({
  selector: 'app-recorrido',
  imports: [Aparecer],
  templateUrl: './recorrido.html',
  styleUrl: './recorrido.scss',
})
export class Recorrido {
  private readonly idioma = inject(IdiomaService);
  protected readonly textos = this.idioma.textos;
  protected readonly perfil = this.idioma.perfil;
}
