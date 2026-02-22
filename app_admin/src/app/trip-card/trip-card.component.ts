import { Component, Input } from '@angular/core';
import { Router } from '@angular/router';
import { Trip } from '../models/trip';
import { CommonModule, CurrencyPipe } from '@angular/common';
import { AuthenticationService } from '../services/authentication.service';


@Component({
  selector: 'app-trip-card',
  standalone: true,
  imports: [CommonModule, CurrencyPipe], // <- add CurrencyPipe here
  templateUrl: './trip-card.component.html',
  styleUrls: ['./trip-card.component.css']
})

export class TripCardComponent {
  @Input() trip!: Trip;

  constructor(
  private router: Router,
  private authenticationService: AuthenticationService
) {}

  editTrip(tripCode: string): void {
    localStorage.setItem('tripCode', tripCode);
    this.router.navigate(['/edit-trip']);
  }

  public isLoggedIn(): boolean {
  return this.authenticationService.isLoggedIn();
}
}

