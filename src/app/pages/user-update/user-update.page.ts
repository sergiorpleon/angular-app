import { Component, inject, NgModule } from '@angular/core';
import { IUser } from '../../models/iuser';
import { ActivatedRoute, Router } from '@angular/router';
import { UserService } from '../../services/user-service';
import {
  FormBuilder,
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';

@Component({
  selector: 'app-user-update.page.ts',
  imports: [ReactiveFormsModule, ],
  templateUrl: './user-update.page.html',
  styleUrl: './user-update.page.scss',
})
export class UserUpdatePageTs {
  id: String | null = null;
  user: IUser = { id: '', name: '', email: '', age: '', password: '' };
  userForm!: FormGroup;
  fb = inject(FormBuilder);

  route = inject(ActivatedRoute);
  router = inject(Router);
  userService = inject(UserService);

  ngOnInit(): void {
    this.id = this.route.snapshot.paramMap.get('id');
    if (this.id) {
      this.getUser(this.id);
    }

    this.userForm = this.fb.group({
      name: new FormControl(this.user.name, [
        Validators.required,
        Validators.minLength(3),
      ]),
      email: new FormControl(this.user.email, [
        Validators.required,
        Validators.email,
      ]),
      age: new FormControl((this.user.age?Number(this.user.age):null), [
        Validators.required,
        Validators.min(18),
      ]),
    });

    //subscribe(param => {this.id = param.get("id"), console.log(param.get("id"))});
  }

  getUser(id: String) {
    this.userService.users$.subscribe((users) => {
      console.log(users);
      this.user = users.filter((user) => user.id == id)[0];
    });
  }

  handleSubmit() {
    //event.preventDefault();
    console.log('entro');
    //+this.userForm.valid)
    if (this.userForm.valid) {
      console.log(this.userForm.value);
      if (this.id) {
        this.userService.updateUser(this.id, {
          name: this.userForm.value['name'],
          email: this.userForm.value['email'],
          age: String(this.userForm.value['age']),
          password: 'password',
        });
      } else {
        this.userService.createUser({
          name: this.userForm.value['name'],
          email: this.userForm.value['email'],
          age: String(this.userForm.value['age']),
          password: 'password',
        }).subscribe(()=>this.router.navigate([""]));
      }
    }
  }
}
