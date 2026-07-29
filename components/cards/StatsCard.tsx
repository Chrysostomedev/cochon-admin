"use client";
import { TrendingUp, TrendingDown } from "lucide-react";
import Link from "next/link";

/**
 * StatsCard — adapté Cochons d'Afrik
 * Accent vert profond, delta indicator activé, fond crème compatible.
 */
interface StatsCardProps {
  label: string;
  value: string | number;
  delta?: string;
  trend?: "up" | "down";
  isCurrency?: boolean;
  href?: string;
  shouldTruncate?: boolean;
}

function formatMontant(value: number): string {
  if (value === 0) return "0";
  if (value >= 1_000_000) return `${Math.round(value / 1_000_000)}M`;
  if (value >= 1_000) return `${Math.round(value / 1_000)}K`;
  return `${Math.round(value)}`;
}

function formatCount(value: number): string {
  return value < 10 ? `0${value}` : `${value}`;
}

export default function StatsCard({ label, value, delta, trend = "up", isCurrency = false, href, shouldTruncate = true }: StatsCardProps) {
  const isUp = trend === "up";
  const showFCFA = isCurrency || (typeof value === "string" && value.includes("FCFA"));

  let displayValue: string;
  if (typeof value === "number" && isCurrency) {
    displayValue = formatMontant(value);
  } else if (typeof value === "string" && value.includes("FCFA")) {
    displayValue = value.replace(" FCFA", "").trim();
  } else if (typeof value === "number") {
    displayValue = formatCount(value);
  } else {
    displayValue = value || "-";
  }

  const deltaBlock = delta ? (
    <div className={`flex items-center gap-1 text-[11px] font-semibold mt-2 ${isUp ? "text-emerald-600" : "text-rose-500"}`}>
      {isUp
        ? <TrendingUp size={12} strokeWidth={2.5} className="flex-shrink-0" />
        : <TrendingDown size={12} strokeWidth={2.5} className="flex-shrink-0" />}
      <span className="whitespace-nowrap">{delta}</span>
    </div>
  ) : null;

  const inner = (
    <>
      {/* Accent vert */}
      <div className="h-0.5 w-6 rounded-full bg-[#1f7a45] mb-3" />
      <p className="text-slate-500 text-[10px] font-black tracking-widest uppercase mb-3 leading-tight">{label}</p>
      <div className="flex items-baseline gap-1.5 min-w-0">
        {showFCFA ? (
          <>
            <h3 className={`text-[1.55rem] font-extrabold text-slate-900 tracking-tight leading-none ${shouldTruncate ? "truncate" : ""}`}>{displayValue}</h3>
            <span className="text-[10px] font-black text-slate-400 tracking-widest flex-shrink-0">FCFA</span>
          </>
        ) : (
          <h3 className={`text-[1.7rem] font-extrabold text-slate-900 tracking-tight flex-1 ${shouldTruncate ? "truncate" : ""}`}>{displayValue}</h3>
        )}
      </div>
      {deltaBlock}
    </>
  );

  const base = "bg-white px-4 py-4 rounded-xl border border-slate-200 shadow-sm hover:shadow-md hover:border-slate-300 transition-all duration-200 min-w-0";

  if (href) {
    return (
      <Link href={href} className={`${base} block cursor-pointer hover:border-slate-300 hover:-translate-y-0.5`}>
        {inner}
      </Link>
    );
  }

  return <div className={base}>{inner}</div>;
}