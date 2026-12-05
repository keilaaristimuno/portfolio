import { Component } from '@angular/core';
import { Aparecer } from '../../shared/directives/aparecer';

/** Página principal: reúne todas las secciones del portfolio. */
@Component({
  selector: 'app-inicio',
  imports: [Aparecer],
  templateUrl: './inicio.html',
  styleUrl: './inicio.scss',
})
export class Inicio {
  protected readonly secciones = [
    { id: 'inicio', titulo: 'Inicio' },
    { id: 'proyectos', titulo: 'Proyectos' },
    { id: 'tecnologias', titulo: 'Tecnologías' },
    { id: 'recorrido', titulo: 'Recorrido' },
    { id: 'contacto', titulo: 'Contacto' },
  ];
}
