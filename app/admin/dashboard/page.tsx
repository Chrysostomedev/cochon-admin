"use client";

import Navbar from "@/components/layouts/navbar";
import KpiCard from "@/components/cards/KpiCard";
import WeeklyVolumeChart from "@/components/sections/WeeklyVolumeChart";
import PendingActions from "@/components/sections/PendingActions";
import RecentOrdersTable from "@/components/sections/RecentOrdersTable";

import {
  KPI_CARDS,
  WEEKLY_VOLUME,
  PENDING_ACTIONS,
  RECENT_ORDERS,
} from "@/data/dashboard";

import { Download } from "lucide-react";

export default function DashboardPage() {
  const dateLabel = "Mercredi 8 juillet 2026 · Abidjan";

  return (
    <>
      <Navbar
        title="Tableau de bord"
        subtitle={dateLabel}
        actions={[
          { label: "Export CSV",             icon: Download, variant: "secondary" as const },
          { label: "+ Notification groupée", variant: "primary" as const                   },
        ]}
      />

      {/* Contenu — offset top = hauteur navbar (57 px) */}
      <main className="flex-1 px-5 pt-[73px] pb-8 space-y-5" style={{ backgroundColor: "var(--bg-canvas)" }}>

        {/* ── KPIs ──────────────────────────────────────────────────────────── */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          {KPI_CARDS.map((kpi) => (
            <KpiCard
              key={kpi.id}
              label={kpi.label}
              value={kpi.value}
              currency={"currency" in kpi ? (kpi as any).currency : null}
              delta={"delta" in kpi ? (kpi as any).delta : undefined}
              subLabel={"subLabel" in kpi ? (kpi as any).subLabel : undefined}
              trend={kpi.trend}
              href={kpi.href}
              accentColor={kpi.accentColor}
            />
          ))}
        </div>

        {/* ── Graphique + Actions ──────────────────────────────────────────── */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {/* Graphique — 2/3 */}
          <div className="lg:col-span-2 bg-white rounded-xl border border-slate-200 shadow-sm p-5">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-black text-slate-900 text-[14px] tracking-tight">
                Volume hebdomadaire
              </h2>
              <span className="text-[10px] font-semibold text-slate-400 bg-slate-50 px-2.5 py-1 rounded-full border border-slate-100">
                B2C vs B2B · en milliers FCFA
              </span>
            </div>
            <WeeklyVolumeChart data={WEEKLY_VOLUME} />
          </div>

          {/* Actions en attente — 1/3 */}
          <div className="lg:col-span-1">
            <PendingActions actions={PENDING_ACTIONS} />
          </div>
        </div>

        {/* ── Dernières commandes ──────────────────────────────────────────── */}
        <RecentOrdersTable orders={RECENT_ORDERS} />
      </main>
    </>
  );
}
