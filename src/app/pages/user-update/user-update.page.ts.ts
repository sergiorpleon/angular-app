import { Component, inject } from '@angular/core';
import { IUser } from '../../models/iuser';
import { ActivatedRoute } from '@angular/router';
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
  imports: [ReactiveFormsModule],
  templateUrl: './user-update.page.ts.html',
  styleUrl: './user-update.page.ts.scss',
})
export class UserUpdatePageTs {
  id: String | null = null;
  user?: IUser;
  userForm!: FormGroup;
  fb = inject(FormBuilder);

  route = inject(ActivatedRoute);
  userService = inject(UserService);

  ngOnInit(): void {
    this.id = this.route.snapshot.paramMap.get('id');
    if (this.id) {
      this.getUser(this.id);
    }

    this.userForm = this.fb.group({
      name: new FormControl('', [Validators.required, Validators.minLength(3)]),
      email: new FormControl('', [Validators.required, Validators.email]),
      age: new FormControl('', [Validators.required, Validators.min(18)]),
    });

    //subscribe(param => {this.id = param.get("id"), console.log(param.get("id"))});
  }

  getUser(id: String) {
    this.userService.users$.subscribe((users) => {
      console.log(users);
      this.user = users.filter((user) => user.id == id)[0];
    });
  }

  handleSubmit(){
    //event.preventDefault();
    console.log("entro");
    //+this.userForm.valid)
    if(this.userForm.valid){
      console.log(this.userForm.value);
      this.userService.createUser({
        name: this.userForm.value['name'],
        email: this.userForm.value['email'],
        age: String(this.userForm.value['age']),
        password: "password"
      })
    }
  }
}
