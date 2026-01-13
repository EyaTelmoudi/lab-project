import { Component, Input, OnInit } from '@angular/core';
import { Publication } from 'src/Modeles/Publication';
import { AuthServiceService } from 'src/Services/auth.service.service';
import { PublicationService } from 'src/Services/publication.service';
import { MatTableDataSource } from '@angular/material/table';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-member-publications',
  templateUrl: './member-publications.component.html',
  styleUrls: ['./member-publications.component.css']
})
export class MemberPublicationsComponent implements OnInit {

  displayedColumns: string[] = ['titre', 'type', 'lien', 'actions'];
  dataSource = new MatTableDataSource<Publication>();
  currentMemberId?: number;

  editingPublication: Publication | null = null;

  constructor(
    private publicationService: PublicationService,
    private authService: AuthServiceService,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit(): void {
    const member = this.authService.getCurrentMember();
    if (member) {
      this.currentMemberId = member.id;
      this.loadPublications();
    }
  }

  loadPublications() {
    if (!this.currentMemberId) return;
    this.publicationService.getPublications(this.currentMemberId)
      .subscribe(data => {
        // Normaliser la date pour Angular
        this.dataSource.data = data.map(pub => ({
          ...pub,
          datePublication: this.normalizeDate(pub.datePublication)
        }));
      });
  }

  // Normalise la date pour qu'elle soit affichable
  normalizeDate(date: string | undefined): string {
    if (!date) return '';
    // Vérifie si le format est YYYY-MM-DD
    const match = date.match(/^(\d{4}-\d{2}-\d{2})/);
    return match ? match[1] : '';
  }

  // Ajouter une nouvelle publication
  startAdd() {
    this.editingPublication = {
      titre: '',
      type: '',
      description: '', // requis par le modèle
      datePublication: '',
      lien: ''
    };
  }

  // Éditer une publication existante
  startEdit(pub: Publication) {
    this.editingPublication = {
      ...pub,
      description: pub.description || '',
      datePublication: this.normalizeDate(pub.datePublication)
    };
  }

  // Sauvegarder (ajout ou édition)
  savePublication() {
    if (!this.editingPublication || !this.currentMemberId) return;

    if (this.editingPublication.id) {
      // Mise à jour
      this.publicationService.updatePublication(this.currentMemberId, this.editingPublication.id, this.editingPublication)
        .subscribe(updated => {
          const index = this.dataSource.data.findIndex(p => p.id === updated.id);
          this.dataSource.data[index] = updated;
          this.dataSource._updateChangeSubscription();
          this.snackBar.open('Publication mise à jour', 'Fermer', { duration: 2000 });
          this.editingPublication = null;
        });
    } else {
      // Ajout
      this.publicationService.addPublication(this.currentMemberId, this.editingPublication)
        .subscribe(pub => {
          this.dataSource.data = [...this.dataSource.data, pub];
          this.snackBar.open('Publication ajoutée', 'Fermer', { duration: 2000 });
          this.editingPublication = null;
        });
    }
  }

  cancelEdit() {
    this.editingPublication = null;
  }

  // Supprimer une publication
  deletePublication(pub: Publication) {
    if (!this.currentMemberId || !pub.id) return;
    if (confirm(`Voulez-vous vraiment supprimer la publication "${pub.titre}" ?`)) {
      this.publicationService.deletePublication(this.currentMemberId, pub.id)
        .subscribe(() => {
          this.dataSource.data = this.dataSource.data.filter(p => p.id !== pub.id);
          this.snackBar.open('Publication supprimée', 'Fermer', { duration: 2000 });
        });
    }
  }

}
