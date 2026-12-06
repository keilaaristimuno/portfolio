import { TestBed } from '@angular/core/testing';
import { SeccionActivaService } from './seccion-activa.service';

describe('SeccionActivaService', () => {
  let callback: IntersectionObserverCallback;
  const desconectar = vi.fn();

  beforeEach(() => {
    vi.stubGlobal(
      'IntersectionObserver',
      class {
        constructor(cb: IntersectionObserverCallback) {
          callback = cb;
        }
        observe() {}
        disconnect = desconectar;
      },
    );
  });

  afterEach(() => vi.unstubAllGlobals());

  function entrada(id: string, isIntersecting: boolean) {
    return { target: { id }, isIntersecting } as unknown as IntersectionObserverEntry;
  }

  it('marca la sección que cruza la mitad de la pantalla', () => {
    const servicio = TestBed.inject(SeccionActivaService);
    servicio.observar([]);
    callback([entrada('proyectos', true)], {} as IntersectionObserver);
    expect(servicio.actual()).toBe('proyectos');
    callback([entrada('proyectos', false), entrada('contacto', true)], {} as IntersectionObserver);
    expect(servicio.actual()).toBe('contacto');
  });

  it('al dejar de observar no queda ninguna sección marcada', () => {
    const servicio = TestBed.inject(SeccionActivaService);
    const detener = servicio.observar([]);
    callback([entrada('recorrido', true)], {} as IntersectionObserver);
    detener();
    expect(desconectar).toHaveBeenCalled();
    expect(servicio.actual()).toBeNull();
  });
});
