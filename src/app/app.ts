import { Component, inject } from '@angular/core';
import { ViewportScroller } from '@angular/common';
import { RouterOutlet } from '@angular/router';
import { Header } from './layout/header/header';
import { Footer } from './layout/footer/footer';

/** Componente raíz: menú, página actual y pie. */
@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Header, Footer],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  constructor() {
    // Deja espacio para el menú fijo al navegar a una sección (#proyectos, #contacto...).
    inject(ViewportScroller).setOffset([0, 72]);
  }
}
