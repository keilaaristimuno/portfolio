import { TecnologiaId } from './tecnologia.model';

/** Imagen de un proyecto. */
export interface Captura {
  /** Ruta absoluta desde `public/`, por ejemplo `/proyectos/lechuceria/feed.webp`. */
  src: string;
  /** Texto alternativo y epígrafe. */
  descripcion: string;
  /** Ancho en píxeles; junto con `alto` reserva el espacio antes de que cargue la imagen. */
  ancho: number;
  alto: number;
}

/** Proyecto del portfolio: alimenta su tarjeta y su página de detalle (`/proyectos/:id`). */
export interface Proyecto {
  /** Identificador usado en la URL: minúsculas, números y guiones. */
  id: string;
  nombre: string;
  subtitulo: string;
  /** Contexto en que se desarrolló, por ejemplo "Proyecto final · UTN". */
  contexto: string;
  nota?: string;
  fecha?: string;
  /** Descripción breve para la tarjeta. */
  resumen: string;
  stack: TecnologiaId[];
  demoUrl: string;
  codigoUrl: string;
  /** Imagen principal de la tarjeta. */
  portada?: Captura;
  capturas: Captura[];
  /** Problema que resuelve el proyecto. */
  problema: string;
  queHice: string[];
  decisiones: string[];
  aprendizaje: string;
  /** Si es `true`, el proyecto se muestra primero y con más espacio. */
  destacado?: boolean;
}
