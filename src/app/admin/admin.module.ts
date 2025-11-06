
// src/app/admin/admin.module.ts
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';

import { FoodListComponent } from './food-list/food-list.component';
import { FoodFormComponent } from './food-form/food-form.component';
import { EditFoodComponent } from './edit-food/edit-food.component';
import { AdminOrdersComponent } from './admin-orders/admin-orders.component';
import { AdminReportsComponent } from './admin-reports/admin-reports.component';
import { AdminRoutingModule } from './admin-routing.module';

import { AdminService } from './admin.service';
import { AdminFeedbacksComponent } from './admin-feedbacks/admin-feedbacks.component';

@NgModule({
  declarations: [
    FoodListComponent,
    FoodFormComponent,
    EditFoodComponent,
    AdminOrdersComponent,
    AdminReportsComponent,
    AdminFeedbacksComponent
  ],
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    RouterModule,
    HttpClientModule,
    AdminRoutingModule
  ],
  providers: [AdminService]
})
export class AdminModule { }
