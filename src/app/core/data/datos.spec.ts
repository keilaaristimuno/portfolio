import { PROYECTOS } from './proyectos';
import { TECNOLOGIAS } from './tecnologias';
import { PERFIL } from './perfil';

/**
 * Tests de los DATOS (no de la pantalla). Protegen contra errores de tipeo al sumar un proyecto.
 * Se corren con: ng test
 */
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

  it('el CV es un PDF', () => {
    expect(PERFIL.cvUrl.endsWith('.pdf')).toBe(true);
  });
});
