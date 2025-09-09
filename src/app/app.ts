import { Component, inject, OnDestroy, OnInit, signal } from '@angular/core';
import { FormsModule, NgModel } from '@angular/forms';
import { RouterLink, RouterOutlet } from '@angular/router';
import { UserService } from './services/user-service';
import { AuthService } from './services/auth-service';
import { AuthGuard } from './guard/auth-guard';
import { HTTP_INTERCEPTORS, HttpClient } from '@angular/common/http';
import { JwtInterceptorInterceptor } from './interceptor/jwt-interceptor-interceptor';
import { Subscriber, Subscription } from 'rxjs';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink],
  templateUrl: './app.html',
  styleUrl: './app.scss',
  providers: [
    AuthService,
    AuthGuard,
    {
      provide: HTTP_INTERCEPTORS,
      useClass: JwtInterceptorInterceptor,
      multi: true
    }
  ]
})
export class App implements OnInit, OnDestroy {
  userService$ = inject(UserService);
  message = signal('');

  auth = inject(AuthService);
  isLogin = false;

  subscribtions: Subscription[] = [];

  ngOnInit(): void {
    this.userService$.getAllUsers();

    this.subscribtions[0] = this.userService$.message$.subscribe((msg) => {
      if (msg.toString().trim().length > 0) {
        this.message.set(msg.toString());
        setTimeout(() => {
          this.message.set('');
        }, 2000);
      }
    });

    this. subscribtions[1] = this.auth.currentUser.subscribe(u => u == null?this.isLogin=false:this.isLogin=true);  }
  effect() {}

  logout(event: Event){
    event.preventDefault();
    this.auth.logout();
  }

  ngOnDestroy(): void {
      this.subscribtions.forEach(element => {
        element.unsubscribe();
      });
  }
}
