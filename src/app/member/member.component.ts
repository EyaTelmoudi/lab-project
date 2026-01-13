import { Component, OnInit, ViewChild } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { Member } from 'src/Modeles/Members';
import { MatTable } from '@angular/material/table';
import { MemberService } from 'src/Services/member.service';
import { ConfirmDialogComponent } from '../confirm-dialog/confirm-dialog.component';
import { Router } from '@angular/router';

@Component({
  selector: 'app-member',
  templateUrl: './member.component.html',
  styleUrls: ['./member.component.css']
})
export class MemberComponent implements OnInit {
dataSource: Member[] = [];
  displayedColumns: string[] = [
    'id', 'cin', 'nom', 'prenom', 'dateInscription', 'photo', 'cv', 'actions'
  ];

  @ViewChild(MatTable) table!: MatTable<any>;

  constructor(
    private memberService: MemberService,
    private dialog: MatDialog,
    private router: Router
  ) {}

  ngOnInit() {
    this.fetchMembers();
  }

  fetchMembers() {
    // ❌ GetAllMembers → ✅ getAllMembers
    this.memberService.getAllMembers().subscribe({
      next: (data: Member[]) => {   // Ajout type explicite
        console.log('Backend members:', data);
        this.dataSource = data;
      },
      error: (err: any) => console.error('Erreur lors de la récupération des membres:', err) // type explicite
    });
  }

  deleteMember(id: number) {
    const dialogRef = this.dialog.open(ConfirmDialogComponent, {
      width: '400px',
      height: '200px',
      data: { message: 'Voulez-vous vraiment supprimer ce membre ?' }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result === true) {
        // ❌ deleteMember attend un number
        this.memberService.deleteMember(id).subscribe(() => {
          this.fetchMembers();
        });
      }
    });
  }

  editMember(id: number) {
    // Redirection vers le formulaire d'édition
    this.router.navigate(['/members/edit',id]);
    console.log('Modifier le membre avec ID :', id);
  }
}
