import { Proyecto } from '../models/proyecto.model';
import { PROYECTOS } from './proyectos';

/** Textos de un proyecto que cambian según el idioma. */
type TextosProyecto = Pick<
  Proyecto,
  | 'subtitulo'
  | 'contexto'
  | 'nota'
  | 'fecha'
  | 'resumen'
  | 'problema'
  | 'queHice'
  | 'decisiones'
  | 'aprendizaje'
> & {
  /** Descripción de cada imagen (portada y capturas), indexada por su ruta. */
  imagenes: Record<string, string>;
};

/** Traducciones al inglés, por id de proyecto. */
export const TEXTOS_PROYECTOS_EN: Record<string, TextosProyecto> = {
  lechuceria: {
    subtitulo: 'Full stack social network',
    contexto: 'Final project · UTN',
    nota: 'Grade 9/10',
    fecha: 'Nov 2026',
    resumen: 'Social network with login, posts, comments, an admin panel and statistics.',
    imagenes: {
      '/proyectos/lechuceria/perfil.webp': 'Profile in light and dark mode',
      '/proyectos/lechuceria/feed.webp': 'Post feed',
      '/proyectos/lechuceria/panel-usuarios.webp': 'Admin panel: create, delete and enable users',
      '/proyectos/lechuceria/estadisticas.webp': 'Admin statistics with Chart.js',
      '/proyectos/lechuceria/sombrero.webp': 'Sorting Hat at sign-up',
      '/proyectos/lechuceria/celular.webp': 'Mobile version',
    },
    problema:
      'The assignment called for a complete social network: sign-up, login, posts with images, comments, likes and an admin panel, with a separate front end and back end deployed to the cloud.',
    queHice: [
      'Angular front end with standalone components, signals and reactive forms.',
      'REST API in NestJS with MongoDB (Mongoose), DTOs and validation.',
      'JWT login, an interceptor that attaches the token and a prompt to extend the session.',
      'Role-based guards on the front end and back end, a user panel and statistics with Chart.js.',
      'Installable PWA, light/dark mode and a mobile-friendly design.',
    ],
    decisiones: [
      'Validate in both layers: the front end gives quick feedback and the back end is what protects the data.',
      'Compress images in the browser before uploading them, because Vercel rejects files over 1 MB.',
      'Test accounts with one-click login, so reviewers can get in instantly.',
    ],
    aprendizaje:
      'How to take an app from start to finish: designing the API, protecting routes, handling sessions and working around real hosting limits.',
  },
  basilico: {
    subtitulo: 'Restaurant app',
    contexto: 'Capstone project · team of 4',
    nota: 'Grade 9/10',
    resumen:
      'Customers scan a QR code, order from the menu, the order reaches the kitchen in real time, and they pay and leave a review.',
    imagenes: {
      '/proyectos/basilico/portada.webp': 'Basílico animated intro with falling leaves',
      '/proyectos/basilico/presentacion.webp': 'Animated intro when the app opens',
      '/proyectos/basilico/ingreso.webp': 'Home screen with direct access to test accounts',
      '/proyectos/basilico/inicio-cliente.webp': 'Customer welcome screen',
      '/proyectos/basilico/total-pagar.webp': 'Bill with tip and total to pay',
      '/proyectos/basilico/inicio-duenio.webp': 'Owner dashboard',
      '/proyectos/basilico/alta-mesa.webp': 'Adding a table with a photo',
    },
    problema:
      'A restaurant needed to run its whole flow from a phone: QR check-in, ordering, kitchen, payment and review.',
    queHice: [
      'Ionic/Angular app with user roles: customer, waiter, kitchen and owner.',
      'Menu with dish and drink management, and real-time chat with Supabase.',
    ],
    decisiones: [
      'Supabase to get a database, authentication and real-time updates without building a custom back end.',
    ],
    aprendizaje: 'Working as a team with Git and coordinating tasks among four people.',
  },
  'pantalla-magica': {
    subtitulo: 'Cinema management',
    contexto: 'UTN project',
    resumen: 'Movie and showtime management, image uploads and statistics for the cinema owner.',
    imagenes: {
      '/proyectos/pantalla-magica/candy.webp':
        'Concession stand catalog with search and category filters',
      '/proyectos/pantalla-magica/inicio.webp': 'Home page with the featured movie now showing',
    },
    problema:
      'A cinema needed to manage its movie listings and showtimes, and see how it was doing.',
    queHice: [
      'Movie and showtime management (CRUD) with Angular.',
      'Concession stand catalog with search, category filters and a button to add products.',
      'Image uploads and statistics with Supabase, deployed on Firebase Hosting.',
    ],
    decisiones: ['Separate the public view from the admin view.'],
    aprendizaje: 'How to handle files and images in the cloud.',
  },
};

/**
 * Proyectos en inglés. Reutilizan los datos en español (stack, links, imágenes, orden)
 * y reemplazan solo los textos. Si un proyecto no tiene traducción, se muestra en español.
 */
export const PROYECTOS_EN: Proyecto[] = PROYECTOS.map((p) => {
  const textos = TEXTOS_PROYECTOS_EN[p.id];
  if (!textos) {
    return p;
  }
  const { imagenes, ...resto } = textos;
  const traducir = <T extends { src: string; descripcion: string }>(img: T): T => ({
    ...img,
    descripcion: imagenes[img.src] ?? img.descripcion,
  });
  return {
    ...p,
    ...resto,
    portada: p.portada && traducir(p.portada),
    capturas: p.capturas.map(traducir),
  };
});
