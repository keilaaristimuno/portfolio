import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { Contacto } from './contacto';
import { URL_EMAILJS } from '../../../core/services/contacto.service';
import { PERFIL } from '../../../core/data/perfil';

describe('Contacto', () => {
  async function crear() {
    await TestBed.configureTestingModule({
      imports: [Contacto],
      providers: [provideHttpClient(), provideHttpClientTesting()],
    }).compileComponents();
    const fixture = TestBed.createComponent(Contacto);
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;
    const http = TestBed.inject(HttpTestingController);

    const escribir = (id: string, valor: string) => {
      const campo = el.querySelector<HTMLInputElement | HTMLTextAreaElement>(`#contacto-${id}`)!;
      campo.value = valor;
      campo.dispatchEvent(new Event('input'));
    };
    const enviar = async () => {
      el.querySelector('form')!.dispatchEvent(new Event('submit'));
      fixture.detectChanges();
      await fixture.whenStable();
    };
    const completar = () => {
      escribir('nombre', 'Ana Pérez');
      escribir('email', 'ana@empresa.com');
      escribir('mensaje', 'Hola, quería hablar de un puesto junior.');
    };

    return { el, http, escribir, enviar, completar, fixture };
  }

  afterEach(() => TestBed.inject(HttpTestingController).verify());

  it('vacío no se envía y muestra un error en cada campo', async () => {
    const { el, enviar } = await crear();
    await enviar();
    expect(el.querySelectorAll('.campo--invalido').length).toBe(3);
    expect(el.textContent).toContain('Escribí tu nombre.');
  });

  it('rechaza un mail sin dominio completo', async () => {
    const { el, escribir, completar, enviar } = await crear();
    completar();
    escribir('email', 'ana@empresa');
    await enviar();
    expect(el.querySelector('#contacto-email-error')?.textContent).toContain('Revisá el mail');
  });

  it('con datos válidos lo envía a EmailJS y muestra el agradecimiento', async () => {
    const { el, http, completar, enviar, fixture } = await crear();
    completar();
    await enviar();

    const pedido = http.expectOne(URL_EMAILJS);
    expect(pedido.request.method).toBe('POST');
    expect(pedido.request.body.template_params).toEqual({
      nombre: 'Ana Pérez',
      email: 'ana@empresa.com',
      mensaje: 'Hola, quería hablar de un puesto junior.',
    });
    pedido.flush('OK');
    fixture.detectChanges();
    await fixture.whenStable();

    expect(el.textContent).toContain('¡Gracias por escribirme!');
  });

  it('si EmailJS falla, ofrece escribir al mail', async () => {
    const { el, http, completar, enviar, fixture } = await crear();
    completar();
    await enviar();
    http.expectOne(URL_EMAILJS).flush('error', { status: 400, statusText: 'Bad Request' });
    fixture.detectChanges();
    await fixture.whenStable();

    expect(el.querySelector('[role="alert"]')?.textContent).toContain(PERFIL.email);
  });

  it('si un bot completa el campo trampa, no se envía nada', async () => {
    const { el, http, escribir, completar, enviar } = await crear();
    completar();
    escribir('sitio', 'https://spam.com');
    await enviar();
    http.expectNone(URL_EMAILJS);
    expect(el.textContent).toContain('¡Gracias por escribirme!');
  });

  it('copia el mail y muestra el aviso', async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, 'clipboard', { value: { writeText }, configurable: true });
    const { el, fixture } = await crear();

    el.querySelector<HTMLButtonElement>('.mail button')!.click();
    await fixture.whenStable();
    fixture.detectChanges();

    expect(writeText).toHaveBeenCalledWith(PERFIL.email);
    expect(el.querySelector('.aviso')?.textContent).toContain('Mail copiado');
  });
});
