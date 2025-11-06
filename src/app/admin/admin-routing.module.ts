// src/app/admin/admin-routing.module.ts
import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { FoodListComponent } from './food-list/food-list.component';
import { FoodFormComponent } from './food-form/food-form.component';   
import { EditFoodComponent } from './edit-food/edit-food.component';
import { AdminOrdersComponent } from './admin-orders/admin-orders.component';
import { AdminReportsComponent } from './admin-reports/admin-reports.component';
import { AdminFeedbacksComponent } from './admin-feedbacks/admin-feedbacks.component';

const routes: Routes = [
  { path: 'food-list', component: FoodListComponent },
  { path: 'food-form', component: FoodFormComponent },
  { path: 'food-edit/:id', component: EditFoodComponent }, // Edit
  { path: '', redirectTo: 'food-list', pathMatch: 'full' },
  { path: 'admin-orders', component:AdminOrdersComponent },
  { path: 'admin-report', component:AdminReportsComponent},
  { path: 'admin-feedbacks', component:AdminFeedbacksComponent}
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class AdminRoutingModule { }
