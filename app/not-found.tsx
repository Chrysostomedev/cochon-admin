import Link from "next/link";

/**
 * app/not-found.tsx
 * Page 404 — Cochons d'Afrik Admin
 */
export default function NotFound() {
  return (
    <div
      className="min-h-screen flex flex-col items-center justify-center px-6 text-center"
      style={{ backgroundColor: "var(--bg-canvas)" }}
    >
      {/* Code */}
      <div
        className="text-[7rem] font-black leading-none tracking-tighter select-none"
        style={{ color: "var(--brand-200)" }}
      >
        404
      </div>

      {/* Emoji */}
      <div className="text-5xl my-4 select-none">🐷</div>

      {/* Texte */}
      <h1 className="text-xl font-black text-slate-900 tracking-tight">
        Page introuvable
      </h1>
      <p className="text-slate-500 text-sm mt-2 max-w-xs leading-relaxed">
        Cette page n&apos;existe pas ou a été déplacée. Retournez au tableau de bord.
      </p>

      {/* CTA */}
      <div className="flex items-center gap-3 mt-8">
        <Link
          href="/admin/dashboard"
          className="px-5 py-2.5 rounded-xl text-[13px] font-black text-white transition-all hover:opacity-90"
          style={{ backgroundColor: "var(--brand-700)" }}
        >
          Tableau de bord
        </Link>
        <Link
          href="javascript:history.back()"
          className="px-5 py-2.5 rounded-xl text-[13px] font-bold text-slate-700 bg-white border border-slate-200 hover:bg-slate-50 transition-all"
        >
          Retour
        </Link>
      </div>
    </div>
  );
}
