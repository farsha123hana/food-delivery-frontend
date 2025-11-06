import { Component, OnInit } from '@angular/core';
import { FoodService } from './services/food.service';
import { Food } from './admin/food.model';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements OnInit {
  foods: Food[] = [];

  constructor(private foodService: FoodService) {}

  ngOnInit(): void {
    this.foodService.getFoods().subscribe((data: Food[]) => {
      this.foods = data;
      console.log('Foods loaded in AppComponent:', data);
    });
  }
}
