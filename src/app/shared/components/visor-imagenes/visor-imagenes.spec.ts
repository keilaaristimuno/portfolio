import { TestBed } from '@angular/core/testing';
import { VisorImagenes } from './visor-imagenes';
import { Captura } from '../../../core/models/proyecto.model';

const IMAGENES: Captura[] = [
  { src: '/a.webp', descripcion: 'Primera', ancho: 100, alto: 50 },
  { src: '/b.webp', descripcion: 'Segunda', ancho: 100, alto: 50 },
];

describe('VisorImagenes', () => {
  beforeAll(() => {
    // jsdom no implementa los métodos de <dialog>; se simulan con el atributo `open`.
    HTMLDialogElement.prototype.showModal ??= function (this: HTMLDialogElement) {
      this.setAttribute('open', '');
    };
    HTMLDialogElement.prototype.close ??= function (this: HTMLDialogElement) {
      this.removeAttribute('open');
      this.dispatchEvent(new Event('close'));
    };
  });

  async function crear() {
    const fixture = TestBed.createComponent(VisorImagenes);
    fixture.componentRef.setInput('imagenes', IMAGENES);
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;
    const actualizar = async () => {
      fixture.detectChanges();
      await fixture.whenStable();
    };
    return { visor: fixture.componentInstance, el, actualizar, dialogo: el.querySelector('dialog')! };
  }

  it('abre en la imagen elegida y muestra su posición', async () => {
    const { visor, el, actualizar, dialogo } = await crear();
    visor.abrir(1);
    await actualizar();
    expect(dialogo.open).toBe(true);
    expect(el.querySelector('img')?.getAttribute('src')).toBe('/b.webp');
    expect(el.querySelector('figcaption')?.textContent).toContain('2 / 2');
  });

  it('las flechas recorren las imágenes en forma circular', async () => {
    const { visor, el, actualizar, dialogo } = await crear();
    visor.abrir(1);
    await actualizar();
    dialogo.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight' }));
    await actualizar();
    expect(el.querySelector('img')?.getAttribute('src')).toBe('/a.webp');
  });

  it('se cierra con la cruz y al tocar el fondo, pero no al tocar la imagen', async () => {
    const { visor, el, actualizar, dialogo } = await crear();
    visor.abrir(0);
    await actualizar();

    el.querySelector('img')!.click();
    expect(dialogo.open).toBe(true);

    dialogo.click();
    await actualizar();
    expect(dialogo.open).toBe(false);

    visor.abrir(0);
    await actualizar();
    el.querySelector<HTMLButtonElement>('.visor__cerrar')!.click();
    await actualizar();
    expect(dialogo.open).toBe(false);
  });
});
