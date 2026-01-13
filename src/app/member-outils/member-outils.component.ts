import { Component } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatTableDataSource } from '@angular/material/table';
import { Outil } from 'src/Modeles/Outils';
import { AuthServiceService } from 'src/Services/auth.service.service';
import { OutilService } from 'src/Services/outil.service';

@Component({
  selector: 'app-member-outils',
  templateUrl: './member-outils.component.html',
  styleUrls: ['./member-outils.component.css']
})
export class MemberOutilsComponent {

  displayedColumns: string[] = ['source', 'date', 'actions'];
  dataSource = new MatTableDataSource<Outil>();
  currentMemberId?: number;

  editingOutil: Outil | null = null;

  constructor(
    private outilService: OutilService,
    private authService: AuthServiceService,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit(): void {
    const member = this.authService.getCurrentMember();
    if (member) {
      this.currentMemberId = member.id;
      this.loadOutils();
    }
  }

  loadOutils() {
    if (!this.currentMemberId) return;
    this.outilService.getOutilsByMember(this.currentMemberId)
      .subscribe(data => this.dataSource.data = data);
  }

  // Ajouter un nouvel outil
  startAdd() {
    this.editingOutil = { source: '', date: new Date().toISOString() };
  }

  // Sauvegarder (ajout ou modification)
  saveOutil() {
    if (!this.editingOutil || !this.currentMemberId) return;

    if (this.editingOutil.id) {
      // Modification
      this.outilService.updateOutil(this.editingOutil.id, this.editingOutil)
        .subscribe(updated => {
          const index = this.dataSource.data.findIndex(o => o.id === updated.id);
          if (index !== -1) this.dataSource.data[index] = updated;
          this.dataSource._updateChangeSubscription(); // rafraîchit le tableau
          this.snackBar.open('Outil modifié', 'Fermer', { duration: 2000 });
          this.editingOutil = null;
        });
    } else {
      // Ajout
      this.outilService.addOutilForMember(this.currentMemberId, this.editingOutil)
        .subscribe(outil => {
          this.dataSource.data = [...this.dataSource.data, outil];
          this.snackBar.open('Outil ajouté', 'Fermer', { duration: 2000 });
          this.editingOutil = null;
        });
    }
  }

  cancelEdit() {
    this.editingOutil = null;
  }

  // Éditer un outil
  startEdit(outil: Outil) {
    this.editingOutil = { ...outil };
  }
 


}
