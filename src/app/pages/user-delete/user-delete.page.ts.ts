import { Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { UserService } from '../../services/user-service';

@Component({
  selector: 'app-user-delete.page.ts',
  imports: [],
  templateUrl: './user-delete.page.ts.html',
  styleUrl: './user-delete.page.ts.scss',
})
export class UserDeletePageTs implements OnInit {
  id: String | null = null;

  route = inject(ActivatedRoute);
  router = inject(Router);
  userService = inject(UserService);

  ngOnInit(): void {
    this.id = this.route.snapshot.paramMap.get('id');
  }

  handleSubmit(event: Event) {
    event.preventDefault();
    if(this.id){
      this.userService.deleteUser(this.id).subscribe(()=>this.router.navigate([""]));
    }
  }
}
