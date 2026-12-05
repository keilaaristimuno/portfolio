import { Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { TemaService } from './core/services/tema.service';
import { PERFIL } from './core/data/perfil';
import { PROYECTOS } from './core/data/proyectos';
import { TECNOLOGIAS } from './core/data/tecnologias';

@Component({
  imports: [RouterOutlet],
  selector: 'app-root',
  styleUrl: './app.scss',
  templateUrl: './app.html',
})
export class App {
  protected readonly tema = inject(TemaService);
  /** Solo para la página de prueba del paso 2. */
  protected readonly colores = ['bg', 'surface', 'blush', 'petal', 'lilac', 'accent', 'fg', 'muted'];
  /** Solo para la página de prueba del paso 3: muestra que los datos se leen bien. */
  protected readonly perfil = PERFIL;
  protected readonly proyectos = PROYECTOS;
  protected readonly tecnologias = TECNOLOGIAS;
}
