import { ApplicationConfig } from '@angular/core';
import { provideRouter } from '@angular/router';

import { routes } from './app.routes';
import { provideClientHydration } from '@angular/platform-browser';
import {provideHttpClient, withInterceptors,withFetch } from "@angular/common/http";
import {authInterceptor} from "./auth/login/interceptor/auth.interceptor";

export const appConfig: ApplicationConfig = {
  providers: [provideRouter(routes),
    provideClientHydration(),
    provideHttpClient(withFetch()),
    /** withFetch: il est utilise pour la recuperation des donnees
     *
     *
     * pour HTTPCLIENT ET LES INTERCEPTOR * */
    provideHttpClient(withInterceptors([authInterceptor]))
    ]
};
