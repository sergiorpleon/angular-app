import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { IUser } from '../models/iuser';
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

  getUser(id: String){
    return this.users$.subscribe(users=> users.filter(user => user.id === id))
  }
}
