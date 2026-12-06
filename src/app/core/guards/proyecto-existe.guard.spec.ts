import { TestBed } from '@angular/core/testing';
import { ActivatedRouteSnapshot, convertToParamMap, provideRouter, RouterStateSnapshot, UrlTree } from '@angular/router';
import { proyectoExisteGuard } from './proyecto-existe.guard';

describe('proyectoExisteGuard', () => {
  function ejecutar(id: string) {
    TestBed.configureTestingModule({ providers: [provideRouter([])] });
    const ruta = { paramMap: convertToParamMap({ id }) } as ActivatedRouteSnapshot;
    return TestBed.runInInjectionContext(() => proyectoExisteGuard(ruta, {} as RouterStateSnapshot));
  }

  it('deja pasar si el proyecto existe', () => {
    expect(ejecutar('lechuceria')).toBe(true);
  });

  it('redirige a la sección de proyectos si no existe', () => {
    const resultado = ejecutar('no-existe') as UrlTree;
    expect(resultado.toString()).toBe('/#proyectos');
  });
});
