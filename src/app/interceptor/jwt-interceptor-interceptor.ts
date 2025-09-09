import { HttpErrorResponse, HttpEvent, HttpHandler, HttpInterceptor, HttpInterceptorFn, HttpRequest } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { AuthService } from '../services/auth-service';
import { Router } from '@angular/router';
import { catchError, Observable, throwError } from 'rxjs';

@Injectable()
export class JwtInterceptorInterceptor implements HttpInterceptor {
  auth = inject(AuthService);
  router = inject(Router);
  token = this.auth.getToken();
  intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
      if(this.token){
    req = req.clone({
      setHeaders: {
        Authorization: `Bearer ${this.token}`
      }
    })
  }
  
  return next.handle(req).pipe(
    catchError((error: HttpErrorResponse)=>{
      if(error.status === 401){
        this.auth.logout();
        this.router.navigate(['/login']);

      }
      return throwError(error);
    })
  );
  }
  
};
