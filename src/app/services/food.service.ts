// import { Injectable } from '@angular/core';
// import { HttpClient } from '@angular/common/http';
// import { Observable } from 'rxjs';

// @Injectable({
//   providedIn: 'root'
// })
// export class FooditemService {
// private apiUrl = 'http://127.0.0.1:8000/menu/';
//   constructor(private http: HttpClient) { }
//    getFoodItems(): Observable<any[]> {
//     return this.http.get<any[]>(this.apiUrl);
//   }
// }

import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Food } from '../admin/food.model';

@Injectable({
  providedIn: 'root'
})
export class FoodService {
  private apiUrl = 'http://127.0.0.1:8000/api/menu/';

  constructor(private http: HttpClient) {}

  getFoods(): Observable<Food[]> {
    return this.http.get<Food[]>(this.apiUrl);
  }

  getFood(id: number): Observable<Food> {
    return this.http.get<Food>(`${this.apiUrl}${id}/`);
  }

  // ✅ Create with image
  createFood(foodData: FormData): Observable<Food> {
    return this.http.post<Food>(this.apiUrl, foodData);
  }

  // ✅ Update with image
  updateFood(id: number, foodData: FormData): Observable<Food> {
    return this.http.put<Food>(`${this.apiUrl}${id}/`, foodData);
  }

  deleteFood(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}${id}/`);
  }
}
