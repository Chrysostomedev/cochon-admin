"use client";

/**
 * components/form/auth/login-form.tsx
 * Formulaire de connexion — 100 % statique, sans service ni librairie externe.
 */

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Eye, EyeOff, Key, Loader2, Mail } from "lucide-react";

export function LoginForm() {
  const router = useRouter();

  const [email,     setEmail]     = useState("");
  const [password,  setPassword]  = useState("");
  const [showPw,    setShowPw]    = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error,     setError]     = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");

    if (!email || !password) {
      setError("Veuillez remplir tous les champs.");
      return;
    }

    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      router.push("/admin/dashboard");
    }, 800);
  }

  return (
    <div className="space-y-5">
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Email */}
        <div className="relative">
          <Mail className="absolute top-1/2 -translate-y-1/2 left-4 h-[16px] w-[16px] text-slate-400 pointer-events-none" />
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Email"
            autoComplete="email"
            disabled={isLoading}
            className="w-full h-11 pl-10 pr-4 border border-slate-200 rounded-xl text-[13px] bg-white
              focus:outline-none focus:border-[#1f7a45] focus:ring-2 focus:ring-[#1f7a45]/10 transition disabled:opacity-60"
          />
        </div>

        {/* Mot de passe */}
        <div className="relative">
          <Key className="absolute top-1/2 -translate-y-1/2 left-4 h-[16px] w-[16px] text-slate-400 pointer-events-none" />
          <input
            type={showPw ? "text" : "password"}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Mot de passe"
            autoComplete="current-password"
            disabled={isLoading}
            className="w-full h-11 pl-10 pr-11 border border-slate-200 rounded-xl text-[13px] bg-white
              focus:outline-none focus:border-[#1f7a45] focus:ring-2 focus:ring-[#1f7a45]/10 transition disabled:opacity-60"
          />
          <button
            type="button"
            tabIndex={-1}
            onClick={() => setShowPw((v) => !v)}
            className="absolute top-1/2 -translate-y-1/2 right-4 text-slate-400 hover:text-slate-600 transition"
          >
            {showPw ? <EyeOff size={15} /> : <Eye size={15} />}
          </button>
        </div>

        {error && (
          <p className="text-[12px] font-semibold text-rose-600 bg-rose-50 border border-rose-200 rounded-xl px-4 py-2.5">
            {error}
          </p>
        )}

        <button
          type="submit"
          disabled={isLoading}
          className="w-full h-11 rounded-xl bg-[#1f7a45] hover:bg-[#14512f] text-white font-bold text-[13px] transition-all flex items-center justify-center gap-2 disabled:opacity-60"
        >
          {isLoading
            ? <><Loader2 size={14} className="animate-spin" />Connexion…</>
            : "Se connecter"}
        </button>
      </form>
    </div>
  );
}
