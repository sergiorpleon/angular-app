import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./pages/user-list/user-list.page').then(
        (m) => m.UserListPageTs
      ),
  },
  {
    path: 'create',
    loadComponent: () =>
      import('./pages/user-update/user-update.page').then(
        (m) => m.UserUpdatePageTs
      ),
  },
  {
    path: 'detail/:id',
    loadComponent: () =>
      import('./pages/user-detail/user-detail.page').then(
        (m) => m.UserDetailPageTs
      ),
  },

  {
    path: 'edit/:id',
    loadComponent: () =>
      import('./pages/user-update/user-update.page').then(
        (m) => m.UserUpdatePageTs
      ),
  },
  {
    path: 'delete/:id',
    loadComponent: () =>
      import('./pages/user-delete/user-delete.page').then(
        (m) => m.UserDeletePageTs
      ),
  },
];
