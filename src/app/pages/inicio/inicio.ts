import { Component } from '@angular/core';
import { Aparecer } from '../../shared/directives/aparecer';
import { Presentacion } from './presentacion/presentacion';
import { Proyectos } from './proyectos/proyectos';

/** Página principal: reúne todas las secciones del portfolio. */
@Component({
  selector: 'app-inicio',
  imports: [Aparecer, Presentacion, Proyectos],
  templateUrl: './inicio.html',
  styleUrl: './inicio.scss',
})
export class Inicio {
  protected readonly secciones = [
    { id: 'tecnologias', titulo: 'Tecnologías' },
    { id: 'recorrido', titulo: 'Recorrido' },
    { id: 'contacto', titulo: 'Contacto' },
  ];
}
