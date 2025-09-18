import { ApplicationConfig, importProvidersFrom } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideServerRendering } from '@angular/ssr';
import { routes } from './app.routes';
import { HttpClientModule } from '@angular/common/http'; // Import HttpClientModule

export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes),
    provideServerRendering(),
    importProvidersFrom(HttpClientModule) // Add HttpClientModule to providers
  ]
};
