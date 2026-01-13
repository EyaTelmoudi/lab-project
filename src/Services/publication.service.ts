import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Publication } from 'src/Modeles/Publication';




@Injectable({
  providedIn: 'root'
})
export class PublicationService {
  
private baseUrl = 'http://localhost:8083/membres';

  constructor(private http: HttpClient) { }

  getPublications(memberId: number): Observable<Publication[]> {
    return this.http.get<Publication[]>(`${this.baseUrl}/${memberId}/publications`);
  }

  addPublication(memberId: number, publication: Publication): Observable<Publication> {
    return this.http.post<Publication>(`${this.baseUrl}/${memberId}/publications`, publication);
  }

  updatePublication(memberId: number, pubId: number, publication: Publication): Observable<Publication> {
    return this.http.put<Publication>(`${this.baseUrl}/${memberId}/publications/${pubId}`, publication);
  }

  deletePublication(memberId: number, pubId: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${memberId}/publications/${pubId}`);
  }


}
