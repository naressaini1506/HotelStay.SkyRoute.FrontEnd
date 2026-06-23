import { Routes } from '@angular/router';
import { HotelSearch } from './components/hotel-search/hotel-search';
import { BookingList } from './components/booking-list/booking-list';

export const routes: Routes = [
    { path: 'search', component: HotelSearch },
  { path: 'bookings', component: BookingList },
  { path: '', redirectTo: '/search', pathMatch: 'full' }
];
