import { Proyecto } from '../models/proyecto.model';

/**
 * TODOS los proyectos del portfolio.
 * Para sumar uno nuevo: agregá un objeto acá y poné sus capturas en public/proyectos/<id>/.
 * La tarjeta y su página "Cómo lo hice" (/proyectos/<id>) se generan solas.
 */
export const PROYECTOS: Proyecto[] = [
  {
    id: 'lechuceria',
    nombre: 'Lechucería',
    subtitulo: 'Red social full stack',
    contexto: 'Proyecto final · UTN',
    nota: 'Nota 9',
    fecha: 'Nov 2026',
    resumen:
      'Red social con login, publicaciones, comentarios, panel de administración y estadísticas.',
    stack: ['angular', 'nestjs', 'mongodb', 'typescript', 'vercel'],
    demoUrl: 'https://lechuceria-red-social-angular-opal.vercel.app',
    codigoUrl: 'https://github.com/keilaaristimuno/Lechuceria_redSocial',
    destacado: true,
    portada: { src: 'proyectos/lechuceria/feed.jpg', descripcion: 'Feed de publicaciones de Lechucería' },
    capturas: [
      { src: 'proyectos/lechuceria/feed.jpg', descripcion: 'Feed de publicaciones' },
      { src: 'proyectos/lechuceria/estadisticas.jpg', descripcion: 'Estadísticas del administrador con Chart.js' },
      { src: 'proyectos/lechuceria/sombrero.jpg', descripcion: 'Sombrero Seleccionador en el registro' },
    ],
    problema:
      'El TP pedía una red social completa: registro, login, publicaciones con imágenes, comentarios, me gusta y un panel para administradores, con front y back separados y desplegados en la nube.',
    queHice: [
      'Front en Angular con componentes standalone, signals y formularios reactivos.',
      'API REST en NestJS con MongoDB (Mongoose), DTOs y validaciones.',
      'Login con JWT, interceptor que agrega el token y aviso para extender la sesión.',
      'Roles con guards en front y back, panel de usuarios y estadísticas con Chart.js.',
      'PWA instalable, modo día/noche y diseño adaptable al celular.',
    ],
    decisiones: [
      'Validar en las dos capas: el front avisa rápido y el back es el que protege los datos.',
      'Comprimir las imágenes en el navegador antes de subirlas, porque Vercel corta los archivos de más de 1 MB.',
      'Cuentas de prueba con ingreso rápido, para que quien evalúa entre con un clic.',
    ],
    aprendizaje:
      'A llevar una app de punta a punta: diseñar la API, proteger rutas, manejar la sesión y resolver los límites reales del hosting.',
  },
  {
    id: 'basilico',
    nombre: 'Basílico',
    subtitulo: 'App para restaurante',
    contexto: 'Trabajo Final Integrador · equipo de 4',
    nota: 'Nota 9',
    resumen:
      'El cliente escanea un QR, pide de la carta, el pedido llega a cocina en tiempo real, paga y deja una reseña.',
    stack: ['angular', 'ionic', 'supabase', 'typescript'],
    demoUrl: 'https://basilico-app-restaurante.vercel.app/inicio',
    codigoUrl: 'https://github.com/keilaaristimuno', // TODO: link al repo de Basílico
    portada: { src: 'proyectos/basilico/inicio-cliente.png', descripcion: 'Pantalla de bienvenida del cliente en Basílico' },
    capturas: [
      { src: 'proyectos/basilico/total-pagar.png', descripcion: 'Cuenta con propina y total a pagar' },
      { src: 'proyectos/basilico/inicio-duenio.jpg', descripcion: 'Panel del dueño' },
      { src: 'proyectos/basilico/alta-mesa.png', descripcion: 'Alta de mesa con foto' },
    ],
    problema:
      'Un restaurante necesitaba ordenar el circuito completo desde el celular: ingreso con QR, pedido, cocina, pago y reseña.',
    queHice: [
      'App Ionic/Angular con roles de usuario: cliente, mozo, cocina y dueño.',
      'Carta con alta de platos y bebidas, y chat en tiempo real con Supabase.',
    ],
    decisiones: [
      'Supabase para tener base de datos, autenticación y tiempo real sin armar un backend propio.',
    ],
    aprendizaje: 'A trabajar en equipo con Git y a coordinar tareas entre cuatro personas.',
  },
  {
    id: 'pantalla-magica',
    nombre: 'Pantalla Mágica',
    subtitulo: 'Gestión de cine',
    contexto: 'Proyecto UTN',
    resumen:
      'Administración de películas y funciones, carga de imágenes y estadísticas para el dueño del cine.',
    stack: ['angular', 'supabase', 'firebase'],
    demoUrl: 'https://pantallamagica-25cb8.web.app/',
    codigoUrl: 'https://github.com/keilaaristimuno', // TODO: link al repo del cine
    capturas: [], // TODO: capturas del cine
    problema: 'Un cine necesitaba cargar su cartelera y sus funciones, y ver cómo le va.',
    queHice: [
      'ABM de películas y funciones con Angular.',
      'Carga de imágenes y estadísticas con Supabase, publicado en Firebase Hosting.',
    ],
    decisiones: ['Separar la vista del público de la del administrador.'],
    aprendizaje: 'A manejar archivos e imágenes en la nube.',
  },
];
