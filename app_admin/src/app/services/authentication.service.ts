import { Inject, Injectable } from '@angular/core';
import { BROWSER_STORAGE } from '../storage';
import { User } from '../models/user';
import { AuthResponse } from '../models/auth-response';
import { TripDataService } from './trip-data.service';
import { Observable, tap } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthenticationService {

  constructor(
    @Inject(BROWSER_STORAGE) private storage: Storage,
    private tripDataService: TripDataService
  ) {}

  // ---------------- TOKEN STORAGE ----------------

  public getToken(): string {
    const token = this.storage.getItem('travlr-token');
    return token ? token : '';
  }

  public saveToken(token: string): void {
    this.storage.setItem('travlr-token', token);
  }

  public logout(): void {
    this.storage.removeItem('travlr-token');
  }

  public isLoggedIn(): boolean {
    const token = this.getToken();

    if (token) {
      const payload = JSON.parse(atob(token.split('.')[1]));
      return payload.exp > Date.now() / 1000;
    }

    return false;
  }

  public getCurrentUser(): User {
    const token = this.getToken();
    const { email, name } = JSON.parse(atob(token.split('.')[1]));
    return { email, name } as User;
  }

  // ---------------- AUTH CALLS ----------------

  // ✅ LOGIN now returns observable so component can subscribe
  public login(user: User, passwd: string): Observable<AuthResponse> {
    console.log("Login called", user);

    return this.tripDataService.login(user, passwd).pipe(
      tap((value: AuthResponse) => {
        console.log("Login response from backend:", value);

        if (value && value.token) {
          this.saveToken(value.token);
          console.log("Token saved:", value.token);
        }
      })
    );
  }

  // ✅ REGISTER returns observable too
  public register(user: User, passwd: string): Observable<AuthResponse> {
    return this.tripDataService.register(user, passwd).pipe(
      tap((value: AuthResponse) => {
        if (value && value.token) {
          this.saveToken(value.token);
        }
      })
    );
  }
}