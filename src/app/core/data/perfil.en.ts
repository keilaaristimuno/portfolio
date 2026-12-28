import { Perfil } from '../models/perfil.model';
import { PERFIL } from './perfil';

/**
 * Perfil en inglés. Reutiliza los datos en español (links, mail, foto, CV)
 * y reemplaza solo los textos.
 */
export const PERFIL_EN: Perfil = {
  ...PERFIL,
  rol: 'Full Stack Developer',
  titular: {
    texto: 'I build complete web applications,',
    destacado: 'from the Angular front end to the NestJS API.',
  },
  bajada:
    'I hold a University Technical Degree in Programming (UTN). I spent two years at Banco Nación implementing and installing network links and equipment, and I help run a family business, where I learned what a small business needs from its software day to day. I want to join a development team, bring that practical perspective and keep growing as a developer.',
  foto: {
    ...PERFIL.foto,
    alt: 'Keila Aristimuño smiling, wearing her Nerdearla badge',
    epigrafe: 'At Nerdearla 2026',
  },
  insignia: {
    titulo: 'Graduated Nov 2026',
    detalle: 'University Technical Degree in Programming · UTN',
  },
  ubicacion: 'Berazategui, Buenos Aires · remote or hybrid',
  disponibilidad: 'Open to trainee / junior roles',
  sobreMi: [
    "When I set out to do something, I give it my all. I want to do things as well as I can, not to compete with anyone but for myself. I hold myself to high standards: when something doesn't turn out as expected, I fix it right away and keep the lesson.",
    'At Banco Nación I spent two years implementing and installing network links and equipment, on critical systems whose availability we had to guarantee. There I learned to work as part of a team, to communicate clearly and, above all, to listen. My teammates and managers highlighted my commitment and the quality of my work.',
    'Before my degree I studied Biotechnology, which left me with the habit of testing, measuring and documenting. In the family business I see every day what is useful to a customer and what can be improved.',
    "Today I'm looking for my first opportunity as a developer, at a company or small business that gives me room to gain experience. I'm eager to prove all of this in a real team, contributing from day one.",
  ],
  recorrido: [
    {
      tipo: 'Formación',
      periodo: '2023 – 2026',
      titulo: 'University Technical Degree in Programming',
      lugar: 'UTN',
      detalle: 'Graduated in November 2026.',
    },
    {
      tipo: 'Experiencia',
      periodo: '2024 – 2026',
      titulo: 'Level 2 Technician, Implementation and Installations',
      lugar: 'Banco de la Nación Argentina',
      detalle:
        'Implementation of network links and equipment, SD-WAN migration of over 700 branches and testing on the ATM network.',
    },
    {
      tipo: 'Experiencia',
      periodo: '2018 – present',
      titulo: 'Web development and sales management',
      lugar: 'Placas Atérmicas KT',
      detalle: 'Company website, customer service and sales.',
    },
    {
      tipo: 'Formación',
      periodo: 'Courses',
      titulo: 'Full Stack and Front-End (UTN.BA) - JavaScript (Coderhouse)',
      lugar: 'UTN.BA, Coderhouse',
      detalle: 'Complementary web development courses.',
    },
    {
      tipo: 'Formación',
      periodo: 'Ongoing',
      titulo: 'English',
      lugar: 'IACI',
      detalle: 'Pre-intermediate level, currently studying.',
    },
  ],
};
