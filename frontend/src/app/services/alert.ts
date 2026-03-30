import { Injectable } from '@angular/core';
import {HttpClient, HttpHeaders} from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class Alert {

  private apiUrl = 'http://localhost:8080/api/alerts';

  constructor(private http: HttpClient) {}

  createAlert(data: any) {
    console.log(data);
    const body = JSON.stringify(data)
    return this.http.post(this.apiUrl, data, {
      headers: new HttpHeaders({ 'Content-Type': 'application/json' })
    });
  }



}
