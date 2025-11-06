// import { Component, OnInit } from '@angular/core';
// import { Router } from '@angular/router';
// import { HttpClient } from '@angular/common/http';

// @Component({
//   selector: 'app-customer-orders',
//   templateUrl: './customer-orders.component.html',
//   styleUrls: ['./customer-orders.component.css']
// })
// export class CustomerOrdersComponent implements OnInit {
//   foodItems: any[] = [];
//   cartCount = 0;
//   username: string | null = null;
//   isLoggedIn = false;

//   constructor(private http: HttpClient, private router: Router) {}

//   ngOnInit(): void {
//     this.refreshUserState();
//     this.loadFoodItems();
//     this.updateCartCount();
//   }

//   // ✅ refresh state each time user visits
//   refreshUserState() {
//     this.username = localStorage.getItem('username');
//     const token = localStorage.getItem('token');
//     this.isLoggedIn = !!token;
//   }

//   loadFoodItems() {
//     this.http.get('http://127.0.0.1:8000/api/menu/').subscribe({
//       next: (res: any) => {
//         this.foodItems = res;
//       },
//       error: (err) => {
//         console.error('Error loading menu:', err);
//       }
//     });
//   }

//   addToCart(item: any) {
//     let cart = JSON.parse(localStorage.getItem('cart') || '[]');
//     const existing = cart.find((c: any) => c.id === item.id);

//     if (existing) {
//       existing.quantity += 1;
//     } else {
//       cart.push({ ...item, quantity: 1 });
//     }

//     localStorage.setItem('cart', JSON.stringify(cart));
//     this.updateCartCount();
//   }

//   updateCartCount() {
//     const cart = JSON.parse(localStorage.getItem('cart') || '[]');
//     this.cartCount = cart.reduce((acc: number, item: any) => acc + item.quantity, 0);
//   }

//   goToCart() {
//     if (!this.isLoggedIn) {
//       this.router.navigate(['/login']);
//     } else {
//       this.router.navigate(['/cart']);
//     }
//   }

//   logout() {
//     localStorage.removeItem('token');
//     localStorage.removeItem('username');
//     localStorage.removeItem('is_staff');
//     localStorage.removeItem('cart');
//     this.isLoggedIn = false;
//     this.username = null;
//     this.router.navigate(['/login']);
//   }
// }
import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { AuthService } from '../auth/auth.service';

@Component({
  selector: 'app-customer-orders',
  templateUrl: './customer-orders.component.html',
  styleUrls: ['./customer-orders.component.css']
})
export class CustomerOrdersComponent implements OnInit {
  foodItems: any[] = [];
  cartCount = 0;
  isLoggedIn = false;
  username: string | null = null;
  showLoginWarning = false;
  showAdminWarning = false; // ⚠ show message for admin
  isStaff = false;

  constructor(
    private authService: AuthService,
    private http: HttpClient,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.authService.username$.subscribe(name => this.username = name);
    this.authService.isLoggedIn$.subscribe(status => this.isLoggedIn = status);

    // ✅ Check admin status
    this.isStaff = this.authService.isStaff;

    this.loadFoodItems();

    const savedCart = JSON.parse(localStorage.getItem('cart') || '[]');
    this.cartCount = savedCart.reduce((sum: number, i: any) => sum + i.quantity, 0);
  }

  loadFoodItems(): void {
    this.http.get('http://127.0.0.1:8000/api/menu/').subscribe({
      next: (res: any) => this.foodItems = res,
      error: (err) => console.error('Error loading menu:', err)
    });
  }

  addToCart(item: any): void {
    if (this.isStaff) {
      this.showAdminWarning = true;
      setTimeout(() => (this.showAdminWarning = false), 3000);
      return;
    }

    let cart = JSON.parse(localStorage.getItem('cart') || '[]');
    const existingItem = cart.find((cartItem: any) => cartItem.id === item.id);
    if (existingItem) {
      existingItem.quantity += 1;
    } else {
      cart.push({ ...item, quantity: 1 });
    }
    localStorage.setItem('cart', JSON.stringify(cart));
    this.cartCount = cart.reduce((sum: number, i: any) => sum + i.quantity, 0);

    if (!this.isLoggedIn) {
      this.showLoginWarning = true;
      setTimeout(() => this.showLoginWarning = false, 3000);
    }
  }

  goToCart(): void {
    if (this.isStaff) {
      this.showAdminWarning = true;
      setTimeout(() => (this.showAdminWarning = false), 3000);
      return;
    }

    if (!this.isLoggedIn) {
      this.showLoginWarning = true;
      setTimeout(() => this.showLoginWarning = false, 3000);
      return;
    }

    this.router.navigate(['/cart']);
  }

  goToOrders(): void {
    if (this.isStaff) {
      this.showAdminWarning = true;
      setTimeout(() => (this.showAdminWarning = false), 3000);
      return;
    }

    this.router.navigate(['/my-orders']);
  }

  logout(): void {
    this.authService.logout();
    localStorage.removeItem('cart');
    this.cartCount = 0;
    this.router.navigate(['/home']);
  }
}
