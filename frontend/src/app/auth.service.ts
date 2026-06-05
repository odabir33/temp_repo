
import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, of } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private _isLoggedIn$ = new BehaviorSubject<boolean>(false);
  isLoggedIn$ = this._isLoggedIn$.asObservable();

  constructor() { }

  login(username: string, password: string): Observable<{ token: string } | null> {
    // Mock login logic
    if (username === 'user' && password === 'password') {
      this._isLoggedIn$.next(true);
      localStorage.setItem('token', 'mock-jwt-token');
      return of({ token: 'mock-jwt-token' });
    } else {
        return of(null);
    }
  }

  logout() {
    this._isLoggedIn$.next(false);
    localStorage.removeItem('token');
  }
}
