import { Component } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Evenement } from 'src/Modeles/Evenement';
import { AuthServiceService } from 'src/Services/auth.service.service';
import { EvenementService } from 'src/Services/evenement.service';

@Component({
  selector: 'app-member-evenements',
  templateUrl: './member-evenements.component.html',
  styleUrls: ['./member-evenements.component.css']
})
export class MemberEvenementsComponent {

  
  evenements: Evenement[] = [];
  currentMemberId?: number;

  constructor(
    private evenementService: EvenementService,
    private authService: AuthServiceService,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit(): void {
    const member = this.authService.getCurrentMember();
    if (member) {
      this.currentMemberId = member.id;
      this.loadEvenements();
    }
  }

  loadEvenements() {
    if (!this.currentMemberId) return;
    this.evenementService.getEvenementsByMembre(this.currentMemberId)
      .subscribe(data => this.evenements = data);
  }

  inscrire(evenement: Evenement) {
    if (!this.currentMemberId || !evenement.id) return;
    this.evenementService.inscrireOrganisateur(this.currentMemberId, evenement.id)
      .subscribe({
        next: () => {
          this.snackBar.open('Inscription réussie !', 'Fermer', { duration: 2000 });
          // recharger la liste si besoin
          this.loadEvenements();
        },
        error: (err) => {
          this.snackBar.open('Erreur lors de l\'inscription', 'Fermer', { duration: 3000 });
          console.error(err);
        }
      });
  }


}
