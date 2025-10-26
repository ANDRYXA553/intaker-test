import { HttpErrorResponse, HttpHandlerFn, HttpInterceptorFn, HttpRequest, } from '@angular/common/http';
import { catchError, tap, throwError } from 'rxjs';
import { MatSnackBar } from '@angular/material/snack-bar';
import { inject } from '@angular/core';
import { HTTP_ERROR_SNACK_BAR_TOKEN } from '../tokens/http-error-snackbar.token';

export const globalHttpErrorHandlerInterceptor: HttpInterceptorFn = (
  req: HttpRequest<any>,
  next: HttpHandlerFn,
) => {
  const snackBar = inject(MatSnackBar);
  const snackBarMessage = req.context.get(HTTP_ERROR_SNACK_BAR_TOKEN);
  return next(req).pipe(
    tap({
      error: () => {
        if (snackBar?._openedSnackBarRef) return;
        snackBar.open(snackBarMessage, 'Close', { duration: 3000 });
      },
    }),
    catchError((err: HttpErrorResponse) => {
      return throwError(() => err);
    }),
  );
};
