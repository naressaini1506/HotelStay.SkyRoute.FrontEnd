import { Component, NgZone } from '@angular/core';
import { CommonModule,NgFor } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { HotelsService } from '../../services/hotels.service';
import { MatDialog } from '@angular/material/dialog';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatDatepickerToggle, MatDatepicker } from '@angular/material/datepicker';
import { ChangeDetectorRef } from '@angular/core';
import { BookingConfirmDialog } from '../../components/booking-confirm-dialog/booking-confirm-dialog';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { TravelerDetails } from '../../components/traveler-details/traveler-details';

@Component({
  selector: 'app-hotel-search',
  imports: [MatCardModule, MatFormFieldModule, MatInputModule, MatSelectModule, MatButtonModule,FormsModule,CommonModule,MatDatepickerModule,
    MatNativeDateModule,NgFor
  ],
  templateUrl: './hotel-search.html',
  styleUrl: './hotel-search.scss',
  standalone: true
})
export class HotelSearch {
  request: any = {
    destination: '',
    checkIn: null,   // changed to Date | null
    checkOut: null,  // changed to Date | null
    roomType: 'Standard'
  };

  // start of today at midnight
  todayStart = (() => { const d = new Date(); d.setHours(0,0,0,0); return d; })();

  // disable check-in dates before today
  checkInFilter = (d: Date | null): boolean => {
    if (!d) return false;
    const date = new Date(d);
    date.setHours(0,0,0,0);
    return date >= this.todayStart;
  }

  // disable check-out dates that are not strictly after check-in
  checkOutFilter = (d: Date | null): boolean => {
    if (!d) return false;
    const date = new Date(d);
    date.setHours(0,0,0,0);
    const ci = this.request.checkIn ? new Date(this.request.checkIn) : null;
    if (!ci) return true; // allow any if check-in not chosen
    ci.setHours(0,0,0,0);
    return date > ci;
  }

  //hotels: any[] = [];
  hotels$?: Observable<any[]>;

  constructor(private hotelsService: HotelsService, private dialog: MatDialog, private cdr: ChangeDetectorRef, private ngZone: NgZone) {}

  // 🔍 Search hotels
  search() {
    this.hotels$ = this.hotelsService.searchHotels(this.request).pipe(
      map((results: any) =>
        Array.isArray(results)
          ? results
          : (results?.data ?? results?.hotels ?? results?.items ?? [])
      )
    );
  }

  // 🏨 Book a hotel (with confirmation dialog)
  // book(hotel: any) {
  //   const dialogRef = this.dialog.open(BookingConfirmDialog, {
  //     width: '400px',
  //     data: hotel
  //   });

  //   dialogRef.afterClosed().subscribe(result => {
  //     if (result) {
  //       const requestPayload = {
  //         Provider: hotel.provider,
  //         RoomType: hotel.roomType,
  //         CheckIn: this.request.checkIn,
  //         CheckOut: this.request.checkOut,
  //         Documents: ['IDProof'] // ensure property name matches server (Documents)
  //       };

  //       const payload = {
  //         Request: requestPayload, // capitalized "Request" if backend expects Request.Documents
  //         BookingId: '',
  //         Status: ''
  //       };

  //       console.log('booking payload:', payload);

  //       this.hotelsService.bookRoom(payload).subscribe(res => {
  //        console.log('booking response', res);
  //         // Replace alert with snackbar for nicer UX
  //         alert(`Booking confirmed! ID: ${res.bookingId}`);
  //       },
  //         err => {
  //           console.error('booking error', err);
  //           alert('Booking failed: ' + (err?.error?.title ?? err?.message ?? 'Server error'));
  //         });
  //     }
  //   });
  // }

  book(hotel: any) {
  const dialogRef = this.dialog.open(TravelerDetails, {
    width: '500px'
  });

  dialogRef.afterClosed().subscribe(travelerSaved => {
    if (travelerSaved) {
      const travelerId = travelerSaved.id;
      const documentType=travelerSaved.documentType;
      // After traveler details saved, show booking confirmation
      const confirmDialog = this.dialog.open(BookingConfirmDialog, {
        width: '400px',
        data: hotel
      });

      confirmDialog.afterClosed().subscribe(result => {
        if (result) {
          // const request = {
          //   provider: hotel.provider,
          //   roomType: hotel.roomType,
          //   checkIn: this.request.checkIn,
          //   checkOut: this.request.checkOut,
          //   documents: ['IDProof']
          // };
          const command={
            request: {
            provider: hotel.provider,
            roomType: hotel.roomType,
            checkIn: this.request.checkIn,
            checkOut: this.request.checkOut,
            documents: [documentType],
            travelerId: travelerId
          },
            bookingId: '',
            status: 'Confirmed',
            provider:hotel.provider,
            roomType:hotel.roomType,
          }
          this.hotelsService.bookRoom(command).subscribe(res => {
            alert(`Booking confirmed! ID: ${res.bookingId}`);
          });
        }
      });
    }
  });
}
}
