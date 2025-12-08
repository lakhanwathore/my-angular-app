import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable } from 'rxjs';
import { Router } from '@angular/router';
import { environment } from 'src/environments/environment';



@Injectable({
  providedIn: 'root'
})
export class AuthService {

  // ✅ Observables for login state tracking
  private loggedIn = new BehaviorSubject<boolean>(!!localStorage.getItem('token'));
  loggedIn$ = this.loggedIn.asObservable();

  // ✅ API base URL
  private baseUrl = `${environment.apiUrl}/api/auth`;  // adjust if needed

  constructor(private http: HttpClient, private router: Router) { }

  // ✅ Login API call
  login(credentials: any): Observable<any> {
    return this.http.post(`${this.baseUrl}/login`, credentials);
  }

  // ✅ Registration API (optional)
  register(userData: any): Observable<any> {
    // console.log('📤 Sending registration data:', userData);
    return this.http.post(`${this.baseUrl}/register`, userData);
  }

  // ✅ Called after successful login
  loginSuccess() {
    this.loggedIn.next(true);
  }

  // ✅ Logout logic
  logout() {
    localStorage.removeItem('token');
    this.loggedIn.next(false);
    this.router.navigate(['/auth/login']);
  }

  // ✅ Utility: check login status
  isAuthenticated(): boolean {
    return !!localStorage.getItem('token');
  }
}
