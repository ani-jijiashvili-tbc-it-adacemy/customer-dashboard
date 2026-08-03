import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideStoreDevtools } from '@ngrx/store-devtools';


import { routes } from './app.routes';
import { provideEffects } from '@ngrx/effects';
import { provideStore } from '@ngrx/store';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { errorInterceptor } from './core/interceptors/error-interceptor';
import { dashboardReducer } from './features/customer-dashboard/store/customer-dashboard.reducer';
import { CustomerDashboardEffects } from './features/customer-dashboard/store/customer-dashboard.effects';

export const appConfig: ApplicationConfig = {
  providers: [provideBrowserGlobalErrorListeners(), provideRouter(routes),provideHttpClient(withInterceptors([errorInterceptor])), provideEffects([CustomerDashboardEffects]), provideStore({dashboard:dashboardReducer}), provideStoreDevtools({
  maxAge: 25
})],
};
