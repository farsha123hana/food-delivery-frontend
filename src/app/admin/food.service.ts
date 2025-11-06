// src/app/services/food.service.ts
// import { Injectable } from '@angular/core';
// import { HttpClient } from '@angular/common/http';
// import { Observable, map, throwError,catchError } from 'rxjs';
// import { Food } from '../admin/food.model';

// @Injectable({
//   providedIn: 'root'
// })
// export class FoodService {
//   // must match Django backend route
//   private apiUrl = 'http://127.0.0.1:8000/menu';

//   constructor(private http: HttpClient) {}

//   getFoods(): Observable<Food[]> {
//     return this.http.get<Food[]>(`${this.apiUrl}/`);
//   }

//   getFoodById(id: number): Observable<Food> {
//     return this.http.get<Food>(`${this.apiUrl}/${id}/`);
//   }

//   addFood(foodData: FormData): Observable<Food> {
//     return this.http.post<Food>(`${this.apiUrl}/`, foodData);
//   }

//   updateFood(id: number, foodData: FormData): Observable<Food> {
//     return this.http.put<Food>(`${this.apiUrl}/${id}/`, foodData);
//   }

//   deleteFood(id: number): Observable<void> {
//     return this.http.delete<void>(`${this.apiUrl}/${id}/`);
//   }
// }
   
// src/app/services/food.service.ts
// src/app/services/food.service.ts
import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Food } from '../admin/food.model';

@Injectable({
  providedIn: 'root'
})
export class FoodService {
 private apiUrl = 'http://127.0.0.1:8000/api/menu/';


  constructor(private http: HttpClient) {}

  private getAuthHeaders(): HttpHeaders {
    const token = localStorage.getItem('token');
    return new HttpHeaders({
      'Authorization': token ? `Token ${token}` : ''
      // Do NOT set Content-Type for FormData
    });
  }

  // GET all food items
  getFoods(): Observable<Food[]> {
    return this.http.get<Food[]>(this.apiUrl, { headers: this.getAuthHeaders() });
  }

  // GET a single food item by ID
  getFood(id: number): Observable<Food> {
    return this.http.get<Food>(`${this.apiUrl}${id}/`, { headers: this.getAuthHeaders() });
  }

  // CREATE a new food item (supports FormData for images)
  createFood(foodData: any): Observable<Food> {
    return this.http.post<Food>(this.apiUrl, foodData, { headers: this.getAuthHeaders() });
  }

  // UPDATE an existing food item (supports FormData for images)
  updateFood(id: number, foodData: any): Observable<Food> {
    return this.http.put<Food>(`${this.apiUrl}${id}/`, foodData, { headers: this.getAuthHeaders() });
  }

  // DELETE a food item
  deleteFood(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}${id}/`, { headers: this.getAuthHeaders() });
  }
}
