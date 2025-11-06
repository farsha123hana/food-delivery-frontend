
import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-my-orders',
  templateUrl: './my-orders.component.html',
  styleUrls: ['./my-orders.component.css']
})
export class MyOrdersComponent implements OnInit {
  orders: any[] = [];
  feedbacks: any[] = [];
  feedbackComment: { [key: string]: string } = {};
  feedbackRating: { [key: string]: number } = {};
  message: string = '';
  isSubmitting: { [key: string]: boolean } = {};  // ✅ To track individual submits

  private API_URL = 'http://127.0.0.1:8000/api/';

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    this.loadOrders();
    this.loadFeedbacks();
  }

  /** Load all orders with related order items */
  loadOrders(): void {
    this.http.get<any[]>(`${this.API_URL}orders/`).subscribe({
      next: (data) => {
        console.log('✅ Orders loaded:', data);
        this.orders = data;
      },
      error: (error) => {
        console.error('❌ Error loading orders:', error);
        this.message = 'Failed to load orders.';
      }
    });
  }

  /** Load all feedbacks */
  loadFeedbacks(): void {
    this.http.get<any[]>(`${this.API_URL}feedback/`).subscribe({
      next: (data) => {
        console.log('✅ Feedbacks loaded:', data);
        this.feedbacks = data;
      },
      error: (error) => {
        console.error('❌ Error loading feedbacks:', error);
      }
    });
  }

  /** Get feedbacks for a specific product (order_item) */
  getFeedbacksForItem(orderItemId: number): any[] {
    return this.feedbacks.filter(fb => fb.order_item_id === orderItemId);
  }

  /** Calculate total per product */
 calculateTotal(item: any): number {
  const price = parseFloat(item.food_item_price); // Convert from string to number
  const qty = Number(item.quantity);              // Ensure quantity is numeric
  if (isNaN(price) || isNaN(qty)) {
    return 0; // If any invalid value, safely return 0
  }
  return price * qty;
}


  /** Submit feedback */
  submitFeedback(orderId: number, orderItemId: number): void {
    const key = orderId + '_' + orderItemId;
    const comment = this.feedbackComment[key];
    const rating = this.feedbackRating[key] || 5;

    if (!comment) {
      alert('Please write feedback before submitting.');
      return;
    }

    const payload = {
      order: orderId,
      order_item: orderItemId,
      comment: comment,
      rating: rating
    };

    this.isSubmitting[key] = true;
    console.log('📦 Submitting feedback:', payload);

    this.http.post(`${this.API_URL}feedback/`, payload).subscribe({
      next: (response) => {
        console.log('✅ Feedback submitted:', response);
        this.message = '✅ Feedback submitted successfully!';
        setTimeout(() => {
          this.message = '';
        }, 2000); 
        
        this.feedbackComment[key] = '';
        this.isSubmitting[key] = false;
        this.loadFeedbacks();
      },
      error: (error) => {
        console.error('❌ Error submitting feedback:', error);
        this.message = '⚠️ Failed to submit feedback.';
        this.isSubmitting[key] = false;
      }
    });
  }

  /** Go back to previous page */
  goBack(): void {
    window.history.back();
  }
}
