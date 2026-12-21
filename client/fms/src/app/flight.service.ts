import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Flight } from './flight';
import { environment } from '../environments/environment';

@Injectable({ providedIn: 'root' })
export class FlightService {
  private baseUrl = `${environment.apiUrl}/api/admin/flight`;
  constructor(private httpClient: HttpClient) { }
  /** Backend Flight entity uses flightName; legacy form fields carrierName/flightModel map onto it. */
  private payload(flight: Flight) {
    return { id: flight.id ?? flight.flightNo, flightName: flight.flightName || flight.carrierName || flight.flightModel, seatCapacity: flight.seatCapacity };
  }
  getFlightsList(): Observable<Flight[]> { return this.httpClient.get<Flight[]>(this.baseUrl); }
  getFlightById(flightNo: number): Observable<Flight> { return this.httpClient.get<Flight>(`${this.baseUrl}/${flightNo}`); }
  createFlight(flight: Flight): Observable<Object> { return this.httpClient.post(`${this.baseUrl}/addnewflight`, this.payload(flight)); }
  updateFlight(flightNo: any, flight: Flight): Observable<any> { return this.httpClient.put(`${this.baseUrl}/${flightNo}`, this.payload(flight)); }
  deleteFlight(id: number): Observable<any> { return this.httpClient.delete(`${this.baseUrl}/${id}`); }
}
