import { Injectable } from '@angular/core';
import { Member } from 'src/Modeles/Members';

@Injectable({
  providedIn: 'root'
})
export class CurrentUserServiceService {
 private user?: Member;

  setUser(member: Member) {
    this.user = member;
  }

  getUser(): Member | undefined {
    return this.user;
  }

  clearUser() {
    this.user = undefined;
  }
}
