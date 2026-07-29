/**
 * data/commission.ts
 * Configuration des commissions et historique — Cochons d'Afrik
 */

export type CommissionRule = {
  id: string;
  type: "B2C" | "B2B" | "GLOBAL";
  taux: number;        // en %
  seuilMin?: number;   // montant minimum de commande (optionnel)
  seuilMax?: number;
  actif: boolean;
};

export const COMMISSION_RULES: CommissionRule[] = [
  { id: "1", type: "GLOBAL", taux: 3,   actif: true  },
  { id: "2", type: "B2B",    taux: 2.5, seuilMin: 100_000, actif: false },
];

export type CommissionHistorique = {
  id: string;
  mois: string;
  volumeTotal: number;
  commissionsPerçues: number;
  nbCommandes: number;
};

export const COMMISSION_HISTORIQUE: CommissionHistorique[] = [
  { id: "1", mois: "Juillet 2026",  volumeTotal: 4_862_500, commissionsPerçues: 145_875, nbCommandes: 98  },
  { id: "2", mois: "Juin 2026",     volumeTotal: 4_120_000, commissionsPerçues: 123_600, nbCommandes: 84  },
  { id: "3", mois: "Mai 2026",      volumeTotal: 3_750_000, commissionsPerçues: 112_500, nbCommandes: 77  },
  { id: "4", mois: "Avril 2026",    volumeTotal: 3_280_000, commissionsPerçues: 98_400,  nbCommandes: 65  },
  { id: "5", mois: "Mars 2026",     volumeTotal: 2_900_000, commissionsPerçues: 87_000,  nbCommandes: 59  },
  { id: "6", mois: "Février 2026",  volumeTotal: 2_450_000, commissionsPerçues: 73_500,  nbCommandes: 48  },
];
