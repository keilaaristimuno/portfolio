import { PROYECTOS } from './proyectos';
import { TECNOLOGIAS } from './tecnologias';
import { PERFIL } from './perfil';
import { PERFIL_EN } from './perfil.en';
import { PROYECTOS_EN, TEXTOS_PROYECTOS_EN } from './proyectos.en';

/** Valida la consistencia de los datos del portfolio. */
describe('Datos del portfolio', () => {
  it('cada proyecto tiene un id único', () => {
    const ids = PROYECTOS.map((p) => p.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('los ids sirven para una URL (minúsculas, números y guiones)', () => {
    for (const p of PROYECTOS) {
      expect(p.id).toMatch(/^[a-z0-9-]+$/);
    }
  });

  it('cada tecnología de un proyecto existe en la lista de tecnologías', () => {
    const conocidas = new Set(TECNOLOGIAS.map((t) => t.id));
    for (const p of PROYECTOS) {
      for (const t of p.stack) {
        expect(conocidas.has(t)).toBe(true);
      }
    }
  });

  it('los links de demo y código son https', () => {
    for (const p of PROYECTOS) {
      expect(p.demoUrl.startsWith('https://')).toBe(true);
      expect(p.codigoUrl.startsWith('https://')).toBe(true);
    }
  });

  it('hay un solo proyecto destacado', () => {
    expect(PROYECTOS.filter((p) => p.destacado).length).toBe(1);
  });

  it('las imágenes de cada proyecto están en su carpeta y tienen dimensiones', () => {
    for (const p of PROYECTOS) {
      const imagenes = p.portada ? [p.portada, ...p.capturas] : p.capturas;
      for (const img of imagenes) {
        expect(img.src.startsWith(`/proyectos/${p.id}/`)).toBe(true);
        expect(img.ancho).toBeGreaterThan(0);
        expect(img.alto).toBeGreaterThan(0);
      }
    }
  });

  it('el CV es un PDF', () => {
    expect(PERFIL.cvUrl.endsWith('.pdf')).toBe(true);
  });

  describe('traducción al inglés', () => {
    it('cada proyecto tiene su traducción', () => {
      for (const p of PROYECTOS) {
        expect(TEXTOS_PROYECTOS_EN[p.id], `falta traducir ${p.id}`).toBeDefined();
      }
    });

    it('cada imagen tiene su descripción en inglés', () => {
      for (const p of PROYECTOS) {
        const imagenes = TEXTOS_PROYECTOS_EN[p.id].imagenes;
        const rutas = p.portada ? [p.portada, ...p.capturas] : p.capturas;
        for (const img of rutas) {
          expect(imagenes[img.src], `falta traducir ${img.src}`).toBeDefined();
        }
      }
    });

    it('los proyectos en inglés conservan el orden, los links y las imágenes', () => {
      expect(PROYECTOS_EN.map((p) => p.id)).toEqual(PROYECTOS.map((p) => p.id));
      PROYECTOS_EN.forEach((en, i) => {
        expect(en.demoUrl).toBe(PROYECTOS[i].demoUrl);
        expect(en.capturas.map((c) => c.src)).toEqual(PROYECTOS[i].capturas.map((c) => c.src));
      });
    });

    it('el recorrido tiene las mismas etapas en los dos idiomas', () => {
      expect(PERFIL_EN.recorrido.map((e) => e.tipo)).toEqual(PERFIL.recorrido.map((e) => e.tipo));
      expect(PERFIL_EN.sobreMi.length).toBe(PERFIL.sobreMi.length);
    });
  });
});
