/**
 * Ids de las tecnologías. Coinciden con el nombre del ícono SVG en public/iconos/ (Devicon).
 * Al ser un tipo "unión", TypeScript marca error si en un proyecto escribís 'angualr' por error.
 */
export type TecnologiaId =
  | 'angular'
  | 'typescript'
  | 'javascript'
  | 'html5'
  | 'sass'
  | 'ionic'
  | 'nestjs'
  | 'nodejs'
  | 'java'
  | 'spring'
  | 'mongodb'
  | 'supabase'
  | 'firebase'
  | 'mysql'
  | 'microsoftsqlserver'
  | 'git'
  | 'github'
  | 'postman'
  | 'vercel'
  | 'vscode';

export type GrupoTecnologia = 'Front-end' | 'Back-end' | 'Datos' | 'Herramientas';

export interface Tecnologia {
  id: TecnologiaId;
  nombre: string;
  grupo: GrupoTecnologia;
  /** true = la usé en un proyecto publicado (se resalta en rosa). */
  enProyectos: boolean;
}
