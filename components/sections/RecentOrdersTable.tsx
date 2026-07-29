"use client";

/**
 * components/sections/RecentOrdersTable.tsx
 * Tableau des dernières commandes — Dashboard.
 * Props uniquement, aucune logique métier.
 */

import Link from "next/link";
import { ChevronRight } from "lucide-react";
import type { RecentOrder, OrderStatus, OrderType } from "@/data/dashboard";

// ── Statut badges ─────────────────────────────────────────────────────────────

const STATUS_CONFIG: Record<OrderStatus, { label: string; bg: string; text: string }> = {
  EN_LIVRAISON: { label: "En livraison", bg: "bg-blue-50",     text: "text-blue-600"    },
  PAYÉE:        { label: "Payée",         bg: "bg-emerald-50",  text: "text-emerald-700" },
  EN_ATTENTE:   { label: "En attente",    bg: "bg-amber-50",    text: "text-amber-700"   },
  LITIGE:       { label: "Litige",        bg: "bg-rose-50",     text: "text-rose-600"    },
  ANNULÉE:      { label: "Annulée",       bg: "bg-slate-100",   text: "text-slate-500"   },
  VALIDÉE:      { label: "Validée",       bg: "bg-teal-50",     text: "text-teal-700"    },
};

const TYPE_CONFIG: Record<OrderType, { bg: string; text: string }> = {
  B2C: { bg: "bg-[#e6f4e9]", text: "text-[#14512f]" },
  B2B: { bg: "bg-amber-50",  text: "text-amber-700" },
};

function formatF(n: number): string {
  return n.toLocaleString("fr-FR") + " F";
}

interface Props {
  orders: RecentOrder[];
  viewAllHref?: string;
}

export default function RecentOrdersTable({ orders, viewAllHref = "/admin/commandes" }: Props) {
  return (
    <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100">
        <h2 className="font-black text-slate-900 text-[14px] tracking-tight">
          Dernières commandes
        </h2>
        <Link
          href={viewAllHref}
          className="flex items-center gap-1 text-[12px] font-bold text-slate-500 hover:text-[#1f7a45] transition-colors"
        >
          Tout voir
          <ChevronRight size={13} strokeWidth={2.5} />
        </Link>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="bg-slate-50">
              {["Référence","Type","Acheteur","Boutique","Montant","Commission","Statut"].map((h, i) => (
                <th
                  key={h}
                  className={`px-4 py-2.5 text-left text-[10px] font-black text-slate-500 uppercase tracking-wider whitespace-nowrap
                    ${i === 0 ? "pl-5" : ""}`}
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {orders.map((order) => {
              const statusCfg = STATUS_CONFIG[order.statut];
              const typeCfg   = TYPE_CONFIG[order.type];
              return (
                <tr key={order.id} className="hover:bg-slate-50/60 transition-colors">
                  <td className="pl-5 pr-4 py-3.5 text-[12px] font-black text-slate-800 whitespace-nowrap">
                    {order.reference}
                  </td>
                  <td className="px-4 py-3.5">
                    <span className={`px-2 py-0.5 rounded text-[10px] font-black ${typeCfg.bg} ${typeCfg.text}`}>
                      {order.type}
                    </span>
                  </td>
                  <td className="px-4 py-3.5 text-[12px] font-semibold text-slate-700 whitespace-nowrap">
                    {order.acheteur}
                  </td>
                  <td className="px-4 py-3.5 text-[12px] text-slate-500 whitespace-nowrap">
                    {order.boutique}
                  </td>
                  <td className="px-4 py-3.5 text-[12px] font-bold text-slate-900 whitespace-nowrap tabular-nums">
                    {formatF(order.montant)}
                  </td>
                  <td className="px-4 py-3.5 text-[12px] text-slate-500 whitespace-nowrap tabular-nums">
                    {formatF(order.commission)}
                  </td>
                  <td className="px-4 py-3.5">
                    <span className={`px-2.5 py-1 rounded-full text-[10px] font-black ${statusCfg.bg} ${statusCfg.text}`}>
                      {statusCfg.label}
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
