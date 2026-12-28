import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { IdiomaService } from '../../../core/services/idioma.service';

/**
 * Primera sección del inicio: titular, presentación, disponibilidad,
 * accesos al CV y a los proyectos, redes y foto de perfil.
 */
@Component({
  selector: 'app-presentacion',
  imports: [RouterLink],
  templateUrl: './presentacion.html',
  styleUrl: './presentacion.scss',
})
export class Presentacion {
  protected readonly idioma = inject(IdiomaService);
  protected readonly textos = this.idioma.textos;
  protected readonly perfil = this.idioma.perfil;

  /** Nombre con el que se descarga el CV, independiente del nombre del archivo en el servidor. */
  protected readonly nombreDescargaCv = 'CV_Keila_Aristimuno.pdf';
}
