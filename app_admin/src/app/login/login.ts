import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

import { AuthenticationService } from '../services/authentication.service';
import { User } from '../models/user';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class LoginComponent {

  public formError: string = '';

  credentials = {
    name: '',
    email: '',
    password: ''
  };

  constructor(
    private router: Router,
    private authenticationService: AuthenticationService
  ) {}

  ngOnInit(): void {}

  public onLoginSubmit(): void {

    this.formError = '';

    if (!this.credentials.email ||
        !this.credentials.password ||
        !this.credentials.name) {

      this.formError = 'All fields are required';
      return;
    }

    this.doLogin();
  }

  private doLogin(): void {

    const newUser = {
      name: this.credentials.name,
      email: this.credentials.email
    } as User;

    // ✅ NOW login returns an observable, so we subscribe here
    this.authenticationService.login(newUser, this.credentials.password)
      .subscribe({
        next: () => {

          // If token saved → login successful
          if (this.authenticationService.isLoggedIn()) {
            this.router.navigate(['']);
          }
        },
        error: (err: any) => {
          console.log('Login error:', err);
          this.formError = 'Login failed. Please try again.';
        }
      });
  }
}