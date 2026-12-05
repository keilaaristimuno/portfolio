import { TecnologiaId } from './tecnologia.model';

export interface Captura {
  /** Ruta dentro de public/, por ejemplo 'proyectos/lechuceria/feed.jpg'. */
  src: string;
  /** Texto alternativo y epígrafe: qué se ve en la captura. */
  descripcion: string;
}

export interface Proyecto {
  /** Se usa en la URL: /proyectos/lechuceria. Solo minúsculas y guiones. */
  id: string;
  nombre: string;
  subtitulo: string;
  /** Dónde se hizo: "Proyecto final · UTN", "Trabajo Final Integrador · equipo de 4". */
  contexto: string;
  nota?: string;
  fecha?: string;
  /** Una o dos oraciones para la tarjeta. */
  resumen: string;
  stack: TecnologiaId[];
  demoUrl: string;
  codigoUrl: string;
  /** Captura principal de la tarjeta. Si no hay, la tarjeta muestra un fondo rayado. */
  portada?: Captura;
  capturas: Captura[];
  // ---- Página "Cómo lo hice" ----
  problema: string;
  queHice: string[];
  decisiones: string[];
  aprendizaje: string;
  /** true = aparece primero y más grande. */
  destacado?: boolean;
}
