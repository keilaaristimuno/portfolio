# Portfolio · Keila Aristimuño

Portfolio personal de **Keila Aristimuño**, Desarrolladora Full Stack y Técnica Universitaria en Programación (UTN).

**🔗 Sitio publicado: [keilaaristimuno.vercel.app](https://keilaaristimuno.vercel.app)**

![Vista previa del portfolio](public/og/portfolio-v2.jpg)

## Contenido

- **Presentación** con CV para ver o descargar.
- **Proyectos** con demo, código y una página de detalle por proyecto (`/proyectos/:id`) con galería de capturas.
- **Tecnologías** agrupadas por área, resaltando las usadas en proyectos publicados.
- **Sobre mí y recorrido** en una línea de tiempo.
- **Contacto** con formulario validado y botón para copiar el mail.

### Proyectos incluidos

| Proyecto | Descripción | Stack | Links |
|---|---|---|---|
| Lechucería | Red social full stack (proyecto final UTN) | Angular, NestJS, MongoDB | [Demo](https://lechuceria-red-social-angular-opal.vercel.app) · [Código](https://github.com/keilaaristimuno/Lechuceria_redSocial) |
| Basílico | App para restaurante con pedidos en tiempo real | Angular, Ionic, Supabase | [Demo](https://basilico-app-restaurante.vercel.app/inicio) · [Código](https://github.com/keilaaristimuno/basilico-app-restaurante) |
| Pantalla Mágica | Gestión de cine: películas, funciones y candy | Angular, Supabase, Firebase | [Demo](https://pantallamagica-25cb8.web.app/) · [Código](https://github.com/keilaaristimuno/Cine-prograIV) |

## Tecnologías

- **Angular 22** con componentes standalone, signals, control flow (`@if`, `@for`) y formularios reactivos.
- **Prerender (SSG)**: cada página se genera como HTML estático al compilar, para una carga rápida y buen SEO.
- **SCSS** mobile first con tokens de diseño y modo día/noche.
- **Vitest** para tests unitarios.
- **EmailJS** para el envío del formulario de contacto.
- **Vercel** para el despliegue continuo desde `main`.

## Características técnicas

- **Responsive**: celular, tablet y escritorio, con breakpoints centralizados.
- **Accesibilidad**: navegación con teclado, atributos `aria-*`, contraste adecuado y respeto de `prefers-reduced-motion`.
- **Modo día/noche** que recuerda la preferencia, sin parpadeo al cargar.
- **Menú que sigue la sección visible** (*scroll spy*) con `IntersectionObserver`.
- **Visor de imágenes** con `<dialog>`: se cierra con la X, con Escape o tocando afuera, y se navega con las flechas.
- **Formulario de contacto** con validaciones, estados de envío y campo trampa contra spam.
- **SEO y Open Graph**: título, descripción e imagen por página para buscadores y redes sociales; `sitemap.xml` y `robots.txt`.
- **Datos separados de la vista**: los proyectos, el perfil y las tecnologías están en archivos tipados; sumar un proyecto es sumar un objeto.

## Estructura

```
src/app/
├── core/
│   ├── data/        Perfil, proyectos, tecnologías y configuración del sitio
│   ├── models/      Interfaces de los datos
│   ├── services/    Tema, SEO, sección activa y envío de contacto
│   └── guards/      Validación de la ruta de cada proyecto
├── layout/          Header y footer
├── pages/
│   ├── inicio/      Presentación, proyectos, tecnologías, recorrido y contacto
│   └── proyecto/    Página de detalle de cada proyecto
└── shared/          Componentes y directivas reutilizables
```

## Ejecutar en local

Desarrollado con **Node.js 24**.

```bash
npm install
npm start          # http://localhost:4200
npm test           # tests unitarios
npm run build      # genera el sitio en dist/portfolio/browser
```

## Contacto

- **LinkedIn:** [keila-aristimuño](https://www.linkedin.com/in/keila-aristimu%C3%B1o)
- **GitHub:** [keilaaristimuno](https://github.com/keilaaristimuno)
- **Mail:** keilasol930@gmail.com
