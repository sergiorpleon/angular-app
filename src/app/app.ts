import { Component, inject, OnInit, signal } from '@angular/core';
import { FormsModule, NgModel } from '@angular/forms';
import { RouterLink, RouterOutlet } from '@angular/router';
import { UserService } from './services/user-service';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App implements OnInit {
  userService$ = inject(UserService);
  message = signal('');

  ngOnInit(): void {
    this.userService$.getAllUsers();

    this.userService$.message$.subscribe((msg) => {
      if (msg.toString().trim().length > 0) {
        this.message.set(msg.toString());
        setTimeout(() => {
          console.log('CONSOLE MESSAGE');
          this.message.set('');
        }, 2000);
      }
    });
  }
  effect() {}
}
