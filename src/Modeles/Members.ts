export interface Member {
  id: number;           // number car ton backend Spring Boot renvoie un long
  cin?: string;
  nom?: string;
  prenom?: string;
  email?: string;
  password?: string;
  type_mbr?: string;
  dateInscription?: string;
  grade?: string;

  // Pour Firebase Storage ou fichiers
  photoFileName?: string;
  cvFileName?: string;
  photo?: string;
  cv?: string;

  diplome?: string;
  sujet?: string;
  encadrant?: any;
  pubs?: any[];
  dateNaissance?: string;
}
