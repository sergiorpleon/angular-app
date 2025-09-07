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
    return this.api.post<IUser>(this.URL, user).pipe(tap(data => this.users$.next([...this.users$.getValue(), data])));
  }

  updateUser(id:String, user: RequestUser){
    this.api.put<IUser>(this.URL+"/"+id, user).subscribe(data => this.users$.next([...this.users$.getValue(), data]));
  }

  deleteUser(id: String){
    return this.api.delete<IUser>(this.URL+"/"+id).pipe(tap(data => this.users$.next(this.users$.getValue().filter(user=>user.id!==id))));
  }

}
