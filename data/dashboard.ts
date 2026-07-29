/**
 * data/dashboard.ts
 * Données statiques du tableau de bord — Cochons d'Afrik
 * 100 % statique, aucune API.
 */

export const KPI_CARDS = [
  {
    id: "volume",
    label: "VOLUME D'AFFAIRES (MOIS)",
    value: 4_862_500,
    currency: "F",
    delta: "+18% vs juin",
    trend: "up" as const,
    accentColor: "#14512f",
    href: "/admin/commandes",
  },
  {
    id: "commissions",
    label: "COMMISSIONS PERÇUES (3%)",
    value: 145_875,
    currency: "F",
    delta: "+18%",
    trend: "up" as const,
    accentColor: "#14512f",
    href: "/admin/commission",
  },
  {
    id: "commandes",
    label: "COMMANDES EN COURS",
    value: 27,
    currency: null,
    subLabel: "14 B2C · 13 B2B",
    trend: "up" as const,
    accentColor: "#14512f",
    href: "/admin/commandes",
  },
  {
    id: "sequestre",
    label: "SÉQUESTRE ACTIF",
    value: 612_300,
    currency: "F",
    delta: "2 litiges gelés",
    trend: "down" as const,
    accentColor: "#dc2626",
    href: "/admin/sequestre",
  },
] as const;

export type WeeklyPoint = {
  day: string;
  b2c: number;
  b2b: number;
};

export const WEEKLY_VOLUME: WeeklyPoint[] = [
  { day: "Jeu", b2c: 480, b2b: 320 },
  { day: "Ven", b2c: 620, b2b: 410 },
  { day: "Sam", b2c: 910, b2b: 280 },
  { day: "Dim", b2c: 780, b2b: 150 },
  { day: "Lun", b2c: 390, b2b: 530 },
  { day: "Mar", b2c: 440, b2b: 620 },
  { day: "Mer", b2c: 360, b2b: 490 },
];

export type PendingAction = {
  id: string;
  icon: "user" | "litige" | "retrait" | "clock";
  label: string;
  ctaLabel: string;
  ctaVariant: "primary" | "warning" | "neutral";
  href: string;
};

export const PENDING_ACTIONS: PendingAction[] = [
  {
    id: "comptes",
    icon: "user",
    label: "3 comptes à valider",
    ctaLabel: "Traiter",
    ctaVariant: "primary",
    href: "/admin/vendeurs",
  },
  {
    id: "litiges",
    icon: "litige",
    label: "2 litiges ouverts (46 500 F gelés)",
    ctaLabel: "Trancher",
    ctaVariant: "warning",
    href: "/admin/litiges",
  },
  {
    id: "retraits",
    icon: "retrait",
    label: "4 retraits à traiter (293 000 F)",
    ctaLabel: "Voir",
    ctaVariant: "neutral",
    href: "/admin/retraits",
  },
  {
    id: "liberations",
    icon: "clock",
    label: "6 libérations auto prévues sous 24 h",
    ctaLabel: "Détail",
    ctaVariant: "neutral",
    href: "/admin/sequestre",
  },
];

export type OrderStatus =
  | "EN_LIVRAISON"
  | "PAYÉE"
  | "EN_ATTENTE"
  | "LITIGE"
  | "ANNULÉE"
  | "VALIDÉE";

export type OrderType = "B2C" | "B2B";

export type RecentOrder = {
  id: string;
  reference: string;
  type: OrderType;
  acheteur: string;
  boutique: string;
  montant: number;
  commission: number;
  statut: OrderStatus;
};

export const RECENT_ORDERS: RecentOrder[] = [
  {
    id: "1",
    reference: "CDA-1043",
    type: "B2C",
    acheteur: "Awa K.",
    boutique: "Chez Tantie Porc",
    montant: 8_000,
    commission: 240,
    statut: "EN_LIVRAISON",
  },
  {
    id: "2",
    reference: "B2B-208",
    type: "B2B",
    acheteur: "Chez Tantie Porc",
    boutique: "Ferme NOYI Élevage",
    montant: 82_500,
    commission: 2_475,
    statut: "PAYÉE",
  },
  {
    id: "3",
    reference: "CDA-1042",
    type: "B2C",
    acheteur: "Moussa D.",
    boutique: "Boucherie du Plateau",
    montant: 12_000,
    commission: 360,
    statut: "EN_ATTENTE",
  },
  {
    id: "4",
    reference: "B2B-207",
    type: "B2B",
    acheteur: "RestoCitronnelle",
    boutique: "Élevage Tiéba & Fils",
    montant: 145_000,
    commission: 4_350,
    statut: "LITIGE",
  },
  {
    id: "5",
    reference: "CDA-1041",
    type: "B2C",
    acheteur: "Fatou B.",
    boutique: "Chez Tantie Porc",
    montant: 6_500,
    commission: 195,
    statut: "VALIDÉE",
  },
];
