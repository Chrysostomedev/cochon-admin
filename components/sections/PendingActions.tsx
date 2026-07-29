"use client";

/**
 * components/sections/PendingActions.tsx
 * Bloc "Actions en attente" du dashboard.
 * Données injectées par props — zéro logique métier ici.
 */

import Link from "next/link";
import { UserCheck, Scale, Banknote, Clock } from "lucide-react";
import type { PendingAction } from "@/data/dashboard";

const ICON_MAP = {
  user:    UserCheck,
  litige:  Scale,
  retrait: Banknote,
  clock:   Clock,
};

const CTA_STYLES = {
  primary: "bg-[#1f7a45] text-white hover:bg-[#14512f]",
  warning: "bg-amber-500 text-white hover:bg-amber-600",
  neutral: "bg-slate-100 text-slate-700 hover:bg-slate-200",
};

interface Props {
  actions: PendingAction[];
}

export default function PendingActions({ actions }: Props) {
  return (
    <div className="bg-white rounded-xl border border-slate-200 shadow-sm h-full">
      <div className="px-5 py-4 border-b border-slate-100">
        <h2 className="font-black text-slate-900 text-[14px] tracking-tight">
          Actions en attente
        </h2>
      </div>

      <div className="divide-y divide-slate-50">
        {actions.map((action) => {
          const Icon = ICON_MAP[action.icon];
          return (
            <div
              key={action.id}
              className="flex items-center gap-3 px-5 py-3.5"
            >
              {/* Icône */}
              <div className="w-7 h-7 rounded-lg bg-[#e6f4e9] flex items-center justify-center shrink-0">
                <Icon size={14} className="text-[#1f7a45]" strokeWidth={2} />
              </div>

              {/* Label */}
              <p className="flex-1 text-[12.5px] font-semibold text-slate-700 leading-snug">
                {action.label}
              </p>

              {/* CTA */}
              <Link
                href={action.href}
                className={`shrink-0 px-3 py-1.5 rounded-lg text-[11px] font-black transition-colors ${CTA_STYLES[action.ctaVariant]}`}
              >
                {action.ctaLabel}
              </Link>
            </div>
          );
        })}
      </div>
    </div>
  );
}
