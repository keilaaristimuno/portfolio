import { GrupoTecnologia } from '../models/tecnologia.model';
import { EtapaRecorrido } from '../models/perfil.model';

/** Idiomas disponibles. `es` es el idioma por defecto y no lleva prefijo en la URL. */
export type Idioma = 'es' | 'en';

/** Campos del formulario de contacto que muestran errores. */
export type CampoContacto = 'nombre' | 'email' | 'mensaje';

/**
 * Textos fijos de la interfaz (menú, botones, títulos de sección, mensajes y etiquetas de accesibilidad).
 * El contenido propio del portfolio (perfil y proyectos) vive en `core/data`.
 * Al estar tipado, si a un idioma le falta un texto la aplicación no compila.
 */
export interface Textos {
  general: {
    saltarAlContenido: string;
  };
  menu: {
    secciones: string;
    proyectos: string;
    tecnologias: string;
    recorrido: string;
    contacto: string;
    descargarCv: string;
    abrir: string;
    cerrar: string;
  };
  tema: {
    aDia: string;
    aNoche: string;
    dia: string;
    noche: string;
  };
  idioma: {
    /** Sigla visible en el botón: la del idioma al que se cambia. */
    sigla: string;
    /** Descripción del botón para lectores de pantalla y tooltip. */
    cambiar: string;
  };
  presentacion: {
    saludo: string;
    descargarCv: string;
    verCv: string;
    verProyectos: string;
  };
  proyectos: {
    eyebrow: string;
    titulo: string;
    bajada: string;
    probarApp: string;
    verCodigo: string;
    comoLoHice: string;
  };
  tecnologias: {
    eyebrow: string;
    titulo: string;
    leyenda: string;
    usada: string;
    listado: string;
    grupos: Record<GrupoTecnologia, string>;
  };
  recorrido: {
    eyebrow: string;
    titulo: string;
    tipos: Record<EtapaRecorrido['tipo'], string>;
  };
  contacto: {
    eyebrow: string;
    titulo: string;
    bajada: string;
    copiar: string;
    copiado: string;
    noCopiado: string;
    graciasTitulo: string;
    graciasDetalle: string;
    enviarOtro: string;
    nombre: string;
    nombrePlaceholder: string;
    email: string;
    emailPlaceholder: string;
    mensaje: string;
    mensajePlaceholder: string;
    sitioWeb: string;
    errorEnvio: string;
    enviando: string;
    enviar: string;
    errorGenerico: string;
    errores: Record<CampoContacto, Record<string, string>>;
  };
  proyecto: {
    volver: string;
    capturas: string;
    ampliar: string;
    problema: string;
    queHice: string;
    decisiones: string;
    aprendizaje: string;
    otros: string;
    siguiente: string;
  };
  visor: {
    titulo: string;
    cerrar: string;
    anterior: string;
    siguiente: string;
  };
  footer: {
    hechoCon: string;
    verCodigo: string;
  };
}

