import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { Member } from 'src/Modeles/Members';
import { AuthServiceService, LoginRequest } from 'src/Services/auth.service.service';


@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {

  email: string = '';
  password: string = '';
  member?: Member;
  error?: string;

  constructor(private authService: AuthServiceService, private router: Router) {}

  login() {
    const request: LoginRequest = {
      email: this.email,
      password: this.password
    };

    this.authService.login(request).subscribe({
      next: (res) => {
        this.member = res;
        console.log('Login réussi', res);
        this.error = undefined;

        // ✅ Redirection après login
        this.router.navigate(['/dashboard']); 
      },
      error: (err) => {
        console.error(err);
        this.error = 'Email ou mot de passe incorrect';
      }
    });
  }
  
}

