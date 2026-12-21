import { Injectable } from '@angular/core';
import { User } from './user';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { tap } from 'rxjs/operators';
import { environment } from '../environments/environment';

@Injectable({ providedIn: 'root' })
export class AuthenticationService {
  constructor(private httpClient: HttpClient) { }

  /** POST /authenticate -> { jwtToken, email, userRole }; token sent by AuthInterceptor. */
  authenticate(email: string, password: string): Observable<any> {
    return this.httpClient.post<any>(`${environment.apiUrl}/authenticate`, { email, password }).pipe(
      tap(res => {
        sessionStorage.setItem('token', res.jwtToken);
        sessionStorage.setItem('username', res.email);
        sessionStorage.setItem('userRole', (res.userRole || 'USER').toLowerCase());
      })
    );
  }

  isUserLoggedIn(): boolean { return sessionStorage.getItem('token') !== null; }

  logOut(): void {
    sessionStorage.removeItem('token');
    sessionStorage.removeItem('username');
    sessionStorage.removeItem('userRole');
  }

  getRole(_username?: string): Observable<any> {
    return of(sessionStorage.getItem('userRole'));
  }

  /** POST /sign-up expects { name, email, password } (SignupDTO). */
  signUp(user: User): Observable<any> {
    return this.httpClient.post<any>(`${environment.apiUrl}/sign-up`,
      { name: user.userName, email: user.userEmail, password: user.userPassword });
  }
}
