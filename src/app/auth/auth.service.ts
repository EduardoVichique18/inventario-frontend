import { Injectable } from '@angular/core';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private readonly fakeEmail = 'admin@panbueno.com';
  private readonly fakePassword = 'admin123';

  constructor(private router: Router) { }

  login(email: string, password: string): boolean {
    if (email === this.fakeEmail && password === this.fakePassword) {
      localStorage.setItem('token', 'fake-jwt-token');
      return true;
    }
    return false;
  }

  logout(): void {
    localStorage.removeItem('token');
    this.router.navigate(['/login']);
  }

  isLoggedIn(): boolean {
    return !!localStorage.getItem('token');
  }
}
