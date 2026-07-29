"use client";

import { TrendingUp, TrendingDown } from "lucide-react";
import Link from "next/link";

interface KpiCardProps {
  label: string;
  value: number;
  currency?: string | null;   // "F" → affiche FCFA, null → pas de devise
  delta?: string;
  trend?: "up" | "down";
  subLabel?: string;
  href?: string;
  accentColor?: string;       // couleur de l'indicateur de tendance
}

function formatValue(value: number, currency: string | null | undefined): string {
  if (!currency) {
    return value < 10 ? `0${value}` : `${value}`;
  }
  if (value >= 1_000_000) return `${(value / 1_000_000).toFixed(1).replace(".0", "")} M`;
  if (value >= 1_000)     return `${Math.round(value / 1_000)} ${"\u202F"}K`;
  return value.toLocaleString("fr-FR");
}

export default function KpiCard({
  label,
  value,
  currency,
  delta,
  trend = "up",
  subLabel,
  href,
  accentColor = "#14512f",
}: KpiCardProps) {
  const isUp        = trend === "up";
  const deltaColor  = isUp ? "text-emerald-600" : "text-rose-500";
  const displayVal  = formatValue(value, currency);

  const inner = (
    <div className="flex flex-col gap-3 h-full">
      {/* Barre accent top */}
      <div className="h-0.5 w-8 rounded-full" style={{ backgroundColor: accentColor }} />

      {/* Label */}
      <p className="text-[10px] font-black tracking-widest uppercase text-slate-500 leading-tight">
        {label}
      </p>

      {/* Valeur principale */}
      <div className="flex items-baseline gap-1.5 min-w-0">
        <span className="text-[1.65rem] font-extrabold text-slate-900 tracking-tight leading-none tabular-nums truncate">
          {displayVal}
        </span>
        {currency && (
          <span className="text-[11px] font-black text-slate-400 tracking-widest flex-shrink-0">
            FCFA
          </span>
        )}
      </div>

      {/* Delta ou sub-label */}
      {delta && (
        <div className={`flex items-center gap-1 text-[11px] font-semibold ${deltaColor}`}>
          {isUp
            ? <TrendingUp  size={13} strokeWidth={2.5} className="shrink-0" />
            : <TrendingDown size={13} strokeWidth={2.5} className="shrink-0" />}
          <span>{delta}</span>
        </div>
      )}
      {subLabel && !delta && (
        <p className="text-[11px] font-semibold text-slate-400">{subLabel}</p>
      )}
      {/* Cas litiges gelés en rouge */}
      {!delta && !subLabel && null}
    </div>
  );

  const base =
    "bg-white px-5 py-4 rounded-xl border border-slate-200 shadow-sm " +
    "hover:shadow-md hover:border-slate-300 transition-all duration-200 min-w-0";

  if (href) {
    return (
      <Link href={href} className={`${base} block`}>
        {inner}
      </Link>
    );
  }
  return <div className={base}>{inner}</div>;
}
