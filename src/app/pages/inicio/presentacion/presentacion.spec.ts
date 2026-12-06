import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { Presentacion } from './presentacion';
import { PERFIL } from '../../../core/data/perfil';

describe('Presentacion', () => {
  async function crear() {
    await TestBed.configureTestingModule({
      imports: [Presentacion],
      providers: [provideRouter([])],
    }).compileComponents();
    const fixture = TestBed.createComponent(Presentacion);
    await fixture.whenStable();
    return fixture.nativeElement as HTMLElement;
  }

  it('muestra el titular con la parte destacada', async () => {
    const el = await crear();
    expect(el.querySelector('h1 em')?.textContent).toContain(PERFIL.titular.destacado);
  });

  it('el botón de descarga apunta al PDF y tiene el atributo download', async () => {
    const el = await crear();
    const enlace = el.querySelector<HTMLAnchorElement>('a[download]');
    expect(enlace?.getAttribute('href')).toBe(PERFIL.cvUrl);
  });

  it('la foto tiene texto alternativo y dimensiones', async () => {
    const el = await crear();
    const img = el.querySelector<HTMLImageElement>('.foto img');
    expect(img?.alt).toBe(PERFIL.foto.alt);
    expect(img?.getAttribute('width')).toBe(String(PERFIL.foto.ancho));
  });
});
