import { Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { IdiomaService } from '../../core/services/idioma.service';
import { SeccionActivaService } from '../../core/services/seccion-activa.service';
import { TemaService } from '../../core/services/tema.service';
import { PERFIL } from '../../core/data/perfil';

/** Sección de la página de inicio a la que lleva un link del menú. */
type Seccion = 'proyectos' | 'tecnologias' | 'recorrido' | 'contacto';

/**
 * Barra de navegación fija.
 * En pantallas chicas muestra un botón hamburguesa que despliega el menú;
 * desde 960px los links se muestran en línea.
 * Incluye los botones de modo día/noche y de cambio de idioma.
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
  protected readonly idioma = inject(IdiomaService);
  protected readonly textos = this.idioma.textos;
  protected readonly perfil = PERFIL;

  /** Links del menú, con el texto en el idioma actual. */
  protected readonly enlaces = computed(() => {
    const menu = this.textos().menu;
    const secciones: Seccion[] = ['proyectos', 'tecnologias', 'recorrido', 'contacto'];
    return secciones.map((seccion) => ({ seccion, texto: menu[seccion] }));
  });

  /** Sección visible en el inicio; su link se resalta en el menú. */
  protected readonly seccionActiva = inject(SeccionActivaService).actual;

  /**
   * Sección a la que vuelve el botón de idioma, para no perder la posición al cambiar.
   * Al estar arriba de todo no hace falta fragmento.
   */
  protected readonly seccionParaIdioma = computed(() => {
    const seccion = this.seccionActiva();
    return seccion && seccion !== 'inicio' ? seccion : undefined;
  });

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
