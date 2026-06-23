import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { BookingsService } from '../../services/bookings.service';

@Component({
  selector: 'app-booking-list',
  imports: [CommonModule, MatCardModule],
  templateUrl: './booking-list.html',
  styleUrl: './booking-list.scss',
  standalone: true
})
export class BookingList implements OnInit {
bookings: any[] = [];

  constructor(private bookingsService: BookingsService) {}

  ngOnInit(): void {
    this.loadBookings();
  }

  loadBookings() {
    this.bookingsService.getBookings().subscribe(results => {
      this.bookings = results;
    });
  }
}
