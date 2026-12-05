import { Component } from '@angular/core';
import { PERFIL } from '../../core/data/perfil';

/** Pie de página con redes, contacto y link al código del portfolio. */
@Component({
  selector: 'app-footer',
  templateUrl: './footer.html',
  styleUrl: './footer.scss',
})
export class Footer {
  protected readonly perfil = PERFIL;
  protected readonly anio = new Date().getFullYear();
  protected readonly repoUrl = `${PERFIL.githubUrl}/portfolio`;
}
