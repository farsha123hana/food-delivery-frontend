

import { Component, OnInit } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Location } from '@angular/common';

@Component({
  selector: 'app-admin-reports',
  templateUrl: './admin-reports.component.html',
  styleUrls: ['./admin-reports.component.css']
})
export class AdminReportsComponent implements OnInit {
  totalOrders = 0;
  totalSales = 0;
  statusCounts: any = {};
  visibleTable: string | null = null;

  pendingOrders: any[] = [];
  preparingOrders: any[] = [];
  readyOrders: any[] = [];
  deliveredOrders: any[] = [];
  topProducts: any[] = [];
  dailySales: any[] = []; // ✅ Add this for daily sales

  constructor(private http: HttpClient, private location: Location) {}

  ngOnInit(): void {
    this.loadReportData();
  }

  loadReportData(): void {
    const token = localStorage.getItem('token');
    const headers = new HttpHeaders({ Authorization: `Token ${token}` });

    this.http.get<any[]>('http://127.0.0.1:8000/api/orders/', { headers }).subscribe({
      next: (orders) => {
        // ======== Basic Stats ========
        this.totalOrders = orders.length;
        this.statusCounts = orders.reduce((acc: any, o) => {
          acc[o.status] = (acc[o.status] || 0) + 1;
          return acc;
        }, {});

        // ======== Orders by Status ========
        this.pendingOrders = orders.filter(o => o.status === 'pending');
        this.preparingOrders = orders.filter(o => o.status === 'preparing');
        this.readyOrders = orders.filter(o => o.status === 'ready');
        this.deliveredOrders = orders.filter(o => o.status === 'delivered');

        // ======== Total Sales ========
        this.totalSales = this.deliveredOrders.reduce((sum, o) => sum + Number(o.total_price), 0);

        // ======== Top Products ========
        const productMap: any = {};
        orders.forEach(order => {
          order.items?.forEach((item: any) => {
            if (!productMap[item.food_item]) {
              productMap[item.food_item] = {
                food_item: item.food_item,
                food_item_name: item.food_item_name,
                total_quantity: 0
              };
            }
            productMap[item.food_item].total_quantity += item.quantity;
          });
        });
        this.topProducts = Object.values(productMap).sort((a: any, b: any) => b.total_quantity - a.total_quantity);

        // ======== Daily Sales Calculation ========
        const dailyMap: any = {};
        this.deliveredOrders.forEach(order => {
          const date = new Date(order.created_at).toLocaleDateString('en-CA'); // YYYY-MM-DD
          if (!dailyMap[date]) {
            dailyMap[date] = { date, totalOrders: 0, totalSales: 0 };
          }
          dailyMap[date].totalOrders += 1;
          dailyMap[date].totalSales += Number(order.total_price);
        });

        // Convert object to sorted array (latest date first)
        this.dailySales = Object.values(dailyMap).sort(
          (a: any, b: any) => new Date(b.date).getTime() - new Date(a.date).getTime()
        );
      },
      error: (err) => console.error('Error loading reports:', err)
    });
  }

  toggleTable(type: string): void {
    this.visibleTable = this.visibleTable === type ? null : type;
  }

  goBack(): void {
    this.location.back();
  }
}
