import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { AuthService } from '../auth/auth.service';

@Component({
  selector: 'app-checkout',
  templateUrl: './checkout.component.html',
  styleUrls: ['./checkout.component.css']
})
export class CheckoutComponent implements OnInit {
  cartItems: any[] = [];
  address: any;
  totalAmount = 0;
  selectedPayment = '';
  showPaymentError = false;
  showErrorMessage = false;

  private apiUrl = 'http://127.0.0.1:8000/api/orders/';

  constructor(
    private router: Router,
    private http: HttpClient,
    private authService: AuthService
  ) {}

  ngOnInit() {
    this.cartItems = JSON.parse(localStorage.getItem('cart') || '[]');
    this.address = JSON.parse(localStorage.getItem('address') || '{}');
    this.calculateTotal();
  }

  calculateTotal() {
    this.totalAmount = this.cartItems.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    );
  }

  confirmOrder() {
    if (!this.selectedPayment) {
      this.showPaymentError = true;
      setTimeout(() => (this.showPaymentError = false), 3000);
      return;
    }

    const token = this.authService.getToken();
    if (!token) {
      this.showErrorMessage = true;
      setTimeout(() => (this.showErrorMessage = false), 3000);
      return;
    }

    // ✅ Prepare order data
    const orderData = {
      total_price: this.totalAmount,
      payment_method: this.selectedPayment.toLowerCase().includes('cod') ? 'cod' : 'online',
      name: this.address.name,
      email: this.address.email,
      phone: this.address.phone,
      city: this.address.city,
      pincode: this.address.pincode,
      address: this.address.address,
      items: this.cartItems.map(item => ({
        food_item: item.id,
        quantity: item.quantity
      }))
    };

    const headers = new HttpHeaders({
      Authorization: `Token ${token}`
    });

    // ✅ Send order to backend
    this.http.post(this.apiUrl, orderData, { headers }).subscribe({
      next: (response: any) => {
        console.log('✅ Order placed successfully:', response);

        // Save order to localStorage so success page can access it
        localStorage.setItem('lastOrder', JSON.stringify(response));

        // Clear cart and address
        localStorage.removeItem('cart');
        localStorage.removeItem('address');

        // ✅ Navigate to success page and pass state
        this.router.navigate(['/order-success'], {
          state: { orderData: response }
        });
      },
      error: (error) => {
        console.error('❌ Order failed:', error);
        this.showErrorMessage = true;
        setTimeout(() => (this.showErrorMessage = false), 3000);
      }
    });
  }
  goBack() {
    this.router.navigate(['/cart']);
  }
}
