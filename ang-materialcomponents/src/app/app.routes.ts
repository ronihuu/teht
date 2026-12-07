import { Routes } from '@angular/router';
import { Page1 } from './page1/page1';
import { Page2 } from './page2/page2';
import { Page3 } from './page3/page3';

export const routes: Routes = [
  { path: 'p1', component: Page1 },
  { path: 'p2', component: Page2 },
  { path: 'p3', component: Page3 },
  { path: '', redirectTo: 'p1', pathMatch: 'full' },
];
