import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter, withHashLocation, withInMemoryScrolling, withViewTransitions } from '@angular/router';

import { routes } from './app.routes';
import { provideHttpClient, withFetch } from '@angular/common/http';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(
      routes ,withViewTransitions(),
      withInMemoryScrolling({scrollPositionRestoration :"top"}),
      withHashLocation()
  ),
    provideHttpClient(withFetch())

  ]
};
