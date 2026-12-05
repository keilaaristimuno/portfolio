/**
 * Identificadores de tecnologías. Coinciden con el nombre del ícono en `public/iconos/`.
 * Al ser un tipo unión, un id mal escrito en un proyecto es un error de compilación.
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
  /** `true` si se usó en un proyecto publicado; se muestra resaltada. */
  enProyectos: boolean;
}
