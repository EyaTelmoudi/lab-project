import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Evenement } from 'src/Modeles/Evenement';

@Injectable({
  providedIn: 'root'
})
export class EvenementService {

  
  private baseUrl = 'http://localhost:8083/membres';

  constructor(private http: HttpClient) {}

  // Récupérer tous les événements où le membre est organisateur
  getEvenementsByMembre(memberId: number): Observable<Evenement[]> {
    return this.http.get<Evenement[]>(`${this.baseUrl}/${memberId}/evenements`);
  }

  // S'inscrire comme organisateur à un événement
  inscrireOrganisateur(memberId: number, evenementId: number): Observable<any> {
    return this.http.post(`${this.baseUrl}/${memberId}/evenements/${evenementId}`, {});
  }
}
