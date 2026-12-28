import { Component, inject } from '@angular/core';
import { ViewportScroller } from '@angular/common';
import { RouterOutlet } from '@angular/router';
import { Header } from './layout/header/header';
import { Footer } from './layout/footer/footer';
import { IdiomaService } from './core/services/idioma.service';

/** Componente raíz: menú, página actual y pie. */
@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Header, Footer],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  protected readonly textos = inject(IdiomaService).textos;

  constructor() {
    // Deja espacio para el menú fijo al navegar a una sección (#proyectos, #contacto...).
    inject(ViewportScroller).setOffset([0, 72]);
  }
}
