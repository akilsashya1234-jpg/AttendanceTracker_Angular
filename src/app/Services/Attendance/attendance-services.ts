// import { HttpClient, HttpHeaders } from '@angular/common/http';
// import { Injectable } from '@angular/core';
// import { Observable } from 'rxjs';

// @Injectable({
//   providedIn: 'root',
// })
// export class AttendanceServices {private apiUrl = 'https://localhost:44326/api/Attendance';

//   constructor(private http: HttpClient) {}

//   // GET ALL ATTENDANCE
//   getAllAttendance(): Observable<any> {
//     return this.http.get(this.apiUrl, { headers: this.getHeaders() });
//   }

//   // GET ATTENDANCE BY ID
//   getAttendanceById(id: number): Observable<any> {
//     return this.http.get(`${this.apiUrl}/${id}`, { headers: this.getHeaders() });
//   }

//   // CREATE ATTENDANCE
//   createAttendance(data: any): Observable<any> {
//     return this.http.post(this.apiUrl, data, { headers: this.getHeaders() });
//   }

//   // UPDATE ATTENDANCE
//   updateAttendance(data: any): Observable<any> {
//     return this.http.put(this.apiUrl, data, { headers: this.getHeaders() });
//   }

//   // DELETE ATTENDANCE
//   deleteAttendance(id: number): Observable<any> {
//     return this.http.delete(`${this.apiUrl}/${id}`, { headers: this.getHeaders() });
//   }

//   // AUTH HEADER
//   private getHeaders(): HttpHeaders {
//     const token = localStorage.getItem('token');

//     return new HttpHeaders({
//       'Authorization': `Bearer ${token}`
//     });
//   }}


import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class AttendanceServices {
  private apiUrl = 'https://localhost:44326/api/Attendance';

  constructor(private http: HttpClient) {}

  // GET ALL ATTENDANCE
  getAllAttendance(): Observable<any> {
    return this.http.get(this.apiUrl, { headers: this.getHeaders() });
  }

  // GET ATTENDANCE BY ID
  getAttendanceById(id: number): Observable<any> {
    return this.http.get(`${this.apiUrl}/${id}`, { headers: this.getHeaders() });
  }

  // CREATE ATTENDANCE
  createAttendance(data: any): Observable<string> {
    return this.http.post(`${this.apiUrl}`, data, {
      headers: this.getHeaders(),
      responseType: 'text'
    });
  }

  // UPDATE ATTENDANCE
  updateAttendance(data: any): Observable<string> {
    return this.http.put(`${this.apiUrl}`, data, {
      headers: this.getHeaders(),
      responseType: 'text'
    });
  }

  // DELETE ATTENDANCE
  deleteAttendance(id: number): Observable<string> {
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