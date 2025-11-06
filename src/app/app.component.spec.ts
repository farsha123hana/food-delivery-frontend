import { Component, OnInit } from '@angular/core';
import { FoodService } from './services/food.service';
import { Food } from './admin/food.model';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements OnInit {
  title = 'Restaurant Menu';
  foodItems: Food[] = [];

  constructor(private foodService: FoodService) {}

  ngOnInit(): void {
    // ✅ Only call backend via FoodService
    this.foodService.getFoods().subscribe({
      next: (data) => {
        this.foodItems = data;
        console.log('Foods loaded in AppComponent:', this.foodItems);
      },
      error: (err: any) => {
        console.error('Error loading foods in AppComponent:', err);
      }
    });
  }
}
