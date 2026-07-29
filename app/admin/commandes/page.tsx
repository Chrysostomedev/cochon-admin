"use client";

import { useState, useMemo } from "react";
import Navbar from "@/components/layouts/navbar";
import { COMMANDES, type Commande } from "@/data/commandes";
import type { OrderStatus, OrderType } from "@/data/dashboard";
import { Search, Download } from "lucide-react";

// ── Badges ────────────────────────────────────────────────────────────────────
const STATUS_CFG: Record<OrderStatus, { label: string; bg: string; text: string }> = {
  EN_LIVRAISON: { label: "En livraison", bg: "bg-blue-50",    text: "text-blue-600"    },
  PAYÉE:        { label: "Payée",         bg: "bg-emerald-50", text: "text-emerald-700" },
  EN_ATTENTE:   { label: "En attente",    bg: "bg-amber-50",   text: "text-amber-700"   },
  LITIGE:       { label: "Litige",        bg: "bg-rose-50",    text: "text-rose-600"    },
  ANNULÉE:      { label: "Annulée",       bg: "bg-slate-100",  text: "text-slate-500"   },
  VALIDÉE:      { label: "Validée",       bg: "bg-teal-50",    text: "text-teal-700"    },
};

const TYPE_CFG: Record<OrderType, { bg: string; text: string }> = {
  B2C: { bg: "bg-[#e6f4e9]", text: "text-[#14512f]" },
  B2B: { bg: "bg-amber-50",  text: "text-amber-700"  },
};

function formatF(n: number): string {
  return n.toLocaleString("fr-FR") + " F";
}

const ALL_STATUTS: OrderStatus[] = ["EN_LIVRAISON", "PAYÉE", "EN_ATTENTE", "LITIGE", "ANNULÉE", "VALIDÉE"];
const ALL_TYPES:   OrderType[]   = ["B2C", "B2B"];

export default function CommandesPage() {
  const [search,   setSearch]   = useState("");
  const [statut,   setStatut]   = useState<OrderStatus | "">("");
  const [type,     setType]     = useState<OrderType | "">("");

  const filtered = useMemo(() => {
    return COMMANDES.filter((c) => {
      const q = search.toLowerCase();
      const matchSearch =
        !q ||
        c.reference.toLowerCase().includes(q) ||
        c.acheteur.toLowerCase().includes(q)  ||
        c.boutique.toLowerCase().includes(q)  ||
        c.ville.toLowerCase().includes(q);
      const matchStatut = !statut || c.statut === statut;
      const matchType   = !type   || c.type   === type;
      return matchSearch && matchStatut && matchType;
    });
  }, [search, statut, type]);

  const totalVolume     = filtered.reduce((s, c) => s + c.montant, 0);
  const totalCommission = filtered.reduce((s, c) => s + c.commission, 0);

  return (
    <>
      <Navbar
        title="Commandes"
        subtitle={`${COMMANDES.length} commandes au total`}
        actions={[{ label: "Export CSV", icon: Download, variant: "secondary" }]}
      />

      <main className="flex-1 px-5 pt-[73px] pb-8 space-y-4" style={{ backgroundColor: "var(--bg-canvas)" }}>

        {/* Filtres */}
        <div className="flex flex-wrap items-center gap-3 bg-white rounded-xl border border-slate-200 shadow-sm px-4 py-3">
          {/* Recherche */}
          <div className="relative flex-1 min-w-[200px] max-w-sm">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Référence, acheteur, boutique…"
              className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-[12px] placeholder:text-slate-400 focus:outline-none focus:border-[#1f7a45] transition"
            />
          </div>

          {/* Filtre statut */}
          <select
            value={statut}
            onChange={(e) => setStatut(e.target.value as OrderStatus | "")}
            className="px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-[12px] text-slate-700 focus:outline-none focus:border-[#1f7a45] transition"
          >
            <option value="">Tous les statuts</option>
            {ALL_STATUTS.map((s) => (
              <option key={s} value={s}>{STATUS_CFG[s].label}</option>
            ))}
          </select>

          {/* Filtre type */}
          <select
            value={type}
            onChange={(e) => setType(e.target.value as OrderType | "")}
            className="px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-[12px] text-slate-700 focus:outline-none focus:border-[#1f7a45] transition"
          >
            <option value="">B2C + B2B</option>
            {ALL_TYPES.map((t) => (
              <option key={t} value={t}>{t}</option>
            ))}
          </select>

          {/* Résumé */}
          <div className="ml-auto flex items-center gap-4 text-[11px] font-semibold text-slate-500">
            <span>{filtered.length} résultats</span>
            <span>Vol. <strong className="text-slate-900">{formatF(totalVolume)}</strong></span>
            <span>Com. <strong className="text-[#1f7a45]">{formatF(totalCommission)}</strong></span>
          </div>
        </div>

        {/* Table */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-100">
                  {["Référence","Type","Date","Acheteur","Boutique","Ville","Montant","Commission","Statut"].map((h) => (
                    <th key={h} className="px-4 py-2.5 text-left text-[10px] font-black text-slate-500 uppercase tracking-wider whitespace-nowrap first:pl-5">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {filtered.length === 0 ? (
                  <tr>
                    <td colSpan={9} className="py-12 text-center text-slate-400 text-sm italic">
                      Aucune commande correspondante
                    </td>
                  </tr>
                ) : (
                  filtered.map((c) => {
                    const sc = STATUS_CFG[c.statut];
                    const tc = TYPE_CFG[c.type];
                    return (
                      <tr key={c.id} className="hover:bg-slate-50/60 transition-colors">
                        <td className="pl-5 pr-4 py-3.5 text-[12px] font-black text-slate-800 whitespace-nowrap">{c.reference}</td>
                        <td className="px-4 py-3.5">
                          <span className={`px-2 py-0.5 rounded text-[10px] font-black ${tc.bg} ${tc.text}`}>{c.type}</span>
                        </td>
                        <td className="px-4 py-3.5 text-[11px] text-slate-400 whitespace-nowrap">{c.date}</td>
                        <td className="px-4 py-3.5 text-[12px] font-semibold text-slate-700 whitespace-nowrap">{c.acheteur}</td>
                        <td className="px-4 py-3.5 text-[12px] text-slate-500 whitespace-nowrap">{c.boutique}</td>
                        <td className="px-4 py-3.5 text-[11px] text-slate-400 whitespace-nowrap">{c.ville}</td>
                        <td className="px-4 py-3.5 text-[12px] font-bold text-slate-900 whitespace-nowrap tabular-nums">{formatF(c.montant)}</td>
                        <td className="px-4 py-3.5 text-[12px] text-[#1f7a45] font-semibold whitespace-nowrap tabular-nums">{formatF(c.commission)}</td>
                        <td className="px-4 py-3.5">
                          <span className={`px-2.5 py-1 rounded-full text-[10px] font-black ${sc.bg} ${sc.text}`}>{sc.label}</span>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </>
  );
}
