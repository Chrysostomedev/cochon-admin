/**
 * data/retraits.ts
 * Retraits statiques — Cochons d'Afrik
 */

export type RetraitStatut = "EN_ATTENTE" | "TRAITÉ" | "REJETÉ";

export type Retrait = {
  id: string;
  reference: string;
  vendeur: string;
  boutique: string;
  montant: number;
  operateur: string;      // ex: "Wave", "Orange Money", "MTN"
  numeroMobile: string;
  statut: RetraitStatut;
  dateDemande: string;
  dateTraitement?: string;
};

export const RETRAITS: Retrait[] = [
  { id: "1", reference: "RET-112", vendeur: "Nadia Kouamé",      boutique: "Chez Tantie Porc",     montant: 95_000,  operateur: "Wave",         numeroMobile: "+225 07 01 23 45", statut: "EN_ATTENTE", dateDemande: "08/07/2026" },
  { id: "2", reference: "RET-111", vendeur: "Bah Karim",         boutique: "Boucherie du Plateau", montant: 48_000,  operateur: "Orange Money",  numeroMobile: "+225 05 44 55 66", statut: "EN_ATTENTE", dateDemande: "08/07/2026" },
  { id: "3", reference: "RET-110", vendeur: "Solange Attié",     boutique: "Porc & Saveur",         montant: 75_000,  operateur: "MTN MoMo",     numeroMobile: "+225 07 77 88 99", statut: "EN_ATTENTE", dateDemande: "07/07/2026" },
  { id: "4", reference: "RET-109", vendeur: "Mamadou Tiéba",     boutique: "Élevage Tiéba & Fils", montant: 75_000,  operateur: "Wave",         numeroMobile: "+225 07 88 99 00", statut: "EN_ATTENTE", dateDemande: "07/07/2026" },
  { id: "5", reference: "RET-108", vendeur: "NOYI Élevage SARL", boutique: "Ferme NOYI Élevage",   montant: 250_000, operateur: "Wave",         numeroMobile: "+225 25 30 11 22", statut: "TRAITÉ",     dateDemande: "05/07/2026", dateTraitement: "06/07/2026" },
  { id: "6", reference: "RET-107", vendeur: "Jean-Pierre Esso",  boutique: "Viande Express",        montant: 30_000,  operateur: "Orange Money",  numeroMobile: "+225 05 99 11 22", statut: "REJETÉ",     dateDemande: "04/07/2026", dateTraitement: "05/07/2026" },
];
