import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Member } from 'src/Modeles/Members';

@Injectable({
  providedIn: 'root'
})
export class MemberService {

  baseUrl = 'http://localhost:8083/membres';

  constructor(private httpClient: HttpClient) {}

  // READ
  getAllMembers(): Observable<Member[]> {
    return this.httpClient.get<Member[]>(this.baseUrl);
  }

  getMemberById(id: number): Observable<Member> {
    return this.httpClient.get<Member>(`${this.baseUrl}/${id}`);
  }

  // CREATE
  addEtudiant(member: any): Observable<Member> {
    return this.httpClient.post<Member>(`${this.baseUrl}/etudiant`, member);
  }

  addEnseignant(member: any): Observable<Member> {
    return this.httpClient.post<Member>(`${this.baseUrl}/enseignant`, member);
  }

  // UPDATE
  updateEtudiant(id: number, member: any): Observable<Member> {
    return this.httpClient.put<Member>(`${this.baseUrl}/etudiant/${id}`, member);
  }

  updateEnseignant(id: number, member: any): Observable<Member> {
    return this.httpClient.put<Member>(`${this.baseUrl}/enseignant/${id}`, member);
  }

  // DELETE
  deleteMember(id: number): Observable<void> {
    return this.httpClient.delete<void>(`${this.baseUrl}/${id}`);
  }

  updateMember(id: number, member: any, typeMember: string = 'etudiant'): Observable<Member> {
  if (typeMember === 'etudiant') {
    return this.updateEtudiant(id, member);
  } else {
    return this.updateEnseignant(id, member);
  }
}

updateEtudiantWithPhoto(id: number, formData: FormData) {
  return this.httpClient.put(`http://localhost:8083/membres/etudiant/${id}`, formData);
}

updateEnseignantWithPhoto(id: number, formData: FormData) {
  return this.httpClient.put(`http://localhost:8083/membres/enseignant/${id}`, formData);
}


}
