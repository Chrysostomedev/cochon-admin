/**
 * lib/format.data.ts
 * Fonctions de formatage de données — aucune dépendance externe.
 */

/**
 * Formate une date ISO en "jj/mm/aaaa"
 */
export function formatDateShort(iso: string): string {
  if (!iso) return "—";
  const d = new Date(iso);
  if (isNaN(d.getTime())) return iso;
  const dd = String(d.getDate()).padStart(2, "0");
  const mm = String(d.getMonth() + 1).padStart(2, "0");
  const yyyy = d.getFullYear();
  return `${dd}/${mm}/${yyyy}`;
}

/**
 * Formate une date ISO en "jj MMM aaaa" (fr)
 */
export function formatDateFR(iso: string): string {
  if (!iso) return "—";
  const d = new Date(iso);
  if (isNaN(d.getTime())) return iso;
  return d.toLocaleDateString("fr-FR", { day: "2-digit", month: "short", year: "numeric" });
}

/**
 * Formate une date ISO en "jj/mm/aaaa à hh:mm"
 */
export function formatDatetime(iso: string): string {
  if (!iso) return "—";
  const d = new Date(iso);
  if (isNaN(d.getTime())) return iso;
  const date = d.toLocaleDateString("fr-FR", { day: "2-digit", month: "2-digit", year: "numeric" });
  const time = d.toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit" });
  return `${date} à ${time}`;
}

/**
 * Formate un montant en "X XXX F"
 */
export function formatMontant(value: number): string {
  if (value === 0) return "0 F";
  return value.toLocaleString("fr-FR") + " F";
}
