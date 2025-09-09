import { Component, inject, OnInit } from '@angular/core';
import { AuthService } from '../../services/auth-service';
import { Router } from '@angular/router';
import { error } from 'console';
import {
  FormBuilder,
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';

@Component({
  selector: 'app-user-login-page',
  imports: [ReactiveFormsModule],
  templateUrl: './user-login-page.html',
  styleUrl: './user-login-page.scss',
})
export class UserLoginPage implements OnInit {
  auth = inject(AuthService);
  router = inject(Router);
  email = '';
  password = '';
  errorMessage = '';

  loginForm!: FormGroup;
  fb = inject(FormBuilder);

  ngOnInit(): void {
    this.loginForm = this.fb.group({
      email: new FormControl(this.email, [
        Validators.required,
        Validators.email,
      ]),
      password: new FormControl(this.password, [
        Validators.required,
        Validators.minLength(3),
      ]),
    });
  }

  onSubmit() {
    this.auth
      .login(this.loginForm.value['email'], this.loginForm.value['password'])
      .subscribe({
        next: () => {
          this.router.navigate(['']);
        },
        error: (error) => {
          this.errorMessage = 'Credenciales incorrectas';
          console.error('Login error ' + error);
        },
      });
  }
}
