"use client";

/**
 * app/login/page.tsx
 * Page de connexion — Cochons d'Afrik Admin
 * 100 % statique : pas de service, pas d'API.
 * Redirige vers /admin/dashboard en cas de soumission (simulation).
 */

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Eye, EyeOff, Key, Mail, Loader2 } from "lucide-react";

export default function LoginPage() {
  const router = useRouter();

  const [email,     setEmail]     = useState("");
  const [password,  setPassword]  = useState("");
  const [showPw,    setShowPw]    = useState(false);
  const [loading,   setLoading]   = useState(false);
  const [error,     setError]     = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");

    if (!email || !password) {
      setError("Veuillez remplir tous les champs.");
      return;
    }

    // Simulation login statique
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      router.push("/admin/dashboard");
    }, 800);
  }

  return (
    <div
      className="min-h-screen flex"
      style={{ backgroundColor: "var(--bg-canvas)" }}
    >
      {/* Panneau gauche — branding */}
      <div
        className="hidden lg:flex lg:w-[42%] flex-col justify-between p-12"
        style={{ backgroundColor: "var(--sidebar-bg)" }}
      >
        {/* Logo */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center text-2xl select-none">
            🐷
          </div>
          <div>
            <p className="font-black text-white text-[15px] leading-tight">Cochons d&apos;Afrik</p>
            <p className="text-[11px] text-white/40 font-medium">Espace Administration</p>
          </div>
        </div>

        {/* Tagline */}
        <div className="space-y-4">
          <h1 className="text-4xl font-black text-white leading-tight tracking-tight">
            Gérez votre<br />marketplace<br />avec précision.
          </h1>
          <p className="text-white/50 text-[14px] leading-relaxed max-w-sm">
            Pilotage des commandes, gestion des vendeurs, suivi des litiges et des retraits — tout en un seul endroit.
          </p>
        </div>

        {/* Stats déco */}
        <div className="grid grid-cols-3 gap-3">
          {[
            { value: "4,8M F",  label: "Volume / mois" },
            { value: "9",       label: "Vendeurs actifs" },
            { value: "3%",      label: "Commission" },
          ].map((s) => (
            <div key={s.label} className="bg-white/8 rounded-xl p-4 border border-white/10">
              <p className="text-[1.4rem] font-black text-white leading-none">{s.value}</p>
              <p className="text-[10px] text-white/40 font-medium mt-1">{s.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Panneau droit — formulaire */}
      <div className="flex-1 flex items-center justify-center px-6 py-12">
        <div className="w-full max-w-[400px] space-y-8">
          {/* Header mobile */}
          <div className="lg:hidden flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg flex items-center justify-center text-xl select-none" style={{ backgroundColor: "var(--sidebar-bg)" }}>
              🐷
            </div>
            <p className="font-black text-slate-900 text-[14px]">Cochons d&apos;Afrik</p>
          </div>

          <div>
            <h2 className="text-2xl font-black text-slate-900 tracking-tight">
              Connexion
            </h2>
            <p className="text-slate-500 text-sm mt-1">
              Accédez au back-office d&apos;administration.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Email */}
            <div className="space-y-1.5">
              <label className="text-[12px] font-black text-slate-700 tracking-wide uppercase">
                Email
              </label>
              <div className="relative">
                <Mail
                  size={15}
                  className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
                />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@cochonsdafrik.ci"
                  autoComplete="email"
                  disabled={loading}
                  className="w-full h-11 pl-10 pr-4 bg-white border border-slate-200 rounded-xl text-[13px] text-slate-900 placeholder:text-slate-400
                    focus:outline-none focus:border-[#1f7a45] focus:ring-2 focus:ring-[#1f7a45]/10 transition disabled:opacity-60"
                />
              </div>
            </div>

            {/* Mot de passe */}
            <div className="space-y-1.5">
              <label className="text-[12px] font-black text-slate-700 tracking-wide uppercase">
                Mot de passe
              </label>
              <div className="relative">
                <Key
                  size={15}
                  className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
                />
                <input
                  type={showPw ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  autoComplete="current-password"
                  disabled={loading}
                  className="w-full h-11 pl-10 pr-11 bg-white border border-slate-200 rounded-xl text-[13px] text-slate-900 placeholder:text-slate-400
                    focus:outline-none focus:border-[#1f7a45] focus:ring-2 focus:ring-[#1f7a45]/10 transition disabled:opacity-60"
                />
                <button
                  type="button"
                  tabIndex={-1}
                  onClick={() => setShowPw((v) => !v)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition"
                >
                  {showPw ? <EyeOff size={15} /> : <Eye size={15} />}
                </button>
              </div>
            </div>

            {/* Erreur */}
            {error && (
              <p className="text-[12px] font-semibold text-rose-600 bg-rose-50 border border-rose-200 rounded-xl px-4 py-2.5">
                {error}
              </p>
            )}

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="w-full h-11 rounded-xl font-bold text-[13px] text-white transition-all disabled:opacity-60
                flex items-center justify-center gap-2"
              style={{ backgroundColor: "var(--brand-700)" }}
            >
              {loading ? (
                <>
                  <Loader2 size={15} className="animate-spin" />
                  Connexion…
                </>
              ) : (
                "Se connecter"
              )}
            </button>
          </form>

          <p className="text-center text-[11px] text-slate-400">
            Cochons d&apos;Afrik — Back-office NOYI · v1.0
          </p>
        </div>
      </div>
    </div>
  );
}
