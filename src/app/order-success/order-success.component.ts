import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-order-success',
  templateUrl: './order-success.component.html',
  styleUrls: ['./order-success.component.css']
})
export class OrderSuccessComponent implements OnInit {
  orderData: any = {};

  constructor(private router: Router) {
    // ✅ Get navigation extras safely
    const nav = this.router.getCurrentNavigation();
    const state = nav?.extras?.state as { [key: string]: any } | undefined;

    // ✅ Use bracket notation to satisfy TS
    this.orderData = state?.['orderData'] || JSON.parse(localStorage.getItem('lastOrder') || '{}');
  }

  ngOnInit() {
    if (!this.orderData || !this.orderData.id) {
      console.warn('⚠️ No order data found. Redirecting to home.');
      this.router.navigate(['/home']);
    }
  }

  goHome() {
    this.router.navigate(['/home']);
  }
}
