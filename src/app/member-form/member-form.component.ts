import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { MemberService } from 'src/Services/member.service';
import { ActivatedRoute } from '@angular/router';
import { Member } from 'src/Modeles/Members';


@Component({
  selector: 'app-member-form',
  templateUrl: './member-form.component.html',
  styleUrls: ['./member-form.component.css']
})
export class MemberFormComponent implements OnInit{

  memberForm: FormGroup;
  memberId: number | null = null;
  typeMember: string = 'etudiant';

  constructor(
    private fb: FormBuilder,
    private memberService: MemberService,
    private router: Router,
    private route: ActivatedRoute
  ) {
    this.memberForm = this.fb.group({
      cin: [''],
      nom: [''],
      prenom: [''],
      dateInscription: [''],
      email: [''],
      cv: [''],
      photo: [''],
      password: [''],
      diplome: [''],
      sujet: [''],
      encadrantId: ['']
    });
  }

  ngOnInit() {
  const idParam = this.route.snapshot.paramMap.get('id');

  if (idParam) {
    this.memberId = Number(idParam);

    this.memberService.getMemberById(this.memberId).subscribe(member => {
      this.memberForm.patchValue(member);

      // Détection du type
      if ((member as any).type_mbr) {
        this.typeMember = (member as any).type_mbr;
      }
    });
  }
}

  onSubmit() {
    const formValue = this.memberForm.value;
    if (this.memberId) {
      // UPDATE
      if (this.typeMember === 'etudiant') {
        this.memberService.updateEtudiant(this.memberId, formValue).subscribe(() => this.router.navigate(['/members']));
      } else {
        this.memberService.updateEnseignant(this.memberId, formValue).subscribe(() => this.router.navigate(['/members']));
      }
    } else {
      // CREATE
      if (this.typeMember === 'etudiant') {
        this.memberService.addEtudiant(formValue).subscribe(() => this.router.navigate(['/members']));
      } else {
        this.memberService.addEnseignant(formValue).subscribe(() => this.router.navigate(['/members']));
      }
    }
  }


}
