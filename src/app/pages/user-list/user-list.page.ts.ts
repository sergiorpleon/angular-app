import { Component, inject, OnInit } from '@angular/core';
import { UserService } from '../../services/user-service';
import { IUser } from '../../models/iuser';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-user-list.page.ts',
  imports: [RouterLink],
  templateUrl: './user-list.page.ts.html',
  styleUrl: './user-list.page.ts.scss'
})
export class UserListPageTs implements OnInit{
  userService$ = inject(UserService);
  users: IUser[] = [];
  
  ngOnInit(): void {
    this.userService$.getAllUsers();
    this.userService$.users$.subscribe(users => this.users = users);
  }






}
