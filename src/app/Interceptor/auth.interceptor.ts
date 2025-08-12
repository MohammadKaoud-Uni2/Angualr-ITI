import { HttpHandlerFn, HttpInterceptorFn, HttpRequest } from '@angular/common/http';

export function  AuthenticationInterceptor(res:HttpRequest<any>,next:HttpHandlerFn){
  res=res.clone({
    headers:res.headers.append("language","ar")

  })
  return next(res);

}











