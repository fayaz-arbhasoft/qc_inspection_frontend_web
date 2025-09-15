import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { InpsectionComponent } from './pages/inpsection/inpsection.component';
import { InpsectionViewComponent } from './pages/inpsection-view/inpsection-view.component';
import { LoginComponent } from './pages/login/login.component';
import { authGuard } from './guards/auth/auth.guard';
import { loginGuard } from './guards/login/login.guard';

export const routes: Routes = [
  {
    path: '',
    component: HomeComponent,
  },
  {
    path: 'home',
    component: HomeComponent,
  },
  {
    path: 'login',
    component: LoginComponent,
    canActivate: [loginGuard]
  },
  {
    path: 'inspection',
    component: InpsectionComponent,
    canActivate: [authGuard],
  },
  {
    path: 'inspection/:id',
    component: InpsectionViewComponent,
    canActivate: [authGuard],
  },
];
