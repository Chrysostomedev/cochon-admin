/**
 * app/admin/lib/designSystem.ts
 * Helpers de classes Tailwind pour statuts et priorités — Cochons d'Afrik.
 * Couleurs alignées sur le vert profond de la marque.
 */

/** Retourne les classes badge pour un statut donné */
export function getStatusColorClass(status: string): string {
  const map: Record<string, string> = {
    active:    "inline-flex items-center px-2.5 py-1 rounded-full text-[10px] font-black bg-emerald-50 text-emerald-700 border border-emerald-200",
    confirmed: "inline-flex items-center px-2.5 py-1 rounded-full text-[10px] font-black bg-emerald-50 text-emerald-700 border border-emerald-200",
    resolved:  "inline-flex items-center px-2.5 py-1 rounded-full text-[10px] font-black bg-teal-50 text-teal-700 border border-teal-200",
    pending:   "inline-flex items-center px-2.5 py-1 rounded-full text-[10px] font-black bg-amber-50 text-amber-700 border border-amber-200",
    cancelled: "inline-flex items-center px-2.5 py-1 rounded-full text-[10px] font-black bg-slate-100 text-slate-500 border border-slate-200",
    suspended: "inline-flex items-center px-2.5 py-1 rounded-full text-[10px] font-black bg-rose-50 text-rose-600 border border-rose-200",
  };
  return (
    map[status] ??
    "inline-flex items-center px-2.5 py-1 rounded-full text-[10px] font-black bg-slate-100 text-slate-600 border border-slate-200"
  );
}

/** Retourne les classes badge pour une priorité donnée */
export function getPriorityColorClass(priority: string): string {
  const map: Record<string, string> = {
    critical: "inline-flex items-center px-2.5 py-1 rounded-full text-[10px] font-black bg-rose-50 text-rose-600 border border-rose-200",
    high:     "inline-flex items-center px-2.5 py-1 rounded-full text-[10px] font-black bg-orange-50 text-orange-600 border border-orange-200",
    medium:   "inline-flex items-center px-2.5 py-1 rounded-full text-[10px] font-black bg-amber-50 text-amber-700 border border-amber-200",
    low:      "inline-flex items-center px-2.5 py-1 rounded-full text-[10px] font-black bg-slate-100 text-slate-500 border border-slate-200",
  };
  return (
    map[priority] ??
    "inline-flex items-center px-2.5 py-1 rounded-full text-[10px] font-black bg-slate-100 text-slate-600 border border-slate-200"
  );
}
