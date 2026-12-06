import { provideHttpClient, withFetch } from '@angular/common/http';
import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter, withComponentInputBinding, withInMemoryScrolling } from '@angular/router';
import { routes } from './app.routes';
import { provideClientHydration } from '@angular/platform-browser';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(
      routes,
      withInMemoryScrolling({
        // Navega a la sección indicada en el fragmento de la URL.
        anchorScrolling: 'enabled',
        // Vuelve arriba al cambiar de página y recupera la posición al volver atrás.
        scrollPositionRestoration: 'enabled',
      }),
      // Pasa los parámetros de la ruta (por ejemplo `:id`) a los inputs del componente.
      withComponentInputBinding(),
    ),
    provideClientHydration(),
    provideHttpClient(withFetch()),
  ],
};
