import { Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { UserService } from '../../services/user-service';
import { IUser } from '../../models/iuser';

@Component({
  selector: 'app-user-detail.page.ts',
  imports: [],
  templateUrl: './user-detail.page.ts.html',
  styleUrl: './user-detail.page.ts.scss'
})
export class UserDetailPageTs implements OnInit{
  id: String|null = null;
  user?: IUser;
  
  route = inject(ActivatedRoute);
  userService = inject(UserService);

  ngOnInit(): void {
    this.id = this.route.snapshot.paramMap.get("id");
    if(this.id){
      this.getUser(this.id);
    }

    //subscribe(param => {this.id = param.get("id"), console.log(param.get("id"))});
  }

  getUser(id:String){
    this.userService.users$.subscribe(users => {console.log(users);this.user = users.filter(user => user.id == id)[0]});
  }
}
