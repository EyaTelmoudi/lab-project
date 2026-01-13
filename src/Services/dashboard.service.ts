import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { forkJoin, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class DashboardService {

  
  memberUrl = 'http://localhost:8083/membres';
  publicationUrl = 'http://localhost:8082/publications';
  outilUrl = 'http://localhost:8089/outils';
  eventUrl = 'http://localhost:8084/evenements';

  constructor(private http: HttpClient) {}

  getStats(): Observable<any> {
    return forkJoin({
      members: this.http.get<any[]>(this.memberUrl),
      publications: this.http.get<any[]>(this.publicationUrl),
      outils: this.http.get<any[]>(this.outilUrl),
      events: this.http.get<any[]>(this.eventUrl),
    });
  }
}
