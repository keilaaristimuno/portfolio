import { Perfil } from '../models/perfil.model';

/** Datos personales y de presentación. */
export const PERFIL: Perfil = {
  nombre: 'Keila Aristimuño',
  rol: 'Desarrolladora Full Stack',
  titular: {
    texto: 'Desarrollo aplicaciones web completas,',
    destacado: 'del front en Angular a la API en NestJS.',
  },
  bajada:
    'Técnica Universitaria en Programación (UTN). Trabajé dos años en la infraestructura de Banco Nación, y desde hace años ayudo a gestionar un negocio familiar. Por eso entiendo lo que una pyme necesita de un sistema.',
  foto: {
    src: '/perfil/keila.webp',
    srcChica: '/perfil/keila-480.webp',
    ancho: 800,
    alto: 1000,
    alt: 'Keila Aristimuño sonriendo, con la credencial de Nerdearla',
    epigrafe: 'En Nerdearla 2026',
  },
  insignia: {
    titulo: 'Recibida en nov. 2026',
    detalle: 'Técnica Universitaria en Programación · UTN',
  },
  ubicacion: 'Berazategui, Buenos Aires · remoto o híbrido',
  disponibilidad: 'Disponible para puestos trainee / junior',
  email: 'keilasol930@gmail.com',
  githubUrl: 'https://github.com/keilaaristimuno',
  linkedinUrl: 'https://www.linkedin.com/in/keila-aristimu%C3%B1o',
  cvUrl: '/cv/CV_Keila_Aristimuno.pdf',
  sobreMi: [
    'Antes de la tecnicatura estudié Biotecnología, y de ahí me quedó la costumbre de probar, medir y documentar. En Banco Nación aprendí a trabajar sobre sistemas críticos sin cortar el servicio. En el negocio familiar veo todos los días qué le sirve a un cliente y qué no.',
    'Busco mi primer puesto como desarrolladora en un equipo donde pueda aportar desde el primer día y seguir aprendiendo.',
  ],
  recorrido: [
    {
      tipo: 'Formación',
      periodo: '2023 – 2026',
      titulo: 'Técnica Universitaria en Programación',
      lugar: 'UTN',
      detalle: 'Título obtenido en noviembre de 2026.',
    },
    {
      tipo: 'Experiencia',
      periodo: '2024 – 2026',
      titulo: 'Técnica N2, Redes e Infraestructura',
      lugar: 'Banco de la Nación Argentina',
      detalle:
        'Migración SD-WAN de más de 300 sucursales, pruebas en la red de cajeros y resolución de incidentes.',
    },
    {
      tipo: 'Experiencia',
      periodo: '2018 – hoy',
      titulo: 'Desarrollo web y gestión comercial',
      lugar: 'Placas Atérmicas KT',
      detalle: 'Sitio web comercial, atención a clientes y ventas.',
    },
    {
      tipo: 'Formación',
      periodo: 'Cursos',
      titulo: 'Full Stack y Front-End (UTN.BA) · JavaScript (Coderhouse)',
      lugar: 'UTN.BA · Coderhouse · IACI',
      detalle: 'Inglés pre-intermedio (IACI).',
    },
  ],
};
