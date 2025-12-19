import { bootstrapApplication } from '@angular/platform-browser';
import { App } from './app/app';
import { routes } from './app/app.routes';
import { provideRouter } from '@angular/router';
import { appConfig } from './app/app.config';
import'zone.js';

bootstrapApplication(App, appConfig)
  .catch((err) => console.error(err));
