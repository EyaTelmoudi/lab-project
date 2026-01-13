import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { MemberService } from 'src/Services/member.service';
import { AuthServiceService } from 'src/Services/auth.service.service'; // adapte le chemin


@Component({
  selector: 'app-profile',
  templateUrl: './profile.component.html',
  styleUrls: ['./profile.component.css']
})
export class ProfileComponent implements OnInit{
profileForm: FormGroup;
  member: any;
  selectedFilePreview: string | ArrayBuffer | null = null;

  constructor(
    private fb: FormBuilder,
    private authService: AuthServiceService,
    private memberService: MemberService
  ) {
    this.profileForm = this.fb.group({
      cin: [''],
      nom: [''],
      prenom: [''],
      email: [''],
      password: ['']
    });
  }

  ngOnInit(): void {
    const currentMember = this.authService.getCurrentMember();
    if (!currentMember) {
      alert('Aucun membre connecté !');
      return;
    }

    this.memberService.getMemberById(currentMember.id).subscribe({
      next: member => {
        this.member = member;
        this.profileForm.patchValue({
          cin: member.cin,
          nom: member.nom,
          prenom: member.prenom,
          email: member.email,
          password: ''
        });
        this.selectedFilePreview = member.photo || null;
      },
      error: err => console.error('Erreur récupération membre:', err)
    });
  }

  // ⚡ Sélection de la photo et affichage uniquement côté frontend
  onFileSelected(event: any) {
    const file = event.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      this.selectedFilePreview = reader.result; // stocke le Base64
      this.member.photo = reader.result;       // met à jour le membre local
    };
    reader.readAsDataURL(file);
  }

  // ⚡ Sauvegarde uniquement les champs texte côté backend, photo reste locale
  onSubmit() {
    const formValue = this.profileForm.value;

    Object.keys(formValue).forEach(key => {
      this.member[key] = formValue[key];
    });

    // Appel backend seulement pour les champs texte
    const typeMember = this.member.type_mbr || 'etudiant';
    if (typeMember === 'etudiant') {
      this.memberService.updateEtudiant(this.member.id, this.member).subscribe({
        next: updated => {
          alert('Profil mis à jour (texte uniquement) !');
        },
        error: err => console.error('Erreur update profil:', err)
      });
    } else {
      this.memberService.updateEnseignant(this.member.id, this.member).subscribe({
        next: updated => {
          alert('Profil mis à jour (texte uniquement) !');
        },
        error: err => console.error('Erreur update profil:', err)
      });
    }
  }

}
