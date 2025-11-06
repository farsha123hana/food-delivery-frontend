import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { AuthService } from '../auth/auth.service';

@Component({
  selector: 'app-cart',
  templateUrl: './cart.component.html',
  styleUrls: ['./cart.component.css']
})
export class CartComponent implements OnInit {
  cartItems: any[] = [];
  totalAmount = 0;
  addressForm!: FormGroup;
  isLoggedIn = false;
  showValidationMessage = false;

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private authService: AuthService
  ) {}

  ngOnInit() {
    this.isLoggedIn = this.authService.isLoggedIn();
    this.loadCart();
    this.createAddressForm();
  }

  loadCart() {
    this.cartItems = JSON.parse(localStorage.getItem('cart') || '[]');
    this.calculateTotal();
  }

  createAddressForm() {
    this.addressForm = this.fb.group({
      name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      phone: ['', [Validators.required, Validators.pattern(/^\d{10}$/)]],
      city: ['', Validators.required],
      pincode: ['', [Validators.required, Validators.pattern(/^\d{6}$/)]],
      address: ['', Validators.required]
    });
  }

  calculateTotal() {
    this.totalAmount = this.cartItems.reduce(
      (sum, item) => sum + item.price * item.quantity, 0
    );
  }

  increaseQty(index: number) {
    this.cartItems[index].quantity++;
    this.updateCart();
  }

  decreaseQty(index: number) {
    if (this.cartItems[index].quantity > 1) {
      this.cartItems[index].quantity--;
      this.updateCart();
    }
  }

  removeItem(index: number) {
    this.cartItems.splice(index, 1);
    this.updateCart();
  }

  updateCart() {
    localStorage.setItem('cart', JSON.stringify(this.cartItems));
    this.calculateTotal();
  }

  proceedToCheckout() {
    if (!this.addressForm.valid) {
      this.showValidationMessage = true;
      setTimeout(() => (this.showValidationMessage = false), 2500);
      return;
    }

    localStorage.setItem('address', JSON.stringify(this.addressForm.value));
    localStorage.setItem('cart', JSON.stringify(this.cartItems));
    this.router.navigate(['/checkout']);
  }
}
