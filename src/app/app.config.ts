import { ApplicationConfig, provideBrowserGlobalErrorListeners, provideZoneChangeDetection, } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideHttpClient, withInterceptors } from '@angular/common/http';

import { routes } from './app.routes';
import { globalAuthTokenInterceptor } from './interceptors/auth-token.interceptor';
import { globalHttpErrorHandlerInterceptor } from './interceptors/global-http-error-handler.interceptor';
import { provideHttpCache, withHttpCacheInterceptor } from '@ngneat/cashew';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(routes),
    provideHttpClient(
      withInterceptors([
        globalAuthTokenInterceptor,
        globalHttpErrorHandlerInterceptor,
        withHttpCacheInterceptor(),
      ]),
    ),
    // default is 1 hour
    provideHttpCache(),
  ],
};
