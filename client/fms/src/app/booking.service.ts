import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Booking } from './booking';
import { environment } from '../environments/environment';

@Injectable({ providedIn: 'root' })
export class BookingService {
  private baseUrl = `${environment.apiUrl}/api/user/booking`;
  constructor(private httpClient: HttpClient) { }
  getBookingsList(): Observable<Booking[]> { return this.httpClient.get<Booking[]>(this.baseUrl); }
  getBooking(bookingId: number): Observable<Booking> { return this.httpClient.get<Booking>(`${this.baseUrl}/${bookingId}`); }
  addBooking(booking: Booking) {
    const name = booking.name || [booking.source, booking.destination].filter(Boolean).join(' to ');
    return this.httpClient.post(`${this.baseUrl}/addnewbooking`,
      { name, bookingDate: booking.bookingDate, noOfPassengers: booking.noOfPassengers });
  }
  deleteBooking(id: number): Observable<any> { return this.httpClient.delete(`${this.baseUrl}/${id}`); }
}
