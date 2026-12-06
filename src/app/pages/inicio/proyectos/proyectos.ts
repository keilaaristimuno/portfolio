import { Component } from '@angular/core';
import { PROYECTOS } from '../../../core/data/proyectos';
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
  protected readonly proyectos = [...PROYECTOS].sort(
    (a, b) => Number(!!b.destacado) - Number(!!a.destacado),
  );
}
