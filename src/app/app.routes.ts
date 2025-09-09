import { Routes } from '@angular/router';
import { AuthGuard } from './guard/auth-guard';

export const routes: Routes = [
  
  {
    path: '',
    loadComponent: () =>
      import('./pages/user-list/user-list.page').then(
        (m) => m.UserListPageTs
      ),
      canActivate: [AuthGuard]
  },
  {
    path: 'login',
    loadComponent: () =>
      import('./pages/user-login-page/user-login-page').then(
        (m) => m.UserLoginPage
      ),
  },
  {
    path: 'create',
    loadComponent: () =>
      import('./pages/user-update/user-update.page').then(
        (m) => m.UserUpdatePageTs
      ),
      canActivate: [AuthGuard]
  },
  {
    path: 'detail/:id',
    loadComponent: () =>
      import('./pages/user-detail/user-detail.page').then(
        (m) => m.UserDetailPageTs
      ),
      canActivate: [AuthGuard]
  },

  {
    path: 'edit/:id',
    loadComponent: () =>
      import('./pages/user-update/user-update.page').then(
        (m) => m.UserUpdatePageTs
      ),
      canActivate: [AuthGuard]
  },
  {
    path: 'delete/:id',
    loadComponent: () =>
      import('./pages/user-delete/user-delete.page').then(
        (m) => m.UserDeletePageTs
      ),
      canActivate: [AuthGuard]
  },
];
