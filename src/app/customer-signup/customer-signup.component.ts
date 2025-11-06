// import { Component } from '@angular/core';

// @Component({
//   selector: 'app-customer-signup',
//   templateUrl: './customer-signup.component.html',
//   styleUrls: ['./customer-signup.component.css']
// })
// export class CustomerSignupComponent {

// }
import { Component } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';

@Component({
  selector: 'app-customer-signup',
  templateUrl: './customer-signup.component.html',
  styleUrls: ['./customer-signup.component.css']
})
export class CustomerSignupComponent {
  username = '';
  password = '';
  confirmPassword = '';
  message = '';
  successMessage = '';
  passwordError = '';

  constructor(private http: HttpClient, private router: Router) {}

  /** Validate strong password */
  validatePassword() {
    const passwordRegex = /^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
    if (!passwordRegex.test(this.password)) {
      this.passwordError =
        'Password must be at least 8 characters long and include uppercase, lowercase, number, and special character.';
    } else {
      this.passwordError = '';
    }
  }

  /** Signup Function */
  signup() {
    const usernameRegex = /^[a-z][a-z0-9._]{2,19}$/;
    const passwordRegex = /^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;

    if (!usernameRegex.test(this.username)) {
      this.message =
        'Invalid username format. It must start with a lowercase letter and include only letters, numbers, dots, or underscores (3–20 chars).';
      return;
    }

    if (!passwordRegex.test(this.password)) {
      this.message = 'Please enter a stronger password.';
      return;
    }

    if (this.password !== this.confirmPassword) {
      this.message = 'Passwords do not match.';
      return;
    }

    const url = 'http://127.0.0.1:8000/api/register/';
    const data = { username: this.username, password: this.password };

    this.http.post(url, data).subscribe({
      next: (res: any) => {
        this.successMessage = 'Registration successful! Redirecting to login...';
        this.message = '';
        setTimeout(() => this.router.navigate(['/login']), 1500);
      },
      error: (err) => {
        if (err.error?.username?.[0]?.includes('exists')) {
          this.message = 'Username already exists. Please choose another one.';
        } else {
          this.message = 'Registration failed. Try again.';
        }
      }
    });
  }
}
