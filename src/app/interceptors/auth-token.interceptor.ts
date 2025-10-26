import { HttpHandlerFn, HttpInterceptorFn, HttpRequest } from '@angular/common/http';
import { environment } from '../../environments/environment';

export const globalAuthTokenInterceptor: HttpInterceptorFn = (
  req: HttpRequest<any>,
  next: HttpHandlerFn,
) => {
  const apiKey = environment.openweathermapApiKey;
  const authRequest = req.clone({
    setParams: {
      appid: apiKey,
    },
  });
  return next(authRequest);
};
