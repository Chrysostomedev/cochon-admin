/**
 * data/litiges.ts
 * Litiges statiques — Cochons d'Afrik
 */

export type LitigeStatut = "OUVERT" | "EN_COURS" | "RÉSOLU" | "ANNULÉ";
export type LitigeCause  = "NON_LIVRAISON" | "QUALITÉ" | "QUANTITÉ" | "PAIEMENT" | "AUTRE";

export type Litige = {
  id: string;
  reference: string;
  commandeRef: string;
  ouvertPar: string;        // acheteur ou vendeur
  contre: string;           // vendeur ou acheteur
  montantGelé: number;
  cause: LitigeCause;
  statut: LitigeStatut;
  dateOuverture: string;
  description: string;
};

export const LITIGES: Litige[] = [
  {
    id: "1",
    reference: "LIT-045",
    commandeRef: "B2B-207",
    ouvertPar: "RestoCitronnelle",
    contre: "Élevage Tiéba & Fils",
    montantGelé: 36_500,
    cause: "QUALITÉ",
    statut: "OUVERT",
    dateOuverture: "07/07/2026",
    description: "Marchandise reçue non conforme — poids inférieur à la commande de 15 kg.",
  },
  {
    id: "2",
    reference: "LIT-044",
    commandeRef: "CDA-1035",
    ouvertPar: "Moussa D.",
    contre: "Chez Tantie Porc",
    montantGelé: 10_000,
    cause: "NON_LIVRAISON",
    statut: "OUVERT",
    dateOuverture: "06/07/2026",
    description: "Commande non livrée 48h après confirmation de paiement.",
  },
  {
    id: "3",
    reference: "LIT-043",
    commandeRef: "CDA-1028",
    ouvertPar: "Fatou B.",
    contre: "Boucherie du Plateau",
    montantGelé: 0,
    cause: "QUALITÉ",
    statut: "RÉSOLU",
    dateOuverture: "01/07/2026",
    description: "Produit avarié — remboursement partiel accordé.",
  },
  {
    id: "4",
    reference: "LIT-042",
    commandeRef: "B2B-195",
    ouvertPar: "HotelIvoire",
    contre: "Ferme NOYI Élevage",
    montantGelé: 0,
    cause: "QUANTITÉ",
    statut: "RÉSOLU",
    dateOuverture: "20/06/2026",
    description: "Livraison incomplète — 3 carcasses manquantes sur 20 commandées. Livraison complémentaire effectuée.",
  },
];
