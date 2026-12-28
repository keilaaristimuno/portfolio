import { TestBed } from '@angular/core/testing';
import { DOCUMENT } from '@angular/common';
import { SeoService } from './seo.service';
import { SITIO } from '../data/sitio';
import { Component } from '@angular/core';
import { Router, provideRouter } from '@angular/router';

@Component({ template: '' })
class Vacia {}

describe('SeoService', () => {
  it('escribe título, descripción, Open Graph y URL canónica', () => {
    const seo = TestBed.inject(SeoService);
    const doc = TestBed.inject(DOCUMENT);

    seo.actualizar({
      titulo: 'Lechucería · Keila',
      descripcion: 'Red social',
      ruta: '/proyectos/lechuceria',
    });

    const contenido = (selector: string) =>
      doc.head.querySelector(selector)?.getAttribute('content');
    expect(doc.title).toBe('Lechucería · Keila');
    expect(contenido('meta[name="description"]')).toBe('Red social');
    expect(contenido('meta[property="og:title"]')).toBe('Lechucería · Keila');
    expect(contenido('meta[property="og:url"]')).toBe(`${SITIO.url}/proyectos/lechuceria`);
    expect(contenido('meta[property="og:image"]')).toBe(SITIO.url + SITIO.imagen);
    expect(doc.head.querySelector('link[rel="canonical"]')?.getAttribute('href')).toBe(
      `${SITIO.url}/proyectos/lechuceria`,
    );
  });

  it('al cambiar de página reemplaza las etiquetas en lugar de duplicarlas', () => {
    const seo = TestBed.inject(SeoService);
    const doc = TestBed.inject(DOCUMENT);

    seo.actualizar({ titulo: 'A', descripcion: 'a', ruta: '/' });
    seo.actualizar({ titulo: 'B', descripcion: 'b', ruta: '/proyectos/basilico' });

    expect(doc.head.querySelectorAll('meta[property="og:title"]').length).toBe(1);
    expect(doc.head.querySelectorAll('link[rel="canonical"]').length).toBe(1);
  });

  it('declara las versiones en cada idioma y el idioma de la vista previa', async () => {
    TestBed.configureTestingModule({
      providers: [provideRouter([{ path: '**', component: Vacia }])],
    });
    await TestBed.inject(Router).navigateByUrl('/en/proyectos/basilico');
    const seo = TestBed.inject(SeoService);
    const doc = TestBed.inject(DOCUMENT);

    seo.actualizar({
      titulo: 'Basílico',
      descripcion: 'Restaurant app',
      ruta: '/proyectos/basilico',
    });

    const href = (selector: string) => doc.head.querySelector(selector)?.getAttribute('href');
    const contenido = (selector: string) =>
      doc.head.querySelector(selector)?.getAttribute('content');
    expect(href('link[rel="canonical"]')).toBe(`${SITIO.url}/en/proyectos/basilico`);
    expect(href('link[hreflang="es"]')).toBe(`${SITIO.url}/proyectos/basilico`);
    expect(href('link[hreflang="en"]')).toBe(`${SITIO.url}/en/proyectos/basilico`);
    expect(href('link[hreflang="x-default"]')).toBe(`${SITIO.url}/proyectos/basilico`);
    expect(contenido('meta[property="og:locale"]')).toBe('en_US');
    expect(contenido('meta[property="og:url"]')).toBe(`${SITIO.url}/en/proyectos/basilico`);
  });
});
