import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable, map } from 'rxjs';
import { EMAILJS } from '../data/emailjs';

/** Datos que completa quien escribe desde el formulario de contacto. */
export interface MensajeContacto {
  nombre: string;
  email: string;
  mensaje: string;
}

/** Endpoint de la API REST de EmailJS para enviar un mail con una plantilla. */
export const URL_EMAILJS = 'https://api.emailjs.com/api/v1.0/email/send';

/**
 * Envía los mensajes del formulario de contacto por EmailJS, sin backend propio.
 * Los campos de `MensajeContacto` se usan en la plantilla como `{{nombre}}`, `{{email}}` y `{{mensaje}}`.
 */
@Injectable({ providedIn: 'root' })
export class ContactoService {
  private readonly http = inject(HttpClient);

  /** Envía el mensaje. Completa sin valor si EmailJS lo aceptó y falla en cualquier otro caso. */
  enviar(datos: MensajeContacto): Observable<void> {
    return this.http
      .post(
        URL_EMAILJS,
        {
          service_id: EMAILJS.serviceId,
          template_id: EMAILJS.templateId,
          user_id: EMAILJS.publicKey,
          template_params: datos,
        },
        { responseType: 'text' },
      )
      .pipe(map(() => undefined));
  }
}
