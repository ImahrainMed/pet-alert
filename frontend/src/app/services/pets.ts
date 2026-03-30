import { Injectable } from '@angular/core';
import {HttpClient, HttpHeaders} from '@angular/common/http';
import {Observable} from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class Pets {

  private apiUrl = 'http://localhost:8080/api/pets';

  constructor(private http: HttpClient) {
  }

  getData(): Observable<any>
  {
    return this.http.get(this.apiUrl,
      {
        headers: new HttpHeaders({ 'Accept': 'application/json' })
      });
  }

}
