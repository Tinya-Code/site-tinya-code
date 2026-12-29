import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter } from '@angular/router';
import {
  API_URL,
  provideFirebaseAdapter,
  provideGasAdmin,
  provideRenderDescriptors,
} from '@tinya-code/gas-admin-ui';
import { environment } from '../environments/environment';
import { AppFirebaseAuthAdapter } from './auth/firebase-auth.adapter';
import { registerCustomRenderers } from './custom/register-custom-renderers';
import { routes } from './app.routes';
import { authSchema, schemas } from './schemas/registry';

// Register custom field & view descriptors before routes/catalog resolve.
registerCustomRenderers();

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes),
    provideRenderDescriptors(),
    provideGasAdmin({
      schemas: [...schemas],
      auth: authSchema,
      driver: 'gas',
      defaultCurrency: 'PEN',
      locale: 'es-PE',
      brand: {
        name: 'TinyaCode Studio',
        logoUrl: '/tinyacode-mark.svg',
      },
      support: {
        whatsapp: '51924932128',
        message: 'Hola equipo Tinyacode, necesito soporte con el panel administrativo.',
        label: 'Soporte WhatsApp',
        placement: 'sidebar',
      },
    }),
    provideFirebaseAdapter(new AppFirebaseAuthAdapter()),
    { provide: API_URL, useValue: environment.apiUrl },
  ],
};
