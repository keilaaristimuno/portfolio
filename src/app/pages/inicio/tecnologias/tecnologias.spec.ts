import { TestBed } from '@angular/core/testing';
import { Tecnologias } from './tecnologias';
import { GRUPOS, TECNOLOGIAS } from '../../../core/data/tecnologias';

describe('Tecnologias', () => {
  async function crear() {
    await TestBed.configureTestingModule({ imports: [Tecnologias] }).compileComponents();
    const fixture = TestBed.createComponent(Tecnologias);
    await fixture.whenStable();
    return fixture.nativeElement as HTMLElement;
  }

  it('muestra un bloque por grupo y todas las tecnologías', async () => {
    const el = await crear();
    expect(el.querySelectorAll('.grupo').length).toBe(GRUPOS.length);
    expect(el.querySelectorAll('.grupo li').length).toBe(TECNOLOGIAS.length);
  });

  it('resalta solo las tecnologías usadas en proyectos', async () => {
    const el = await crear();
    const usadas = TECNOLOGIAS.filter((t) => t.enProyectos).length;
    expect(el.querySelectorAll('li.usada').length).toBe(usadas);
  });
});
