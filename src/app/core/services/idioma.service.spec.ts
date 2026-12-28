import { TestBed } from '@angular/core/testing';
import { Router, provideRouter } from '@angular/router';
import { Component } from '@angular/core';
import { IdiomaService, idiomaDeUrl, rutaEnIdioma } from './idioma.service';

@Component({ template: '' })
class Vacia {}

describe('idiomaDeUrl', () => {
  it('reconoce el prefijo /en', () => {
    expect(idiomaDeUrl('/en')).toBe('en');
    expect(idiomaDeUrl('/en/proyectos/lechuceria')).toBe('en');
    expect(idiomaDeUrl('/en#contacto')).toBe('en');
  });

  it('usa español por defecto', () => {
    expect(idiomaDeUrl('/')).toBe('es');
    expect(idiomaDeUrl('/proyectos/lechuceria')).toBe('es');
    expect(idiomaDeUrl('/english')).toBe('es');
  });
});

describe('rutaEnIdioma', () => {
  it('agrega el prefijo para inglés', () => {
    expect(rutaEnIdioma('/', 'en')).toBe('/en');
    expect(rutaEnIdioma('/proyectos/basilico', 'en')).toBe('/en/proyectos/basilico');
  });

  it('quita el prefijo para español', () => {
    expect(rutaEnIdioma('/en', 'es')).toBe('/');
    expect(rutaEnIdioma('/en/proyectos/basilico', 'es')).toBe('/proyectos/basilico');
  });

  it('no duplica el prefijo ni conserva el fragmento', () => {
    expect(rutaEnIdioma('/en/proyectos/basilico', 'en')).toBe('/en/proyectos/basilico');
    expect(rutaEnIdioma('/en#contacto', 'es')).toBe('/');
  });
});

describe('IdiomaService', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideRouter([
          { path: 'en', component: Vacia },
          { path: '', component: Vacia },
        ]),
      ],
    });
  });

  it('sigue a la URL y actualiza el atributo lang', async () => {
    const servicio = TestBed.inject(IdiomaService);
    const router = TestBed.inject(Router);

    await router.navigateByUrl('/en');
    TestBed.tick();
    expect(servicio.idioma()).toBe('en');
    expect(servicio.textos().menu.proyectos).toBe('Projects');
    expect(servicio.rutaOtroIdioma()).toBe('/');
    expect(document.documentElement.lang).toBe('en');

    await router.navigateByUrl('/');
    TestBed.tick();
    expect(servicio.idioma()).toBe('es');
    expect(servicio.ruta('/proyectos/x')).toBe('/proyectos/x');
    expect(document.documentElement.lang).toBe('es');
  });
});
