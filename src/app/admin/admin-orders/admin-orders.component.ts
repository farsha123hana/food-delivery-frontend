import { Component, OnInit } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Location } from '@angular/common';

@Component({
  selector: 'app-admin-orders',
  templateUrl: './admin-orders.component.html',
  styleUrls: ['./admin-orders.component.css']
})
export class AdminOrdersComponent implements OnInit {
  orders: any[] = [];
  apiUrl = 'http://127.0.0.1:8000/api/orders/';

  constructor(private http: HttpClient, private location: Location) {}

  ngOnInit(): void {
    this.fetchOrders();
  }

  fetchOrders() {
    const token = localStorage.getItem('token');
    const headers = new HttpHeaders({ Authorization: `Token ${token}` });

    this.http.get<any[]>(this.apiUrl, { headers }).subscribe({
      next: (data) => {
        // If your backend already includes order_items inside each order, perfect!
        // Otherwise, you may need to fetch from another endpoint like `/api/order-items/`
        this.orders = data;
      },
      error: (err) => console.error('Error loading orders:', err)
    });
  }

  updateStatus(order: any, newStatus: string) {
    const token = localStorage.getItem('token');
    const headers = new HttpHeaders({ Authorization: `Token ${token}` });

    this.http.patch(`${this.apiUrl}${order.id}/`, { status: newStatus }, { headers }).subscribe({
      next: () => {
        order.status = newStatus;
      },
      error: (err) => console.error('Error updating status:', err)
    });
  }

  goBack() {
    this.location.back();
  }
}
