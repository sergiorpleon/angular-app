import {
  HttpClient,
  HttpErrorResponse,
  HttpHeaders,
} from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { IUser, RequestUser } from '../models/iuser';
import { BehaviorSubject, catchError, retry, tap, throwError } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class UserService {
  users$ = new BehaviorSubject<IUser[]>([]);
  message$ = new BehaviorSubject<String>("");
  userUrl = 'http://localhost:3000/users';
  api = inject(HttpClient);
  //private users = new BehaviorSubject<IUser[]>([]);

  constructor() {}

  public addMessage(newMessage: String){
    this.message$.next(newMessage);
  }

  private httpOptions = {
    headers: new HttpHeaders({ 'Content-Type': 'application/json' }),
  };

  private httpErrorHandler(error: HttpErrorResponse) {
    if (error.error) {
      console.error(
        'A client side error occurs. The error message is ' + error.message
      );
      //this.errorHttp=[];
    } else {
      console.error(
        'An error happened in server. The HTTP status code is ' +
          error.status +
          ' and the error returned is ' +
          error.message
      );
      //this.errors$.next([...this.errors$.getValue(),error.message]);
    }
    return throwError('Error occurred. Pleas try again');
  }

  getAllUsers() {
    this.api
      .get<IUser[]>(this.userUrl, this.httpOptions)
      .pipe(retry(3), catchError(this.httpErrorHandler))
      .subscribe((data) => this.users$.next(data));
  }

  createUser(user: RequestUser) {
    return this.api
      .post<IUser>(this.userUrl, user, this.httpOptions)
      .pipe(retry(3), catchError(this.httpErrorHandler))
      .pipe(tap((data) => this.users$.next([...this.users$.getValue(), data])))
      .pipe(tap(data => this.addMessage("Se ha creado el usuario.")));
  }

  updateUser(id: String, user: RequestUser) {
    this.api
      .put<IUser>(this.userUrl + '/' + id, user, this.httpOptions)
      .pipe(retry(3), catchError(this.httpErrorHandler))
      .pipe(tap(data => this.addMessage("Se ha actualizado el usuario.")))
      .subscribe((data) => this.users$.next([...this.users$.getValue(), data]));
  }

  deleteUser(id: String) {
    return this.api
      .delete<IUser>(this.userUrl + '/' + id, this.httpOptions)
      .pipe(retry(3), catchError(this.httpErrorHandler))
      .pipe(
        tap((data) =>
          this.users$.next(
            this.users$.getValue().filter((user) => user.id !== id)
          )
        )
      )
      .pipe(tap(data => this.addMessage("Se ha eliminado el usuario.")));
  }
}
