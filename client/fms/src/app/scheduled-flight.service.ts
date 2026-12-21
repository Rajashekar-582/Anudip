import { Injectable } from '@angular/core';
import { ScheduledFlight } from './scheduled-flight';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../environments/environment';

@Injectable({ providedIn: 'root' })
export class ScheduledFlightService {
  private baseUrl = `${environment.apiUrl}/api/user/scheduledflight`;
  constructor(private http: HttpClient) { }
  getScheduleFlights(): Observable<any> { return this.http.get(this.baseUrl); }
  getByScheduleFlight(scheduledFlightId: number) { return this.http.get(`${this.baseUrl}/${scheduledFlightId}`); }
  searchScheduledFlight({ scheduleFlightId }: { scheduleFlightId: number }): Observable<ScheduledFlight> {
    return this.http.get<ScheduledFlight>(`${this.baseUrl}/${scheduleFlightId}`);
  }
  /** Backend expects a JSON ScheduledFlight body (flight + schedule nested), not FormData. */
  addScheduleFlight(scheduleFlight: ScheduledFlight, srcAirport?: string, dstnAirport?: string, deptDateTime?: string, arrDateTime?: string) {
    const body: any = {
      availableSeats: scheduleFlight.availableSeats,
      flight: scheduleFlight.flight,
      schedule: scheduleFlight.schedule || {
        srcAirport: srcAirport ? { airportName: srcAirport } : undefined,
        dstnAirport: dstnAirport ? { airportName: dstnAirport } : undefined,
        deptDateTime, arrDateTime
      }
    };
    return this.http.post(`${this.baseUrl}/addnewone`, body);
  }
  modifyScheduleFlight(scheduledFlight: ScheduledFlight) {
    const id = scheduledFlight.id ?? scheduledFlight.scheduleFlightId;
    return this.http.put(`${this.baseUrl}/${id}`, scheduledFlight);
  }
  deleteScheduleFlight(scheduleflightId: number) { return this.http.delete(`${this.baseUrl}/${scheduleflightId}`); }
}
