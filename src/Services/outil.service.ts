import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Outil } from 'src/Modeles/Outils';

@Injectable({
  providedIn: 'root'
})
export class OutilService {

  
  private baseUrl = 'http://localhost:8083/membres';

  constructor(private http: HttpClient) {}

  // Récupérer tous les outils d'un membre
  getOutilsByMember(memberId: number): Observable<Outil[]> {
    return this.http.get<Outil[]>(`${this.baseUrl}/${memberId}/outils`);
  }

  // Ajouter un outil et l'affecter au membre
  addOutilForMember(memberId: number, outil: Outil): Observable<Outil> {
    return this.http.post<Outil>(`${this.baseUrl}/${memberId}/outils`, outil);
  }

  // Modifier un outil existant
  updateOutil(outilId: number, outil: Outil): Observable<Outil> {
    return this.http.put<Outil>(`${this.baseUrl}/outils/${outilId}`, outil);
  }

  // Affecter un outil existant à un membre
  affecterOutilToMember(memberId: number, outilId: number): Observable<void> {
    return this.http.post<void>(`${this.baseUrl}/${memberId}/outils/${outilId}`, {});
  }
}
