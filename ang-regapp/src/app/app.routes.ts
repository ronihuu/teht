import { Routes } from '@angular/router';
import { loginGuard } from './login-guard';
import { Reglist } from './reglist/reglist';
import { Regform } from './regform/regform';
import { Loginform } from './loginform/loginform';

export const routes: Routes = [
  { path: 'reglist', component: Reglist },
  { path: 'regform', component: Regform, canActivate: [loginGuard] },
  { path: 'loginform', component: Loginform },
  { path: '', redirectTo: '/reglist', pathMatch: 'full' },
];
