import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { AuthenticationService } from '../services/authentication.service';
import { TripCardComponent } from '../trip-card/trip-card.component';
import { Trip } from '../models/trip';
import { TripDataService } from '../services/trip-data.service'; 

@Component({
  selector: 'app-trip-listing',
  standalone: true,
  imports: [CommonModule, TripCardComponent],
  templateUrl: './trip-listing.component.html',
  styleUrls: ['./trip-listing.component.css'],
})
export class TripListingComponent implements OnInit {

  trips: Trip[] = [];
  message: string = '';
  loading: boolean = true;

  // inject TripDataService and Router
  constructor(
    private tripDataService: TripDataService,
    private router: Router,
    private cdr: ChangeDetectorRef,
    private authenticationService: AuthenticationService
  ) {
    console.log('TripListingComponent constructor');
  }

  private getStuff(): void {
    this.tripDataService.getTrips()
      .subscribe({
        next: (value: Trip[]) => {
          console.log('Trips received:', value);
          this.trips = value;
          this.loading = false;
          this.cdr.detectChanges();  // ensures view updates
        },
        error: (error: any) => {
          console.log('Error:', error);
          this.loading = false;
        }
      });
  }

  ngOnInit(): void {
    this.getStuff();
  }

  // new method for the button
  public addTrip(): void {
  this.router.navigate(['add-trip']);
}

public isLoggedIn(): boolean {
  return this.authenticationService.isLoggedIn();
}

}