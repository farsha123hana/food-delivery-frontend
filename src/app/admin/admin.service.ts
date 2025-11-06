import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AdminService {
  private apiUrl = 'http://127.0.0.1:8000/api/admin/'; // adjust as needed

  constructor(private http: HttpClient) {}

  getReports(): Observable<any> {
    return this.http.get(`${this.apiUrl}reports/`);
  }

  getOrdersByStatus(status: string): Observable<any> {
    return this.http.get(`${this.apiUrl}orders/?status=${status}`);
  }

  getTopProducts(): Observable<any> {
    return this.http.get(`${this.apiUrl}top-products/`);
  }
}
