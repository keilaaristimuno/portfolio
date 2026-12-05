import { Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { TemaService } from './core/services/tema.service';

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
}
