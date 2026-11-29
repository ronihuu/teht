// reititystiedosto

import { Routes } from '@angular/router';
import { ProductsComponent } from './products/products.component';
import { CartComponent } from './cart/cart.component';
import { PaymentComponent } from './payment/payment.component';

export const routes: Routes = [
  { path: '', redirectTo: '/products', pathMatch: 'full' },
  {
    component: ProductsComponent,
    path: 'products',
  },
  {
    component: CartComponent,
    path: 'cart',
  },
  {
    component: PaymentComponent,
    path: 'payment',
  },
];
