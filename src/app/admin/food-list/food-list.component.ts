import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { FoodService } from '../../services/food.service';
import { Food } from '../food.model';
import { AuthService } from '../../auth/auth.service';

@Component({
  selector: 'app-food-list',
  templateUrl: './food-list.component.html',
  styleUrls: ['./food-list.component.css']
})
export class FoodListComponent implements OnInit {
  foodItems: Food[] = [];
  loading = false;
  errorMessage = '';

  constructor(
    private foodService: FoodService,
    private router: Router,
    private authService: AuthService // ✅ inject AuthService
  ) {}

  ngOnInit(): void {
    if (localStorage.getItem('is_staff') !== 'true') {
      alert('Access denied. Admins only.');
      this.router.navigate(['/home']);
      return;
    }
    this.loadFoods();
  }

  loadFoods(): void {
    this.loading = true;
    this.foodService.getFoods().subscribe({
      next: (data: Food[]) => {
        console.log('API returned:', data);
        this.foodItems = data;
        this.loading = false;
      },
      error: (err) => {
        console.error('Error fetching foods:', err);
        this.errorMessage = 'Failed to load food items. Please try again.';
        this.loading = false;
      }
    });
  }

  editFood(id: number): void {
    this.router.navigate(['/admin/food-edit', id]);
  }

  deleteFood(id: number): void {
    if (confirm('Are you sure you want to delete this food item?')) {
      this.foodService.deleteFood(id).subscribe({
        next: () => this.loadFoods(),
        error: (err: any) => console.error('Error deleting food:', err)
      });
    }
  }

  // ✅ Logout method
  logout(): void {
    this.authService.logout();
    this.router.navigate(['/home']); 
  }
}
