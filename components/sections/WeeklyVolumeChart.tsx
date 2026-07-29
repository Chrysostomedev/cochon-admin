"use client";

/**
 * components/sections/WeeklyVolumeChart.tsx
 * Graphique en barres groupées — Volume hebdomadaire B2C vs B2B
 * 100 % SVG natif, zéro dépendance externe.
 */

import type { WeeklyPoint } from "@/data/dashboard";

interface Props {
  data: WeeklyPoint[];
  unitLabel?: string;   // ex: "en milliers FCFA"
}

const B2C_COLOR = "#1f7a45";  // vert marque
const B2B_COLOR = "#f59e0b";  // ambre doux — contraste lisible

const BAR_W   = 14;
const GAP     = 4;
const PADDING = { top: 20, right: 16, bottom: 36, left: 40 };
const H       = 180;

export default function WeeklyVolumeChart({
  data,
  unitLabel = "en milliers FCFA",
}: Props) {
  if (!data.length) return null;

  const maxVal = Math.max(...data.flatMap((d) => [d.b2c, d.b2b]), 1);
  const step   = Math.ceil(maxVal / 4 / 100) * 100 || 100;
  const yMax   = step * 5;

  // largeur totale calculée à partir du nombre de jours
  const groupW = BAR_W * 2 + GAP + 20;
  const totalW = data.length * groupW + PADDING.left + PADDING.right;
  const chartH = H + PADDING.top + PADDING.bottom;

  const toY = (v: number) =>
    PADDING.top + H - (v / yMax) * H;

  const yTicks = Array.from({ length: 5 }, (_, i) => step * (i + 1));

  return (
    <div className="w-full overflow-x-auto">
      <svg
        width="100%"
        viewBox={`0 0 ${totalW} ${chartH}`}
        preserveAspectRatio="xMidYMid meet"
        aria-label="Volume hebdomadaire B2C et B2B"
        role="img"
      >
        {/* Lignes de grille horizontales */}
        {yTicks.map((tick) => {
          const y = toY(tick);
          return (
            <g key={tick}>
              <line
                x1={PADDING.left}
                x2={totalW - PADDING.right}
                y1={y}
                y2={y}
                stroke="#e5e7eb"
                strokeWidth={1}
                strokeDasharray="3 3"
              />
              <text
                x={PADDING.left - 6}
                y={y + 4}
                textAnchor="end"
                fontSize={9}
                fill="#9ca3af"
                fontFamily="inherit"
              >
                {tick >= 1000 ? `${tick / 1000}K` : tick}
              </text>
            </g>
          );
        })}

        {/* Axe Y baseline */}
        <line
          x1={PADDING.left}
          x2={PADDING.left}
          y1={PADDING.top}
          y2={PADDING.top + H}
          stroke="#e5e7eb"
          strokeWidth={1}
        />

        {/* Barres + labels X */}
        {data.map((d, i) => {
          const x0    = PADDING.left + i * groupW + 10;
          const b2cH  = (d.b2c / yMax) * H;
          const b2bH  = (d.b2b / yMax) * H;
          const b2cY  = toY(d.b2c);
          const b2bY  = toY(d.b2b);
          const labelX = x0 + BAR_W + GAP / 2;
          const labelY = PADDING.top + H + 16;

          return (
            <g key={d.day}>
              {/* Barre B2C */}
              <rect
                x={x0}
                y={b2cY}
                width={BAR_W}
                height={Math.max(b2cH, 2)}
                rx={3}
                fill={B2C_COLOR}
                opacity={0.9}
              />
              {/* Barre B2B */}
              <rect
                x={x0 + BAR_W + GAP}
                y={b2bY}
                width={BAR_W}
                height={Math.max(b2bH, 2)}
                rx={3}
                fill={B2B_COLOR}
                opacity={0.85}
              />
              {/* Jour */}
              <text
                x={labelX}
                y={labelY}
                textAnchor="middle"
                fontSize={9.5}
                fill="#6b7280"
                fontFamily="inherit"
                fontWeight="600"
              >
                {d.day}
              </text>
            </g>
          );
        })}
      </svg>

      {/* Légende */}
      <div className="flex items-center gap-5 mt-1 px-1">
        <div className="flex items-center gap-1.5">
          <span className="w-3 h-2.5 rounded-sm inline-block" style={{ backgroundColor: B2C_COLOR }} />
          <span className="text-[10px] font-semibold text-slate-500">
            B2C — porc préparé (pic le week-end)
          </span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="w-3 h-2.5 rounded-sm inline-block" style={{ backgroundColor: B2B_COLOR }} />
          <span className="text-[10px] font-semibold text-slate-500">
            B2B — viande fraîche (pic en semaine)
          </span>
        </div>
        <span className="ml-auto text-[10px] text-slate-400 font-medium">{unitLabel}</span>
      </div>
    </div>
  );
}
