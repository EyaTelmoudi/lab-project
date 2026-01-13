import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, tap } from 'rxjs';
import { Member } from 'src/Modeles/Members';

export interface LoginRequest {
  email: string;
  password: string;
}

@Injectable({
  providedIn: 'root'
})
export class AuthServiceService {

  private baseUrl = 'http://localhost:8083/api';
  private currentMember?: Member;

  constructor(private http: HttpClient) {
    // Restaurer le membre depuis le localStorage au démarrage
    const saved = localStorage.getItem('currentMember');
    if (saved) {
      this.currentMember = JSON.parse(saved);
    }
  }

  login(request: LoginRequest): Observable<Member> {
    return this.http.post<Member>(`${this.baseUrl}/login`, request)
      .pipe(
        tap((member: Member) => {
          this.currentMember = member;
          localStorage.setItem('currentMember', JSON.stringify(member));
        })
      );
  }

  getCurrentMember(): Member | undefined {
    return this.currentMember;
  }

  logout() {
    this.currentMember = undefined;
    localStorage.removeItem('currentMember');
  }
}
