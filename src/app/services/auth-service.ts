import { isPlatformBrowser } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Inject, inject, Injectable, PLATFORM_ID } from '@angular/core';
import { Router } from '@angular/router';
import { BehaviorSubject, map, Observable } from 'rxjs';
import { StorageService } from './storage-service';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private currentUserSubject: BehaviorSubject<any>;
  public currentUser: Observable<any>;
  private readonly TOKEN_KEY = 'jwt_token';

  router = inject(Router);
  http = inject(HttpClient);
  storage = inject(StorageService);

  constructor(@Inject(PLATFORM_ID) private platformId: any) {
    console.log(this.platformId);

    this.currentUserSubject = new BehaviorSubject<any>(
      this.storage.getItem('currentUser')
    );
    this.currentUser = this.currentUserSubject.asObservable();
  }

  public get currentUserValue(): any {
    return this.currentUserSubject.value;
  }

  login(email: string, password: string) {
    return this.http
      .post<any>('http://localhost:3000/login', { email, password })
      .pipe(
        map((response) => {
          if (response && response.accessToken) {
            //localStorage.setItem('currentUser', JSON.stringify(response.user));
            //localStorage.setItem(this.TOKEN_KEY, response.token);
            this.storage.setItem('currentUser', JSON.stringify(response.user));
            this.storage.setItem(this.TOKEN_KEY, response.accessToken);
            this.currentUserSubject.next(response.user);
          }
          return response;
        })
      );
  }

  logout() {
    //localStorage.removeItem('currentUser');
    //localStorage.removeItem(this.TOKEN_KEY);
    this.storage.removeItem('currentUser');
    this.storage.removeItem(this.TOKEN_KEY);
    this.currentUserSubject.next(null);
    this.router.navigate(['login']);
  }

  getToken() {
    //return localStorage.getItem(this.TOKEN_KEY)||null;
    return this.storage.getItem(this.TOKEN_KEY) === undefined
      ? null
      : this.storage.getItem(this.TOKEN_KEY);
  }

  isLoggedIn() {
    const token = this.getToken();

    console.log(token);
    return !!token && !this.isTokenExpired(token);
  }

  isTokenExpired(token: string) {
    try {
      const payload = JSON.parse(atob(token.split('.')[1]));
      const expired = payload.exp;
      return Math.floor(new Date().getTime() / 1000) >= expired;
    } catch {
      return true;
    }
  }
}
