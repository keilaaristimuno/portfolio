import { Proyecto } from '../models/proyecto.model';

/**
 * Proyectos del portfolio, en el orden en que se muestran.
 * Cada proyecto genera su tarjeta y su página de detalle; las imágenes van en `public/proyectos/<id>/`.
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
    portada: { src: '/proyectos/lechuceria/perfil.webp', descripcion: 'Perfil de Lechucería en modo día y modo noche', ancho: 1280, alto: 720 },
    capturas: [
      { src: '/proyectos/lechuceria/perfil.webp', descripcion: 'Perfil en modo día y modo noche', ancho: 1280, alto: 720 },
      { src: '/proyectos/lechuceria/feed.webp', descripcion: 'Feed de publicaciones', ancho: 794, alto: 636 },
      { src: '/proyectos/lechuceria/panel-usuarios.webp', descripcion: 'Panel de administración: alta, baja y habilitación de usuarios', ancho: 1227, alto: 639 },
      { src: '/proyectos/lechuceria/estadisticas.webp', descripcion: 'Estadísticas del administrador con Chart.js', ancho: 1280, alto: 720 },
      { src: '/proyectos/lechuceria/sombrero.webp', descripcion: 'Sombrero Seleccionador en el registro', ancho: 1280, alto: 720 },
      { src: '/proyectos/lechuceria/celular.webp', descripcion: 'Versión para celular', ancho: 229, alto: 468 },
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
    codigoUrl: 'https://github.com/keilaaristimuno/basilico-app-restaurante',
    portada: { src: '/proyectos/basilico/portada.webp', descripcion: 'Presentación animada de Basílico con hojas cayendo', ancho: 1120, alto: 700 },
    capturas: [
      { src: '/proyectos/basilico/presentacion.webp', descripcion: 'Presentación animada al abrir la app', ancho: 1280, alto: 506 },
      { src: '/proyectos/basilico/ingreso.webp', descripcion: 'Inicio con acceso directo a cuentas de prueba', ancho: 588, alto: 755 },
      { src: '/proyectos/basilico/inicio-cliente.webp', descripcion: 'Bienvenida del cliente', ancho: 298, alto: 533 },
      { src: '/proyectos/basilico/total-pagar.webp', descripcion: 'Cuenta con propina y total a pagar', ancho: 401, alto: 649 },
      { src: '/proyectos/basilico/inicio-duenio.webp', descripcion: 'Panel del dueño', ancho: 540, alto: 1200 },
      { src: '/proyectos/basilico/alta-mesa.webp', descripcion: 'Alta de mesa con foto', ancho: 278, alto: 470 },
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
    subtitulo: 'Gestión integral de un cine',
    contexto: 'Proyecto UTN',
    resumen:
      'Venta de entradas con butacas en tiempo real, candy, fidelización y un panel gerencial con reportes, gráficos y exportación a PDF y Excel.',
    stack: ['angular', 'supabase', 'firebase'],
    demoUrl: 'https://pantallamagica-25cb8.web.app/',
    codigoUrl: 'https://github.com/keilaaristimuno/Cine-prograIV',
    portada: { src: '/proyectos/pantalla-magica/portada.webp', descripcion: 'Dashboard con indicadores y facturación diaria', ancho: 1120, alto: 700 },
    capturas: [
      { src: '/proyectos/pantalla-magica/dashboard.webp', descripcion: 'Dashboard con indicadores y facturación diaria', ancho: 1280, alto: 800 },
      { src: '/proyectos/pantalla-magica/login.webp', descripcion: 'Inicio de sesión con acceso de demostración', ancho: 1280, alto: 800 },
      { src: '/proyectos/pantalla-magica/actividad.webp', descripcion: 'Registro de actividad con el detalle de cada cambio', ancho: 1280, alto: 800 },
      { src: '/proyectos/pantalla-magica/informe-pdf.webp', descripcion: 'Informe del período exportado a PDF', ancho: 910, alto: 1287 },
      { src: '/proyectos/pantalla-magica/celular.webp', descripcion: 'Panel de administración en celular', ancho: 1156, alto: 800 },
      { src: '/proyectos/pantalla-magica/inicio.webp', descripcion: 'Inicio con la película destacada en cartelera', ancho: 1506, alto: 632 },
      { src: '/proyectos/pantalla-magica/candy.webp', descripcion: 'Catálogo del candy con búsqueda y filtros por categoría', ancho: 1038, alto: 627 },
    ],
    problema:
      'Un cine necesitaba vender entradas y productos del candy en línea, validar el acceso con QR y que el dueño pudiera ver cómo le va el negocio.',
    queHice: [
      'Venta de entradas con selección de butacas en tiempo real, entrada digital con QR y validación en la puerta.',
      'Dashboard con indicadores comparados contra el período anterior y gráficos de facturación, películas y candy con Chart.js.',
      'Reportes calculados en PostgreSQL con funciones RPC y exportación a PDF y Excel.',
      'Registro de actividad automático con triggers: quién cambió qué y cuándo, con el valor anterior y el nuevo.',
      'Cuenta de demostración de solo lectura para que cualquiera pueda recorrer el panel, bloqueada en la base de datos y no solo en la pantalla.',
      'Panel responsive (menú lateral y tablas como tarjetas en celular) y deploy automático en Firebase con GitHub Actions.',
    ],
    decisiones: [
      'Calcular los reportes en la base de datos: el navegador recibe totales y nunca descarga miles de compras para sumarlas.',
      'La seguridad vive en Supabase (RLS y triggers): aunque alguien saltee la pantalla, la base rechaza lo que no le corresponde.',
      'Cargar las librerías de PDF y Excel recién al exportar, para que el panel abra rápido.',
    ],
    aprendizaje: 'A diseñar la seguridad desde la base de datos y a convertir datos de ventas en información útil para decidir.',
  },
];

/** Devuelve el proyecto con el id indicado, o `undefined` si no existe. */
export function buscarProyecto(id: string | null | undefined): Proyecto | undefined {
  return PROYECTOS.find((p) => p.id === id);
}
