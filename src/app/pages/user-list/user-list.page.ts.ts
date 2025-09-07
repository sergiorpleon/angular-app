import { Component, inject, NgModule, OnInit } from '@angular/core';
import { UserService } from '../../services/user-service';
import { IUser } from '../../models/iuser';
import { RouterLink } from '@angular/router';
import { UserFilterPipe } from '../../pipes/user-filter-pipe';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-user-list.page.ts',
  imports: [RouterLink, UserFilterPipe, FormsModule],
  templateUrl: './user-list.page.ts.html',
  styleUrl: './user-list.page.ts.scss'
})
export class UserListPageTs implements OnInit{
  userService$ = inject(UserService);
  users: IUser[] = [];
  filterName: String= "";
  
  ngOnInit(): void {
    this.userService$.getAllUsers();
    this.userService$.users$.subscribe(users => this.users = users);
  }






}