/** Textos de la interfaz en cada idioma. */
export const TEXTOS: Record<Idioma, Textos> = {
  es: {
    general: {
      saltarAlContenido: 'Saltar al contenido',
    },
    menu: {
      secciones: 'Secciones',
      proyectos: 'Proyectos',
      tecnologias: 'Tecnologías',
      recorrido: 'Recorrido',
      contacto: 'Contacto',
      descargarCv: 'Descargar CV',
      abrir: 'Abrir menú',
      cerrar: 'Cerrar menú',
    },
    tema: {
      aDia: 'Cambiar a modo día',
      aNoche: 'Cambiar a modo noche',
      dia: 'Modo día',
      noche: 'Modo noche',
    },
    idioma: {
      sigla: 'EN',
      cambiar: 'Ver en inglés',
    },
    presentacion: {
      saludo: 'Hola, soy',
      descargarCv: 'Descargar CV',
      verCv: 'Ver CV',
      verProyectos: 'Ver proyectos',
    },
    proyectos: {
      eyebrow: 'Proyectos',
      titulo: 'Lo que construí',
      bajada:
        'Aplicaciones completas, publicadas y funcionando. Podés probarlas, ver el código o leer cómo las hice.',
      probarApp: 'Probar la app',
      verCodigo: 'Ver código',
      comoLoHice: 'Cómo lo hice',
    },
    tecnologias: {
      eyebrow: 'Tecnologías',
      titulo: 'Con qué trabajo',
      leyenda: 'En rosa, las que usé en proyectos publicados.',
      usada: '(usada en proyectos)',
      listado: 'Tecnologías',
      grupos: {
        'Front-end': 'Front-end',
        'Back-end': 'Back-end',
        Datos: 'Datos',
        Herramientas: 'Herramientas',
      },
    },
    recorrido: {
      eyebrow: 'Recorrido',
      titulo: 'Sobre mí',
      tipos: {
        Formación: 'Formación',
        Experiencia: 'Experiencia',
      },
    },
    contacto: {
      eyebrow: 'Contacto',
      titulo: '¿Hablamos?',
      bajada:
        'Si buscás a alguien para tu equipo o tenés un proyecto, escribime por acá o a mi mail.',
      copiar: 'Copiar',
      copiado: 'Mail copiado al portapapeles',
      noCopiado: 'No se pudo copiar. Mi mail es',
      graciasTitulo: '¡Gracias por escribirme!',
      graciasDetalle: 'Recibí tu mensaje y te respondo a la brevedad.',
      enviarOtro: 'Enviar otro',
      nombre: 'Nombre',
      nombrePlaceholder: '¿Cómo te llamás?',
      email: 'Tu mail',
      emailPlaceholder: 'nombre@empresa.com',
      mensaje: 'Mensaje',
      mensajePlaceholder: 'Contame sobre el puesto o el proyecto',
      sitioWeb: 'Sitio web',
      errorEnvio: 'No se pudo enviar el mensaje. Probá de nuevo o escribime a',
      enviando: 'Enviando…',
      enviar: 'Enviar mensaje',
      errorGenerico: 'Revisá este campo.',
      errores: {
        nombre: {
          required: 'Escribí tu nombre.',
          minlength: 'Tiene que tener al menos 2 letras.',
          maxlength: 'Es demasiado largo.',
        },
        email: {
          required: 'Escribí tu mail.',
          pattern: 'Revisá el mail: parece incompleto.',
        },
        mensaje: {
          required: 'Escribí un mensaje.',
          minlength: 'Contame un poco más (mínimo 10 caracteres).',
          maxlength: 'El mensaje supera los 1000 caracteres.',
        },
      },
    },
    proyecto: {
      volver: 'Volver a proyectos',
      capturas: 'Capturas',
      ampliar: 'Ampliar:',
      problema: 'El problema',
      queHice: 'Qué hice',
      decisiones: 'Decisiones que tomé',
      aprendizaje: 'Qué aprendí',
      otros: 'Otros proyectos',
      siguiente: 'Siguiente proyecto',
    },
    visor: {
      titulo: 'Imagen ampliada',
      cerrar: 'Cerrar',
      anterior: 'Imagen anterior',
      siguiente: 'Imagen siguiente',
    },
    footer: {
      hechoCon: 'Hecho con Angular',
      verCodigo: 'ver el código',
    },
  },

  en: {
    general: {
      saltarAlContenido: 'Skip to content',
    },
    menu: {
      secciones: 'Sections',
      proyectos: 'Projects',
      tecnologias: 'Tech stack',
      recorrido: 'About',
      contacto: 'Contact',
      descargarCv: 'Download CV',
      abrir: 'Open menu',
      cerrar: 'Close menu',
    },
    tema: {
      aDia: 'Switch to light mode',
      aNoche: 'Switch to dark mode',
      dia: 'Light mode',
      noche: 'Dark mode',
    },
    idioma: {
      sigla: 'ES',
      cambiar: 'View in Spanish',
    },
    presentacion: {
      saludo: "Hi, I'm",
      descargarCv: 'Download CV',
      verCv: 'View CV',
      verProyectos: 'See projects',
    },
    proyectos: {
      eyebrow: 'Projects',
      titulo: "What I've built",
      bajada:
        'Complete applications, deployed and running. Try them, browse the code or read how I built them.',
      probarApp: 'Try the app',
      verCodigo: 'View code',
      comoLoHice: 'How I built it',
    },
    tecnologias: {
      eyebrow: 'Tech stack',
      titulo: 'What I work with',
      leyenda: "Highlighted in pink, the ones I've used in published projects.",
      usada: '(used in projects)',
      listado: 'Technologies',
      grupos: {
        'Front-end': 'Front-end',
        'Back-end': 'Back-end',
        Datos: 'Data',
        Herramientas: 'Tools',
      },
    },
    recorrido: {
      eyebrow: 'Background',
      titulo: 'About me',
      tipos: {
        Formación: 'Education',
        Experiencia: 'Experience',
      },
    },
    contacto: {
      eyebrow: 'Contact',
      titulo: "Let's talk",
      bajada:
        "If you're looking for someone to join your team or have a project in mind, write to me here or by email.",
      copiar: 'Copy',
      copiado: 'Email copied to clipboard',
      noCopiado: "Couldn't copy it. My email is",
      graciasTitulo: 'Thanks for reaching out!',
      graciasDetalle: "I got your message and I'll get back to you soon.",
      enviarOtro: 'Send another',
      nombre: 'Name',
      nombrePlaceholder: "What's your name?",
      email: 'Your email',
      emailPlaceholder: 'name@company.com',
      mensaje: 'Message',
      mensajePlaceholder: 'Tell me about the role or the project',
      sitioWeb: 'Website',
      errorEnvio: "The message couldn't be sent. Please try again or email me at",
      enviando: 'Sending…',
      enviar: 'Send message',
      errorGenerico: 'Please check this field.',
      errores: {
        nombre: {
          required: 'Please enter your name.',
          minlength: 'It must be at least 2 characters long.',
          maxlength: "It's too long.",
        },
        email: {
          required: 'Please enter your email.',
          pattern: 'Check your email: it looks incomplete.',
        },
        mensaje: {
          required: 'Please write a message.',
          minlength: 'Tell me a bit more (at least 10 characters).',
          maxlength: 'The message is over 1000 characters.',
        },
      },
    },
    proyecto: {
      volver: 'Back to projects',
      capturas: 'Screenshots',
      ampliar: 'Enlarge:',
      problema: 'The problem',
      queHice: 'What I did',
      decisiones: 'Decisions I made',
      aprendizaje: 'What I learned',
      otros: 'Other projects',
      siguiente: 'Next project',
    },
    visor: {
      titulo: 'Enlarged image',
      cerrar: 'Close',
      anterior: 'Previous image',
      siguiente: 'Next image',
    },
    footer: {
      hechoCon: 'Built with Angular',
      verCodigo: 'view the code',
    },
  },
};
