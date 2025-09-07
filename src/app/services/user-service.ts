import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { IUser, RequestUser } from '../models/iuser';
import { BehaviorSubject, tap } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class UserService {
  users$ = new BehaviorSubject<IUser[]>([])
  URL = "http://localhost:3000/users";
  api = inject(HttpClient)
  //private users = new BehaviorSubject<IUser[]>([]);

  constructor() { }

  getAllUsers(){
    this.api.get<IUser[]>(this.URL).subscribe(data => this.users$.next(data));
  }

  createUser(user: RequestUser){
    this.api.post<IUser>(this.URL, user).subscribe(data => this.users$.next([...this.users$.getValue(), data]));
  }

}
