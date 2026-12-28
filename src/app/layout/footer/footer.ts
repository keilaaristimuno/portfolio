import { Component, inject } from '@angular/core';
import { PERFIL } from '../../core/data/perfil';
import { IdiomaService } from '../../core/services/idioma.service';

/** Pie de página con redes, contacto y link al código del portfolio. */
@Component({
  selector: 'app-footer',
  templateUrl: './footer.html',
  styleUrl: './footer.scss',
})
export class Footer {
  protected readonly textos = inject(IdiomaService).textos;
  protected readonly perfil = PERFIL;
  protected readonly anio = new Date().getFullYear();
  protected readonly repoUrl = `${PERFIL.githubUrl}/portfolio`;
}
