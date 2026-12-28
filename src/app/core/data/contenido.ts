import { Idioma } from '../i18n/textos';
import { Perfil } from '../models/perfil.model';
import { Proyecto } from '../models/proyecto.model';
import { PERFIL } from './perfil';
import { PERFIL_EN } from './perfil.en';
import { PROYECTOS } from './proyectos';
import { PROYECTOS_EN } from './proyectos.en';

/** Perfil en cada idioma. */
export const PERFILES: Record<Idioma, Perfil> = { es: PERFIL, en: PERFIL_EN };

/** Proyectos en cada idioma, en el mismo orden. */
export const PROYECTOS_POR_IDIOMA: Record<Idioma, Proyecto[]> = { es: PROYECTOS, en: PROYECTOS_EN };
