import { Component, DestroyRef, ElementRef, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { map } from 'rxjs';
import { PERFIL } from '../../../core/data/perfil';
import { ContactoService } from '../../../core/services/contacto.service';
import { Aparecer } from '../../../shared/directives/aparecer';

/** Mail con usuario, arroba, dominio y una extensión de al menos dos letras. */
const PATRON_EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/** Mensajes de error por campo y por validador. */
const ERRORES: Record<CampoVisible, Record<string, string>> = {
  nombre: {
    required: 'Escribí tu nombre.',
    minlength: 'Tiene que tener al menos 2 letras.',
    maxlength: 'Es demasiado largo.',
  },
  email: {
    required: 'Escribí tu mail.',
    pattern: 'Revisá el mail: parece incompleto.',
  },
  mensaje: {
    required: 'Escribí un mensaje.',
    minlength: 'Contame un poco más (mínimo 10 caracteres).',
    maxlength: 'El mensaje supera los 1000 caracteres.',
  },
};

type CampoVisible = 'nombre' | 'email' | 'mensaje';

/** Estado del envío del formulario. */
type EstadoEnvio = 'inicial' | 'enviando' | 'enviado' | 'error';

/**
 * Sección de contacto: mail con botón para copiarlo, redes y formulario
 * con validaciones que envía el mensaje por EmailJS.
 */
@Component({
  selector: 'app-contacto',
  imports: [ReactiveFormsModule, Aparecer],
  templateUrl: './contacto.html',
  styleUrl: './contacto.scss',
})
export class Contacto {
  private readonly contacto = inject(ContactoService);
  private readonly elemento = inject<ElementRef<HTMLElement>>(ElementRef);

  protected readonly perfil = PERFIL;
  protected readonly limiteMensaje = 1000;

  protected readonly formulario = inject(NonNullableFormBuilder).group({
    nombre: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(80)]],
    email: ['', [Validators.required, Validators.pattern(PATRON_EMAIL)]],
    mensaje: ['', [Validators.required, Validators.minLength(10), Validators.maxLength(this.limiteMensaje)]],
    /** Campo trampa: invisible para las personas; si llega completo, lo completó un bot. */
    sitioWeb: [''],
  });

  protected readonly estado = signal<EstadoEnvio>('inicial');

  /** Cantidad de caracteres del mensaje, para el contador. */
  protected readonly largoMensaje = toSignal(
    this.formulario.controls.mensaje.valueChanges.pipe(map((texto) => texto.length)),
    { initialValue: 0 },
  );

  /** Texto del aviso flotante; `null` si no hay ninguno visible. */
  protected readonly aviso = signal<string | null>(null);
  private temporizadorAviso?: ReturnType<typeof setTimeout>;

  constructor() {
    inject(DestroyRef).onDestroy(() => clearTimeout(this.temporizadorAviso));
  }

  /** Devuelve el error a mostrar en un campo, o `null` si es válido o todavía no se tocó. */
  protected error(campo: CampoVisible): string | null {
    const control = this.formulario.controls[campo];
    if (!control.errors || !control.touched) {
      return null;
    }
    const clave = Object.keys(control.errors)[0];
    return ERRORES[campo][clave] ?? 'Revisá este campo.';
  }

  /** Valida y envía el formulario. Si hay errores, los muestra y enfoca el primer campo inválido. */
  protected enviar(): void {
    if (this.estado() === 'enviando') {
      return;
    }

    if (this.formulario.controls.sitioWeb.value) {
      this.estado.set('enviado');
      return;
    }

    if (this.formulario.invalid) {
      this.formulario.markAllAsTouched();
      this.enfocarPrimerError();
      return;
    }

    const { nombre, email, mensaje } = this.formulario.getRawValue();
    this.estado.set('enviando');
    this.contacto.enviar({ nombre: nombre.trim(), email: email.trim(), mensaje: mensaje.trim() }).subscribe({
      next: () => {
        this.estado.set('enviado');
        this.formulario.reset();
      },
      error: () => this.estado.set('error'),
    });
  }

  /** Copia el mail al portapapeles y avisa el resultado. */
  protected async copiarEmail(): Promise<void> {
    try {
      await navigator.clipboard.writeText(this.perfil.email);
      this.mostrarAviso('Mail copiado al portapapeles');
    } catch {
      this.mostrarAviso(`No se pudo copiar. Mi mail es ${this.perfil.email}`);
    }
  }

  /** Muestra el aviso flotante durante unos segundos. */
  private mostrarAviso(texto: string): void {
    clearTimeout(this.temporizadorAviso);
    this.aviso.set(texto);
    this.temporizadorAviso = setTimeout(() => this.aviso.set(null), 3200);
  }

  private enfocarPrimerError(): void {
    const campos: CampoVisible[] = ['nombre', 'email', 'mensaje'];
    const primero = campos.find((c) => this.formulario.controls[c].invalid);
    this.elemento.nativeElement.querySelector<HTMLElement>(`#contacto-${primero}`)?.focus();
  }
}
