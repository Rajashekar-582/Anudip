import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Airport } from './airport';
import { environment } from '../environments/environment';

@Injectable({ providedIn: 'root' })
export class AirportService {
  private baseUrl = `${environment.apiUrl}/api/admin/airport`;
  constructor(private httpClient: HttpClient) { }
  getAllAirports(): Observable<Airport[]> { return this.httpClient.get<Airport[]>(`${environment.apiUrl}/api/admin/airports`); }
  getAirportsList(): Observable<Airport[]> { return this.getAllAirports(); }
  viewAirport(airportCode: string) { return this.httpClient.get<Airport>(`${this.baseUrl}/${airportCode}`); }
  getAirportById(id: number): Observable<Airport> { return this.httpClient.get<Airport>(`${this.baseUrl}/${id}`); }
  addAirport(airport: Airport) { return this.httpClient.post(`${this.baseUrl}/addnewairport`, airport); }
  updateAirport(id: string, airport: Airport) { return this.httpClient.put(`${this.baseUrl}/${id}`, airport); }
  deleteAirport(id: number): Observable<any> { return this.httpClient.delete(`${this.baseUrl}/${id}`); }
}
