// import { HttpClient, HttpHeaders } from '@angular/common/http';
// import { Injectable } from '@angular/core';
// import { Observable } from 'rxjs';

// @Injectable({
//   providedIn: 'root',
// })
// export class RoleServices {
//   private apiUrl = 'https://localhost:44326/api/Role';

//   constructor(private http: HttpClient) {}

//   getAllRoles(): Observable<any> {
//     return this.http.get(this.apiUrl, { headers: this.getHeaders() });
//   }

//   getRoleById(id: number): Observable<any> {
//     return this.http.get(`${this.apiUrl}/${id}`, { headers: this.getHeaders() });
//   }

//   createRole(data: any): Observable<string> {
//     return this.http.post(`${this.apiUrl}`, data, {
//       headers: this.getHeaders(),
//       responseType: 'text'
//     });
//   }

//   updateRole(data: any): Observable<string> {
//     return this.http.put(`${this.apiUrl}`, data, {
//       headers: this.getHeaders(),
//       responseType: 'text'
//     });
//   }

//   deleteRole(id: number): Observable<string> {
//     return this.http.delete(`${this.apiUrl}/${id}`, {
//       headers: this.getHeaders(),
//       responseType: 'text'
//     });
//   }

//   private getHeaders(): HttpHeaders {
//     const token = localStorage.getItem('token');

//     let headers = new HttpHeaders({
//       'Content-Type': 'application/json'
//     });

//     if (token) {
//       headers = headers.set('Authorization', `Bearer ${token}`);
//     }

//     return headers;
//   }
// }

import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class RoleServices {
  private apiUrl = 'https://localhost:44326/api/Role';

  constructor(private http: HttpClient) {}

  // GET ALL ROLES
  getAllRoles(): Observable<any> {
    return this.http.get(this.apiUrl, { headers: this.getHeaders() });
  }

  // GET ROLE BY ID
  getRoleById(id: number): Observable<any> {
    return this.http.get(`${this.apiUrl}/${id}`, { headers: this.getHeaders() });
  }

  // CREATE ROLE
  createRole(data: any): Observable<string> {
    return this.http.post(`${this.apiUrl}`, data, {
      headers: this.getHeaders(),
      responseType: 'text'
    });
  }

  // UPDATE ROLE
  updateRole(data: any): Observable<string> {
    return this.http.put(`${this.apiUrl}`, data, {
      headers: this.getHeaders(),
      responseType: 'text'
    });
  }

  // DELETE ROLE
  deleteRole(id: number): Observable<string> {
    return this.http.delete(`${this.apiUrl}/${id}`, {
      headers: this.getHeaders(),
      responseType: 'text'
    });
  }

  // AUTH HEADER
  private getHeaders(): HttpHeaders {
    const token = localStorage.getItem('token');

    let headers = new HttpHeaders({
      'Content-Type': 'application/json'
    });

    if (token) {
      headers = headers.set('Authorization', `Bearer ${token}`);
    }

    return headers;
  }
}