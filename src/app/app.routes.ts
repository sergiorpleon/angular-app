import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('../app/pages/user-list/user-list.page.ts').then(
        (m) => m.UserListPageTs
      ),
  },
  {
    path: 'create',
    loadComponent: () =>
      import('../app/pages/user-update/user-update.page.ts').then(
        (m) => m.UserUpdatePageTs
      ),
  },
  {
    path: 'detail/:id',
    loadComponent: () =>
      import('../app/pages/user-detail/user-detail.page.ts').then(
        (m) => m.UserDetailPageTs
      ),
  },

  {
    path: 'edit/:id',
    loadComponent: () =>
      import('../app/pages/user-update/user-update.page.ts').then(
        (m) => m.UserUpdatePageTs
      ),
  },
  {
    path: 'delete/:id',
    loadComponent: () =>
      import('../app/pages/user-delete/user-delete.page.ts').then(
        (m) => m.UserDeletePageTs
      ),
  },
];
