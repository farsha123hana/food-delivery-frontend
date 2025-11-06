// import { Injectable } from '@angular/core';
// import { HttpClient } from '@angular/common/http';
// import { Observable } from 'rxjs';

// @Injectable({
//   providedIn: 'root'
// })
// export class AuthService {
//   private baseUrl = 'http://127.0.0.1:8000/api/'; // ✅ match Django

//   constructor(private http: HttpClient) {}

//   login(username: string, password: string): Observable<any> {
//   return this.http.post(`${this.baseUrl}login/`, { username, password });
// }


//   saveToken(token: string) {
//     localStorage.setItem('authToken', token);
//   }

//   getToken() {
//     return localStorage.getItem('authToken');
//   }

//   logout() {
//     localStorage.removeItem('authToken');
//   }
// }
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private apiUrl = 'http://127.0.0.1:8000/api/login/';

  private usernameSubject = new BehaviorSubject<string | null>(localStorage.getItem('username'));
  private loggedInSubject = new BehaviorSubject<boolean>(!!localStorage.getItem('token'));
  private staffSubject = new BehaviorSubject<boolean>(localStorage.getItem('is_staff') === 'true'); // ✅ new

  username$ = this.usernameSubject.asObservable();
  isLoggedIn$ = this.loggedInSubject.asObservable();
  isStaff$ = this.staffSubject.asObservable(); // ✅ new observable for admin status

  constructor(private http: HttpClient) {}

  login(username: string, password: string): Observable<any> {
    return this.http.post(this.apiUrl, { username, password });
  }

  saveToken(token: string, username: string, is_staff: boolean): void {
    localStorage.setItem('token', token);
    localStorage.setItem('username', username);
    localStorage.setItem('is_staff', String(is_staff));

    this.usernameSubject.next(username);
    this.loggedInSubject.next(true);
    this.staffSubject.next(is_staff); // ✅ update staff status
  }

  logout(): void {
    localStorage.clear();
    this.usernameSubject.next(null);
    this.loggedInSubject.next(false);
    this.staffSubject.next(false); // ✅ reset admin flag
  }

  getUsername(): string | null {
    return localStorage.getItem('username');
  }

  isLoggedIn(): boolean {
    return !!localStorage.getItem('token');
  }

  get isStaff(): boolean { // ✅ getter usable in components
    return this.staffSubject.value;
  }

  getToken(): string | null {
    return localStorage.getItem('token');
  }
}
