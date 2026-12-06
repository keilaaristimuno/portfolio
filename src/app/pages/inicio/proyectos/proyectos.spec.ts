import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { Proyectos } from './proyectos';
import { PROYECTOS } from '../../../core/data/proyectos';

describe('Proyectos', () => {
  async function crear() {
    await TestBed.configureTestingModule({
      imports: [Proyectos],
      providers: [provideRouter([])],
    }).compileComponents();
    const fixture = TestBed.createComponent(Proyectos);
    await fixture.whenStable();
    return fixture.nativeElement as HTMLElement;
  }

  it('muestra una tarjeta por proyecto, con el destacado primero', async () => {
    const el = await crear();
    const tarjetas = el.querySelectorAll('app-tarjeta-proyecto');
    expect(tarjetas.length).toBe(PROYECTOS.length);
    expect(tarjetas[0].classList).toContain('tarjeta--destacada');
  });

  it('cada tarjeta enlaza a la demo, al código y a su página', async () => {
    const el = await crear();
    const p = PROYECTOS.find((x) => x.id === 'basilico')!;
    const tarjeta = [...el.querySelectorAll('app-tarjeta-proyecto')].find((t) =>
      t.textContent?.includes(p.nombre),
    )!;
    const hrefs = [...tarjeta.querySelectorAll('a')].map((a) => a.getAttribute('href'));
    expect(hrefs).toContain(p.demoUrl);
    expect(hrefs).toContain(p.codigoUrl);
    expect(hrefs).toContain(`/proyectos/${p.id}`);
  });
});
