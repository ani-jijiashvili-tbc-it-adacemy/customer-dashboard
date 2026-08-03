import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { catchError, throwError } from 'rxjs';
import { ApiError } from '../model/api-error.model';

export const errorInterceptor: HttpInterceptorFn = (req, next) => {
  return next(req).pipe(
    catchError((err: HttpErrorResponse) => {
      const error: ApiError = {
        message: err.message || 'failed',
        status: err.status,
        source: 'unknown',
      };
      return throwError(() => error);
    }),
  );
};
