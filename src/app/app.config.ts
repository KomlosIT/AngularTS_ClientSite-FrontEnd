import {
  ApplicationConfig,
  ApplicationModule,
  importProvidersFrom,
} from '@angular/core';
import { provideRouter } from '@angular/router';
import { CommonModule } from '@angular/common';
import { routes } from './app.routes';
import { provideClientHydration } from '@angular/platform-browser';
import { HttpClientJsonpModule, provideHttpClient } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { DataTablesModule } from 'angular-datatables';
export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes),
    provideClientHydration(),
    provideHttpClient(),
    importProvidersFrom(CommonModule),
    FormsModule,
    CommonModule,
    DataTablesModule,
    HttpClientJsonpModule,
  ],
};
