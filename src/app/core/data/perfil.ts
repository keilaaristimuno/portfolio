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
    'Técnica Universitaria en Programación (UTN). Trabajé dos años en Banco Nación en implementaciones e instalaciones de enlaces y equipos de red, y colaboro en la gestión de un negocio familiar, donde aprendí qué necesita una pyme de un sistema en su día a día. Busco sumarme a un equipo de desarrollo para aportar esa mirada práctica y seguir creciendo como desarrolladora.',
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
    'Cuando me propongo algo, voy a fondo. Quiero hacer las cosas lo mejor posible, no para competir con nadie sino por mí. Soy exigente conmigo: cuando algo no sale como esperaba, lo resuelvo enseguida y me quedo con el aprendizaje.',
    'En Banco Nación trabajé dos años en implementaciones e instalaciones de enlaces y equipos de red, sobre sistemas críticos cuya operatividad debíamos garantizar. Ahí aprendí a trabajar en equipo, a comunicarme con claridad y, sobre todo, a escuchar. Mis compañeros y mis jefes destacaban mi compromiso y la calidad de mi trabajo.',
    'Antes de la tecnicatura estudié Biotecnología, y de ahí me quedó la costumbre de probar, medir y documentar. En el negocio familiar veo todos los días qué le sirve a un cliente y qué se puede mejorar.',
    'Hoy busco mi primera oportunidad como desarrolladora, en una empresa o pyme que me dé el lugar para ganar experiencia. Tengo muchas ganas de demostrar todo esto en un equipo real, aportando desde el primer día.',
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
      titulo: 'Técnica N2, Implementaciones e Instalaciones',
      lugar: 'Banco de la Nación Argentina',
      detalle:
        'Implementación de enlaces y equipos de red, migración SD-WAN de más de 300 sucursales y pruebas en la red de cajeros.',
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
      titulo: 'Full Stack y Front-End (UTN.BA) - JavaScript (Coderhouse)',
      lugar: 'UTN.BA, Coderhouse',
      detalle: 'Cursos complementarios de desarrollo web.',
    },
    {
      tipo: 'Formación',
      periodo: 'En curso',
      titulo: 'Inglés',
      lugar: 'IACI',
      detalle: 'Nivel pre-intermedio, cursando actualmente.',
    },
  ],
};
