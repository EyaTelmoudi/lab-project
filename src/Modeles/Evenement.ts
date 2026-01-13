export interface Evenement {
  id?: number;
  titre: string;
  date: string; // format ISO
  lieu: string;
  organisateurIds?: number[];
}