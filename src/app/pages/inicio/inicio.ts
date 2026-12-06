import { Component } from '@angular/core';
import { Aparecer } from '../../shared/directives/aparecer';
import { Presentacion } from './presentacion/presentacion';

/** Página principal: reúne todas las secciones del portfolio. */
@Component({
  selector: 'app-inicio',
  imports: [Aparecer, Presentacion],
  templateUrl: './inicio.html',
  styleUrl: './inicio.scss',
})
export class Inicio {
  protected readonly secciones = [
    { id: 'proyectos', titulo: 'Proyectos' },
    { id: 'tecnologias', titulo: 'Tecnologías' },
    { id: 'recorrido', titulo: 'Recorrido' },
    { id: 'contacto', titulo: 'Contacto' },
  ];
}
