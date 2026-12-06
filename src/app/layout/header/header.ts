import { Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SeccionActivaService } from '../../core/services/seccion-activa.service';
import { TemaService } from '../../core/services/tema.service';
import { PERFIL } from '../../core/data/perfil';

/** Link del menú que lleva a una sección de la página de inicio. */
interface Enlace {
  texto: string;
  /** `id` de la sección de destino. */
  seccion: string;
}

/**
 * Barra de navegación fija.
 * En pantallas chicas muestra un botón hamburguesa que despliega el menú;
 * desde 960px los links se muestran en línea.
 */
@Component({
  selector: 'app-header',
  imports: [RouterLink],
  templateUrl: './header.html',
  styleUrl: './header.scss',
  host: {
    '(document:keydown.escape)': 'cerrarMenu()',
  },
})
export class Header {
  protected readonly tema = inject(TemaService);
  protected readonly perfil = PERFIL;

  protected readonly enlaces: Enlace[] = [
    { texto: 'Proyectos', seccion: 'proyectos' },
    { texto: 'Tecnologías', seccion: 'tecnologias' },
    { texto: 'Recorrido', seccion: 'recorrido' },
    { texto: 'Contacto', seccion: 'contacto' },
  ];

  /** Sección visible en el inicio; su link se resalta en el menú. */
  protected readonly seccionActiva = inject(SeccionActivaService).actual;

  /** Estado del menú desplegable en pantallas chicas. */
  protected readonly menuAbierto = signal(false);

  /** Abre o cierra el menú desplegable. */
  alternarMenu(): void {
    this.menuAbierto.update((abierto) => !abierto);
  }

  /** Cierra el menú. Se llama al elegir un link o al presionar Escape. */
  cerrarMenu(): void {
    this.menuAbierto.set(false);
  }
}
