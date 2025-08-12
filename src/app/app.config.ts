import { ApplicationConfig, provideZoneChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';

import { routes } from './app.routes';
import { HttpClient, provideHttpClient, withFetch, withInterceptors } from '@angular/common/http';
import { AuthenticationInterceptor } from './Interceptor/auth.interceptor';
import { provideStore } from '@ngrx/store';
import { counterReducer } from './store/counter.reducer';
import { langReducer } from './store/lang.reducer';
import { provideEffects } from '@ngrx/effects';
import { LangaugeEffect } from './store/lang.effect';
export const appConfig: ApplicationConfig = {
  providers: [provideZoneChangeDetection({ eventCoalescing: true }), provideRouter(routes), provideHttpClient(withFetch(), withInterceptors([AuthenticationInterceptor])), provideStore({
        "counter": counterReducer,
        "lang": langReducer
    }), provideEffects(LangaugeEffect)]
};
