import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { Proyecto } from './proyecto';
import { PROYECTOS } from '../../core/data/proyectos';

describe('Proyecto (página de detalle)', () => {
  async function crear(id: string) {
    await TestBed.configureTestingModule({
      imports: [Proyecto],
      providers: [provideRouter([])],
    }).compileComponents();
    const fixture = TestBed.createComponent(Proyecto);
    fixture.componentRef.setInput('id', id);
    await fixture.whenStable();
    return fixture.nativeElement as HTMLElement;
  }

  it('muestra el nombre y todas las capturas del proyecto', async () => {
    const p = PROYECTOS.find((x) => x.id === 'lechuceria')!;
    const el = await crear(p.id);
    expect(el.querySelector('h1')?.textContent).toContain(p.nombre);
    expect(el.querySelectorAll('.galeria img').length).toBe(p.capturas.length);
  });

  it('enlaza al proyecto siguiente', async () => {
    const el = await crear(PROYECTOS[0].id);
    const enlace = el.querySelector('.siguiente a');
    expect(enlace?.getAttribute('href')).toBe(`/proyectos/${PROYECTOS[1].id}`);
  });

  it('no muestra galería si el proyecto no tiene capturas', async () => {
    const p = PROYECTOS[0] as { capturas: unknown[] };
    const originales = p.capturas;
    p.capturas = [];
    try {
      const el = await crear(PROYECTOS[0].id);
      expect(el.querySelector('.galeria')).toBeNull();
    } finally {
      p.capturas = originales;
    }
  });
});
