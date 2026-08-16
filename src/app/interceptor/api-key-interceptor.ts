import { HttpInterceptorFn } from '@angular/common/http';

export const apiKeyInterceptor: HttpInterceptorFn = (req, next) => {
  const cloned = req.clone({
    setHeaders:{'x-api-key':'12033623-c14a-40f2-b7a7-13fe25f880c8'}
  })




  return next(cloned);
};
