export interface Publication {
  id?: number;
  titre: string;
  description: string;
  type: string;  // article, livre, poster, etc.
  datePublication: string;
  auteurId?: number;
  fichier?: string;
  lien?: string; 
}