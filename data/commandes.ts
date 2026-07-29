/**
 * data/commandes.ts
 * Données statiques des commandes — Cochons d'Afrik
 */

import type { OrderStatus, OrderType } from "./dashboard";

export type Commande = {
  id: string;
  reference: string;
  type: OrderType;
  acheteur: string;
  boutique: string;
  montant: number;
  commission: number;
  statut: OrderStatus;
  date: string;
  ville: string;
};

export const COMMANDES: Commande[] = [
  { id: "1",  reference: "CDA-1043", type: "B2C", acheteur: "Awa K.",           boutique: "Chez Tantie Porc",       montant: 8_000,   commission: 240,   statut: "EN_LIVRAISON", date: "08/07/2026", ville: "Abidjan"    },
  { id: "2",  reference: "B2B-208",  type: "B2B", acheteur: "Chez Tantie Porc", boutique: "Ferme NOYI Élevage",     montant: 82_500,  commission: 2_475, statut: "PAYÉE",        date: "08/07/2026", ville: "Yamoussoukro"},
  { id: "3",  reference: "CDA-1042", type: "B2C", acheteur: "Moussa D.",         boutique: "Boucherie du Plateau",   montant: 12_000,  commission: 360,   statut: "EN_ATTENTE",   date: "07/07/2026", ville: "Abidjan"    },
  { id: "4",  reference: "B2B-207",  type: "B2B", acheteur: "RestoCitronnelle",  boutique: "Élevage Tiéba & Fils",   montant: 145_000, commission: 4_350, statut: "LITIGE",       date: "07/07/2026", ville: "Bouaké"     },
  { id: "5",  reference: "CDA-1041", type: "B2C", acheteur: "Fatou B.",          boutique: "Chez Tantie Porc",       montant: 6_500,   commission: 195,   statut: "VALIDÉE",      date: "06/07/2026", ville: "Abidjan"    },
  { id: "6",  reference: "CDA-1040", type: "B2C", acheteur: "Konan Y.",          boutique: "Porc & Saveur",          montant: 9_200,   commission: 276,   statut: "PAYÉE",        date: "06/07/2026", ville: "San Pedro"  },
  { id: "7",  reference: "B2B-206",  type: "B2B", acheteur: "HotelIvoire",       boutique: "Ferme NOYI Élevage",     montant: 320_000, commission: 9_600, statut: "EN_LIVRAISON", date: "05/07/2026", ville: "Abidjan"    },
  { id: "8",  reference: "CDA-1039", type: "B2C", acheteur: "Aminata S.",        boutique: "Boucherie du Plateau",   montant: 4_000,   commission: 120,   statut: "ANNULÉE",      date: "05/07/2026", ville: "Abidjan"    },
  { id: "9",  reference: "CDA-1038", type: "B2C", acheteur: "David T.",          boutique: "Porc & Saveur",          montant: 15_500,  commission: 465,   statut: "VALIDÉE",      date: "04/07/2026", ville: "Bouaké"     },
  { id: "10", reference: "B2B-205",  type: "B2B", acheteur: "MaquillaGeste",     boutique: "Élevage Tiéba & Fils",   montant: 88_000,  commission: 2_640, statut: "PAYÉE",        date: "04/07/2026", ville: "Yamoussoukro"},
];
