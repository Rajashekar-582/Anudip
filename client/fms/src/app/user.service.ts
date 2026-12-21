import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { User } from './user';
import { environment } from '../environments/environment';

/** Maps backend UserDTO {id,name,email,userRole} to the legacy User model used by templates. */
function toUser(d: any): User {
  const u = new User();
  u.userId = d.id; u.userName = d.name; u.userEmail = d.email; u.userRole = d.userRole;
  return u;
}

@Injectable({ providedIn: 'root' })
export class UserService {
  private baseUrl = `${environment.apiUrl}/api/admin/user`;
  constructor(private httpClient: HttpClient) { }
  getUsersList(): Observable<User[]> {
    return this.httpClient.get<any[]>(this.baseUrl).pipe(map(list => list.map(toUser)));
  }
  getUserById(userId: number): Observable<User> {
    return this.httpClient.get<any>(`${this.baseUrl}/${userId}`).pipe(map(toUser));
  }
  createUser(user: User): Observable<Object> {
    return this.httpClient.post(`${environment.apiUrl}/sign-up`,
      { name: user.userName, email: user.userEmail, password: user.userPassword });
  }
  updateUser(userId: number, user: User): Observable<any> {
    return this.httpClient.put(`${this.baseUrl}/${userId}`,
      { name: user.userName, email: user.userEmail, userRole: user.userRole });
  }
  deleteUser(id: number): Observable<any> { return this.httpClient.delete(`${this.baseUrl}/${id}`); }
}
