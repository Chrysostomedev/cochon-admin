"use client";

import { useState } from "react";
import { Eye, EyeOff, Key, Loader2 } from "lucide-react";
import { useRouter } from "next/navigation";

interface Props {
  email:      string;
  resetToken: string;
}

export function ResetPasswordForm({ email: _email, resetToken: _token }: Props) {
  const router = useRouter();

  const [newPw,     setNewPw]     = useState("");
  const [confirm,   setConfirm]   = useState("");
  const [showNew,   setShowNew]   = useState(false);
  const [showConf,  setShowConf]  = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error,     setError]     = useState("");

  function validate(): string | null {
    if (newPw.length < 8) return "Au moins 8 caractères.";
    if (newPw !== confirm) return "Les mots de passe ne correspondent pas.";
    return null;
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const err = validate();
    if (err) { setError(err); return; }
    setError("");
    setIsLoading(true);
    // Simulation statique
    setTimeout(() => {
      setIsLoading(false);
      router.push("/login");
    }, 800);
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {/* Nouveau mot de passe */}
      <div className="space-y-1.5">
        <label className="text-[12px] font-black text-slate-700 uppercase tracking-wide">Nouveau mot de passe</label>
        <div className="relative">
          <Key size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
          <input
            type={showNew ? "text" : "password"}
            value={newPw}
            onChange={(e) => setNewPw(e.target.value)}
            placeholder="Nouveau mot de passe"
            disabled={isLoading}
            className="w-full h-11 pl-10 pr-11 border border-slate-200 rounded-xl text-[13px] bg-white
              focus:outline-none focus:border-[#1f7a45] focus:ring-2 focus:ring-[#1f7a45]/10 transition disabled:opacity-60"
          />
          <button type="button" tabIndex={-1} onClick={() => setShowNew((v) => !v)}
            className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition">
            {showNew ? <EyeOff size={15} /> : <Eye size={15} />}
          </button>
        </div>
      </div>

      {/* Confirmation */}
      <div className="space-y-1.5">
        <label className="text-[12px] font-black text-slate-700 uppercase tracking-wide">Confirmer</label>
        <div className="relative">
          <Key size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
          <input
            type={showConf ? "text" : "password"}
            value={confirm}
            onChange={(e) => setConfirm(e.target.value)}
            placeholder="Confirmer le mot de passe"
            disabled={isLoading}
            className="w-full h-11 pl-10 pr-11 border border-slate-200 rounded-xl text-[13px] bg-white
              focus:outline-none focus:border-[#1f7a45] focus:ring-2 focus:ring-[#1f7a45]/10 transition disabled:opacity-60"
          />
          <button type="button" tabIndex={-1} onClick={() => setShowConf((v) => !v)}
            className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition">
            {showConf ? <EyeOff size={15} /> : <Eye size={15} />}
          </button>
        </div>
      </div>

      <p className="text-[11px] text-slate-400">8 caractères minimum.</p>

      {error && (
        <p className="text-[12px] font-semibold text-rose-600 bg-rose-50 border border-rose-200 rounded-xl px-4 py-2.5">{error}</p>
      )}

      <button
        type="submit"
        disabled={isLoading}
        className="w-full h-11 rounded-xl bg-[#1f7a45] hover:bg-[#14512f] text-white font-bold text-[13px] transition flex items-center justify-center gap-2 disabled:opacity-60"
      >
        {isLoading ? <><Loader2 size={14} className="animate-spin" />Réinitialisation…</> : "Réinitialiser le mot de passe"}
      </button>
    </form>
  );
}
