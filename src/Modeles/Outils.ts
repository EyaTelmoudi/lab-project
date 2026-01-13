export interface Outil {
  id?: number;
  source: string;     // correspond au nom de l'outil
  date: string;       // date de création ou ajout
  memberId?: number;  // id du membre lié
}
