// src/app/admin/admin-api.service.ts
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface FoodItem {
  id?: number;
  name: string;
  description?: string;
  category?: string;
  price?: number;
  available?: boolean;
  image_url?: string;   // read-only from API
}

@Injectable({
  providedIn: 'root'
})
export class AdminApiService {
  private baseUrl = 'http://127.0.0.1:8000/menu/';

  constructor(private http: HttpClient) { }

  getFoodItems(): Observable<FoodItem[]> {
    return this.http.get<FoodItem[]>(this.baseUrl);
  }

  getFoodItem(id: number): Observable<FoodItem> {
    return this.http.get<FoodItem>(`${this.baseUrl}${id}/`);
  }

  // Accept FormData that contains file (image)
  addFoodItem(formData: FormData): Observable<any> {
    return this.http.post(this.baseUrl, formData);
  }

  updateFoodItem(id: number, formData: FormData): Observable<any> {
    return this.http.put(`${this.baseUrl}${id}/`, formData);
    // or use patch: return this.http.patch(`${this.baseUrl}${id}/`, formData);
  }

  deleteFoodItem(id: number): Observable<any> {
    return this.http.delete(`${this.baseUrl}${id}/`);
  }
}
