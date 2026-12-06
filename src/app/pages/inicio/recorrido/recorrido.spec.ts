import { TestBed } from '@angular/core/testing';
import { Recorrido } from './recorrido';
import { PERFIL } from '../../../core/data/perfil';

describe('Recorrido', () => {
  async function crear() {
    await TestBed.configureTestingModule({ imports: [Recorrido] }).compileComponents();
    const fixture = TestBed.createComponent(Recorrido);
    await fixture.whenStable();
    return fixture.nativeElement as HTMLElement;
  }

  it('muestra los párrafos de "Sobre mí"', async () => {
    const el = await crear();
    expect(el.querySelectorAll('.sobre-mi p').length).toBe(PERFIL.sobreMi.length);
  });

  it('muestra una etapa por cada elemento del recorrido, en orden', async () => {
    const el = await crear();
    const titulos = [...el.querySelectorAll('.linea h3')].map((h) => h.textContent?.trim());
    expect(titulos).toEqual(PERFIL.recorrido.map((e) => e.titulo));
  });
});
