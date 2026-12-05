export interface EtapaRecorrido {
  tipo: 'Formación' | 'Experiencia';
  periodo: string;
  titulo: string;
  lugar: string;
  detalle: string;
}

export interface Perfil {
  nombre: string;
  /** Título corto: aparece en el navegador, en LinkedIn y en Google. */
  rol: string;
  /** Frase grande del inicio. La parte "destacada" va en cursiva y en rosa. */
  titular: { texto: string; destacado: string };
  bajada: string;
  ubicacion: string;
  disponibilidad: string;
  email: string;
  githubUrl: string;
  linkedinUrl: string;
  /** PDF dentro de public/. Versión SIN teléfono, porque la página es pública. */
  cvUrl: string;
  sobreMi: string[];
  recorrido: EtapaRecorrido[];
}
