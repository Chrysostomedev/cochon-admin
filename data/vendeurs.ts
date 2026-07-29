/**
 * data/vendeurs.ts
 * Vendeurs & Grossistes statiques — Cochons d'Afrik
 */

export type VendeurStatut = "ACTIF" | "EN_ATTENTE" | "SUSPENDU";
export type VendeurType   = "VENDEUR" | "GROSSISTE";

export type Vendeur = {
  id: string;
  nom: string;
  type: VendeurType;
  boutique: string;
  ville: string;
  telephone: string;
  email: string;
  statut: VendeurStatut;
  commandes: number;
  volumeMois: number;
  dateInscription: string;
};

export const VENDEURS: Vendeur[] = [
  { id: "1", nom: "Nadia Kouamé",      type: "VENDEUR",   boutique: "Chez Tantie Porc",     ville: "Abidjan",     telephone: "+225 07 01 23 45", email: "nadia@tantieporc.ci",   statut: "ACTIF",      commandes: 142, volumeMois: 1_240_000, dateInscription: "12/01/2025" },
  { id: "2", nom: "NOYI Élevage SARL", type: "GROSSISTE", boutique: "Ferme NOYI Élevage",   ville: "Yamoussoukro",telephone: "+225 25 30 11 22", email: "noyi@noyielevage.ci",   statut: "ACTIF",      commandes: 38,  volumeMois: 3_820_000, dateInscription: "05/03/2024" },
  { id: "3", nom: "Mamadou Tiéba",     type: "GROSSISTE", boutique: "Élevage Tiéba & Fils", ville: "Bouaké",      telephone: "+225 07 88 99 00", email: "tieba@elevagetieba.ci", statut: "ACTIF",      commandes: 24,  volumeMois: 2_150_000, dateInscription: "20/06/2024" },
  { id: "4", nom: "Bah Karim",         type: "VENDEUR",   boutique: "Boucherie du Plateau", ville: "Abidjan",     telephone: "+225 05 44 55 66", email: "karim@boucherie.ci",    statut: "ACTIF",      commandes: 89,  volumeMois: 680_000,   dateInscription: "01/09/2024" },
  { id: "5", nom: "Solange Attié",     type: "VENDEUR",   boutique: "Porc & Saveur",         ville: "San Pedro",   telephone: "+225 07 77 88 99", email: "solange@porcsaveur.ci", statut: "ACTIF",      commandes: 57,  volumeMois: 490_000,   dateInscription: "14/11/2024" },
  { id: "6", nom: "Ibrahim Coulibaly", type: "VENDEUR",   boutique: "Ferme Coulibaly",       ville: "Korhogo",     telephone: "+225 05 12 34 56", email: "ibrahim@fermecoul.ci",  statut: "EN_ATTENTE", commandes: 0,   volumeMois: 0,         dateInscription: "03/07/2026" },
  { id: "7", nom: "Christelle Boni",  type: "VENDEUR",   boutique: "Porc Market CI",        ville: "Abidjan",     telephone: "+225 07 56 78 90", email: "christelle@porkci.ci",  statut: "EN_ATTENTE", commandes: 0,   volumeMois: 0,         dateInscription: "05/07/2026" },
  { id: "8", nom: "Agri-Porc SARL",   type: "GROSSISTE", boutique: "Agri-Porc Distribution",ville: "Abidjan",     telephone: "+225 25 20 33 44", email: "admin@agriporc.ci",     statut: "EN_ATTENTE", commandes: 0,   volumeMois: 0,         dateInscription: "06/07/2026" },
  { id: "9", nom: "Jean-Pierre Esso",  type: "VENDEUR",   boutique: "Viande Express",        ville: "Daloa",       telephone: "+225 05 99 11 22", email: "jp@viandeexpress.ci",   statut: "SUSPENDU",   commandes: 12,  volumeMois: 0,         dateInscription: "10/02/2025" },
];
