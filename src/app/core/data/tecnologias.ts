import { GrupoTecnologia, Tecnologia } from '../models/tecnologia.model';

export const TECNOLOGIAS: Tecnologia[] = [
  // Front-end
  { id: 'angular', nombre: 'Angular', grupo: 'Front-end', enProyectos: true },
  { id: 'typescript', nombre: 'TypeScript', grupo: 'Front-end', enProyectos: true },
  { id: 'ionic', nombre: 'Ionic', grupo: 'Front-end', enProyectos: true },
  { id: 'html5', nombre: 'HTML', grupo: 'Front-end', enProyectos: true },
  { id: 'sass', nombre: 'SCSS', grupo: 'Front-end', enProyectos: true },
  { id: 'javascript', nombre: 'JavaScript', grupo: 'Front-end', enProyectos: false },
  // Back-end
  { id: 'nestjs', nombre: 'NestJS', grupo: 'Back-end', enProyectos: true },
  { id: 'nodejs', nombre: 'Node.js', grupo: 'Back-end', enProyectos: true },
  { id: 'java', nombre: 'Java', grupo: 'Back-end', enProyectos: false },
  { id: 'spring', nombre: 'Spring Boot', grupo: 'Back-end', enProyectos: false },
  // Datos
  { id: 'mongodb', nombre: 'MongoDB', grupo: 'Datos', enProyectos: true },
  { id: 'supabase', nombre: 'Supabase', grupo: 'Datos', enProyectos: true },
  { id: 'firebase', nombre: 'Firebase', grupo: 'Datos', enProyectos: true },
  { id: 'mysql', nombre: 'MySQL', grupo: 'Datos', enProyectos: false },
  { id: 'microsoftsqlserver', nombre: 'SQL Server', grupo: 'Datos', enProyectos: false },
  // Herramientas
  { id: 'git', nombre: 'Git', grupo: 'Herramientas', enProyectos: true },
  { id: 'github', nombre: 'GitHub', grupo: 'Herramientas', enProyectos: true },
  { id: 'postman', nombre: 'Postman', grupo: 'Herramientas', enProyectos: true },
  { id: 'vercel', nombre: 'Vercel', grupo: 'Herramientas', enProyectos: true },
  { id: 'vscode', nombre: 'VS Code', grupo: 'Herramientas', enProyectos: true },
];

/** Orden en que se muestran los grupos en la sección Tecnologías. */
export const GRUPOS: GrupoTecnologia[] = ['Front-end', 'Back-end', 'Datos', 'Herramientas'];
