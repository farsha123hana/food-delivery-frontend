
// src/app/app-routing.module.ts
import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { FoodFormComponent } from './admin/food-form/food-form.component';
import { LoginComponent } from './auth/login/login.component';
import { FoodListComponent } from './admin/food-list/food-list.component';
import { CustomerSignupComponent } from './customer-signup/customer-signup.component';
import { CustomerOrdersComponent } from './customer-orders/customer-orders.component';
import { ProductDetailsComponent } from './product-details/product-details.component';
import { CartComponent } from './cart/cart.component';
import { CheckoutComponent } from './checkout/checkout.component';
import { OrderSuccessComponent } from './order-success/order-success.component';
import { AdminOrdersComponent } from './admin/admin-orders/admin-orders.component';
import { MyOrdersComponent } from './my-orders/my-orders.component';

const routes: Routes = [
  {
    path: 'admin',
    loadChildren: () => import('./admin/admin.module').then(m => m.AdminModule)
  },
  // default redirect can be to admin or to a public home page

  // optional: wildcard route for 404
  
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: 'home', component: CustomerOrdersComponent },
  { path: 'login', component: LoginComponent },
  { path: 'admin/food-list', component: FoodListComponent },
  { path: 'signup', component: CustomerSignupComponent },
  { path: 'product/:id', component: ProductDetailsComponent },
  { path: 'cart', component: CartComponent },
  { path: 'checkout', component: CheckoutComponent },
  { path: 'order-success', component: OrderSuccessComponent },
  { path: 'admin-orders', component:AdminOrdersComponent },
  {path: 'my-orders', component:MyOrdersComponent},
  // other routes...
  { path: '**', redirectTo: '/home' } 

];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
