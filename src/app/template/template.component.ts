import { Component, OnInit } from '@angular/core';
import { AuthServiceService } from 'src/Services/auth.service.service';


@Component({
  selector: 'app-template',
  templateUrl: './template.component.html',
  styleUrls: ['./template.component.css']
})
export class TemplateComponent implements OnInit{
   member: any = null; // ⚡ Déclarer member pour le template

  constructor(private authService: AuthServiceService) { }

  ngOnInit(): void {
    // Récupérer le membre connecté depuis le service d'auth
    this.member = this.authService.getCurrentMember();
  }

  logout(): void {
    // Déconnexion simple
    this.authService.logout(); // ou la logique que tu utilises pour déconnecter
    // Redirection vers login par exemple
    window.location.href = '/login';
  }


}
