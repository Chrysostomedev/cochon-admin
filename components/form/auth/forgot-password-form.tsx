"use client";

import { useState } from "react";
import { Loader2, Mail } from "lucide-react";

interface Props {
  onSuccess: (email: string) => void;
}

export function ForgotPasswordForm({ onSuccess }: Props) {
  const [email,     setEmail]     = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error,     setError]     = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    if (!email || !email.includes("@")) {
      setError("Veuillez saisir un email valide.");
      return;
    }
    setIsLoading(true);
    // Simulation statique
    setTimeout(() => {
      setIsLoading(false);
      onSuccess(email);
    }, 800);
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="relative">
        <Mail className="absolute top-1/2 -translate-y-1/2 left-4 h-[16px] w-[16px] text-slate-400 pointer-events-none" />
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Votre adresse email"
          disabled={isLoading}
          className="w-full h-11 pl-10 pr-4 border border-slate-200 rounded-xl text-[13px] bg-white
            focus:outline-none focus:border-[#1f7a45] focus:ring-2 focus:ring-[#1f7a45]/10 transition disabled:opacity-60"
        />
      </div>

      {error && (
        <p className="text-[12px] text-rose-600 bg-rose-50 border border-rose-200 rounded-xl px-4 py-2.5">{error}</p>
      )}

      <button
        type="submit"
        disabled={isLoading}
        className="w-full h-11 rounded-xl bg-[#1f7a45] hover:bg-[#14512f] text-white font-bold text-[13px] transition flex items-center justify-center gap-2 disabled:opacity-60"
      >
        {isLoading ? <><Loader2 size={14} className="animate-spin" />Envoi…</> : "Envoyer le code"}
      </button>
    </form>
  );
}
