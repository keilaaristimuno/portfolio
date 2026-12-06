import { Component } from '@angular/core';
import { PERFIL } from '../../../core/data/perfil';
import { Aparecer } from '../../../shared/directives/aparecer';

/** Sección "Sobre mí": presentación personal y línea de tiempo de formación y experiencia. */
@Component({
  selector: 'app-recorrido',
  imports: [Aparecer],
  templateUrl: './recorrido.html',
  styleUrl: './recorrido.scss',
})
export class Recorrido {
  protected readonly perfil = PERFIL;
}
