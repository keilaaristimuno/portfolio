/** Etapa de formación o experiencia que se muestra en la línea de tiempo. */
export interface EtapaRecorrido {
  tipo: 'Formación' | 'Experiencia';
  /** Período en texto libre, por ejemplo "2023 – 2026". */
  periodo: string;
  titulo: string;
  lugar: string;
  detalle: string;
}

/** Foto de perfil. Las rutas son relativas a `public/`. */
export interface FotoPerfil {
  /** Versión grande, usada en pantallas anchas. */
  src: string;
  /** Versión reducida, usada en celulares. */
  srcChica: string;
  /** Dimensiones reales de `src`; evitan saltos de diseño mientras carga. */
  ancho: number;
  alto: number;
  alt: string;
  epigrafe?: string;
}

/** Datos personales y de presentación del portfolio. */
export interface Perfil {
  nombre: string;
  /** Rol corto; se usa en el título de la página y en la vista previa de links. */
  rol: string;
  /** Titular principal. `destacado` se muestra resaltado a continuación de `texto`. */
  titular: { texto: string; destacado: string };
  bajada: string;
  foto: FotoPerfil;
  /** Logro destacado que acompaña la foto. */
  insignia: { titulo: string; detalle: string };
  ubicacion: string;
  disponibilidad: string;
  email: string;
  githubUrl: string;
  linkedinUrl: string;
  /** Ruta del CV en PDF dentro de `public/`. */
  cvUrl: string;
  sobreMi: string[];
  recorrido: EtapaRecorrido[];
}
