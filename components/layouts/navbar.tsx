"use client";

import { Bell, Download, Menu, Plus } from "lucide-react";
import { useSidebar } from "./sidebar";

interface NavbarProps {
  title: string;
  subtitle?: string;
  /** Boutons d'action principaux à droite */
  actions?: {
    label: string;
    icon?: React.ElementType;
    onClick?: () => void;
    variant?: "primary" | "secondary";
  }[];
}

export default function Navbar({ title, subtitle, actions = [] }: NavbarProps) {
  const { collapsed, toggleMobileOpen } = useSidebar();

  const leftOffset = collapsed ? "md:left-16" : "md:left-60";
  const widthCalc  = collapsed ? "md:w-[calc(100%-4rem)]" : "md:w-[calc(100%-15rem)]";

  return (
    <header
      className={`fixed top-0 left-0 w-full ${leftOffset} ${widthCalc} flex items-center justify-between px-5 py-3 bg-white border-b border-slate-200 z-30 transition-all duration-300`}
    >
      {/* Gauche */}
      <div className="flex items-center gap-3">
        <button
          onClick={toggleMobileOpen}
          className="md:hidden p-2 rounded-lg hover:bg-slate-100 text-slate-500 transition"
          aria-label="Menu"
        >
          <Menu size={20} />
        </button>
        <div>
          <h1 className="font-black text-slate-900 text-[16px] leading-tight tracking-tight">
            {title}
          </h1>
          {subtitle && (
            <p className="text-[11px] text-slate-400 font-medium mt-0.5">{subtitle}</p>
          )}
        </div>
      </div>

      {/* Droite */}
      <div className="flex items-center gap-2">
        {/* Actions personnalisées */}
        {actions.map((action, i) => {
          const Icon = action.icon;
          const isPrimary = action.variant === "primary";
          return (
            <button
              key={i}
              onClick={action.onClick}
              className={`flex items-center gap-2 px-3.5 py-2 rounded-lg text-[12px] font-bold transition-all
                ${isPrimary
                  ? "bg-[#1f7a45] text-white hover:bg-[#14512f] shadow-sm"
                  : "bg-white border border-slate-200 text-slate-700 hover:bg-slate-50"}`}
            >
              {Icon && <Icon size={14} strokeWidth={2.5} />}
              <span className="hidden sm:inline">{action.label}</span>
            </button>
          );
        })}

        {/* Cloche notifications */}
        <button
          className="relative p-2 rounded-lg hover:bg-slate-100 transition text-slate-500"
          aria-label="Notifications"
        >
          <Bell size={18} />
          <span className="absolute top-1 right-1 w-2 h-2 bg-rose-500 rounded-full" />
        </button>
      </div>
    </header>
  );
}
