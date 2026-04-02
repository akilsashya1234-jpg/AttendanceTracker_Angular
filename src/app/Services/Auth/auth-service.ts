import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private apiUrl = 'https://localhost:44326/api/User';

  private loggedInSubject = new BehaviorSubject<boolean>(this.hasToken());
  loggedIn$ = this.loggedInSubject.asObservable();

  constructor(private http: HttpClient) {}

  login(data: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/login`, data);
  }

  register(data: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/register`, data);
  }

  saveLoginData(
  token: string,
  role: string,
  userId: number,
  userName?: string,
  roleId?: number
) {
  console.log('Saving login data:', { token, role, userId, userName, roleId });

  localStorage.setItem('token', token);
  localStorage.setItem('role', role);
  localStorage.setItem('userId', userId.toString());

  if (roleId !== undefined && roleId !== null) {
    localStorage.setItem('roleId', roleId.toString());
  }

  if (userName) {
    localStorage.setItem('userName', userName);
  }

  this.loggedInSubject.next(true);
}

  getToken(): string | null {
    return localStorage.getItem('token');
  }

  getRole(): string {
  return (localStorage.getItem('role') || '').toLowerCase();
}


  getUserName(): string | null {
    return localStorage.getItem('userName');
  }

  // logout() {
  //   localStorage.removeItem('token');
  //   localStorage.removeItem('role');
  //   localStorage.removeItem('userName');
  //   this.loggedInSubject.next(false);
  // }
  logout(): void {
  localStorage.removeItem('token');
  localStorage.removeItem('role');
  localStorage.removeItem('roleId');
  localStorage.removeItem('userId');
  localStorage.removeItem('userName');
  this.loggedInSubject.next(false);
}

  isLoggedIn(): boolean {
    return !!localStorage.getItem('token');
  }

  private hasToken(): boolean {
    return !!localStorage.getItem('token');
  }
  getRoleId(): number {
  return Number(localStorage.getItem('roleId') || 0);
}

getUserId(): number {
  return Number(localStorage.getItem('userId') || 0);
}

isAdmin(): boolean {
  return this.getRole() === 'admin';
}

isStaff(): boolean {
  return this.getRole() === 'staff';
}

isStudent(): boolean {
  return this.getRole() === 'student';
}

}