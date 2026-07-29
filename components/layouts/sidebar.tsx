"use client";

import { usePathname } from "next/navigation";
import { useState, createContext, useContext, useCallback } from "react";
import {
  LayoutDashboard, ShoppingCart, Scale, ArrowDownToLine,
  Users, Settings, LogOut, ChevronLeft, ChevronRight,
  AlertTriangle, X, Percent, PiggyBank,
} from "lucide-react";
import Link from "next/link";

// ── Types ─────────────────────────────────────────────────────────────────────
type NavItem = {
  label: string;
  icon: React.ElementType;
  href: string;
  badge?: number;
};

type NavSection = {
  title: string;
  items: NavItem[];
};

// ── Navigation Cochons d'Afrik ───────────────────────────────────────────────
const NAV_SECTIONS: NavSection[] = [
  {
    title: "PILOTAGE",
    items: [
      { label: "Tableau de bord", icon: LayoutDashboard, href: "/admin/dashboard" },
      { label: "Commandes",       icon: ShoppingCart,    href: "/admin/commandes" },
      { label: "Séquestre",       icon: PiggyBank,       href: "/admin/sequestre" },
    ],
  },
  {
    title: "ACTEURS",
    items: [
      { label: "Vendeurs & Grossistes", icon: Users,           href: "/admin/vendeurs",  badge: 3 },
      { label: "Litiges",               icon: Scale,           href: "/admin/litiges",   badge: 2 },
      { label: "Retraits",              icon: ArrowDownToLine, href: "/admin/retraits",  badge: 4 },
    ],
  },
  {
    title: "CONFIGURATION",
    items: [
      { label: "Commission & Paramètres", icon: Percent,  href: "/admin/commission" },
    ],
  },
];

// ── Context ───────────────────────────────────────────────────────────────────
interface SidebarContextType {
  collapsed:        boolean;
  toggleCollapsed:  () => void;
  mobileOpen:       boolean;
  toggleMobileOpen: () => void;
  setMobileOpen:    (v: boolean) => void;
}

const SidebarContext = createContext<SidebarContextType>({
  collapsed: false, toggleCollapsed: () => {},
  mobileOpen: false, toggleMobileOpen: () => {}, setMobileOpen: () => {},
});

export function useSidebar() {
  return useContext(SidebarContext);
}

export function SidebarProvider({ children }: { children: React.ReactNode }) {
  const [collapsed,  setCollapsed]  = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const toggleCollapsed  = useCallback(() => setCollapsed((v) => !v), []);
  const toggleMobileOpen = useCallback(() => setMobileOpen((v) => !v), []);

  return (
    <SidebarContext.Provider value={{ collapsed, toggleCollapsed, mobileOpen, toggleMobileOpen, setMobileOpen }}>
      {children}
    </SidebarContext.Provider>
  );
}

// ── Logout modal ──────────────────────────────────────────────────────────────
function LogoutModal({ onCancel, onConfirm }: { onCancel: () => void; onConfirm: () => void }) {
  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onCancel} />
      <div className="relative bg-white w-[90%] max-w-md rounded-2xl p-8 shadow-2xl flex flex-col items-center text-center gap-6 animate-in zoom-in-95">
        <div className="w-16 h-16 bg-red-50 rounded-full flex items-center justify-center">
          <AlertTriangle className="text-red-500" size={28} strokeWidth={2.5} />
        </div>
        <div className="space-y-2">
          <h2 className="text-xl font-black text-slate-900 tracking-tight">Se déconnecter ?</h2>
          <p className="text-slate-500 text-sm leading-relaxed">
            Vous serez redirigé vers la page de connexion.
          </p>
        </div>
        <div className="flex gap-3 w-full">
          <button onClick={onCancel}  className="flex-1 py-2.5 rounded-xl bg-slate-100 text-slate-700 font-bold text-sm hover:bg-slate-200 transition">
            Annuler
          </button>
          <button onClick={onConfirm} className="flex-1 py-2.5 rounded-xl bg-red-600 text-white font-bold text-sm hover:bg-red-700 transition">
            Se déconnecter
          </button>
        </div>
      </div>
    </div>
  );
}

// ── Sidebar ───────────────────────────────────────────────────────────────────
export default function Sidebar() {
  const pathname = usePathname();
  const { collapsed, toggleCollapsed, setMobileOpen } = useSidebar();
  const [showLogout, setShowLogout] = useState(false);

  const isActive = (href: string) =>
    pathname === href || pathname.startsWith(href + "/");

  const SidebarContent = () => (
    <div
      className="flex flex-col h-full"
      style={{ backgroundColor: "var(--sidebar-bg)" } as React.CSSProperties}
    >
      {/* Logo */}
      <div className="flex items-center justify-between px-4 py-4 border-b border-white/10">
        {!collapsed && (
          <div className="flex items-center gap-2.5 min-w-0">
            {/* Logo emoji porc en remplacement d'image */}
            <div className="w-8 h-8 rounded-lg bg-white/15 flex items-center justify-center text-xl shrink-0 select-none">
              🐷
            </div>
            <div className="min-w-0">
              <p className="font-black text-white text-[13px] leading-tight truncate">
                Cochons d&apos;Afrik
              </p>
              <p className="text-[10px] text-white/50 font-medium">Espace Admin </p>
            </div>
          </div>
        )}
        {collapsed && (
          <div className="mx-auto text-xl select-none">🐷</div>
        )}

        <button
          onClick={toggleCollapsed}
          className="hidden md:flex p-1 rounded-lg hover:bg-white/10 transition text-white/50 hover:text-white shrink-0"
        >
          {collapsed ? <ChevronRight size={14} /> : <ChevronLeft size={14} />}
        </button>
        <button
          onClick={() => setMobileOpen(false)}
          className="md:hidden p-1 rounded-lg hover:bg-white/10 transition text-white/50 shrink-0"
        >
          <X size={14} />
        </button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-2 py-4 overflow-y-auto space-y-4">
        {NAV_SECTIONS.map((section) => (
          <div key={section.title}>
            {/* Titre section */}
            {!collapsed && (
              <p className="px-3 mb-1.5 text-[9px] font-black tracking-[0.12em] text-white/35 uppercase">
                {section.title}
              </p>
            )}
            <div className="space-y-0.5">
              {section.items.map((item) => {
                const Icon   = item.icon;
                const active = isActive(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    title={collapsed ? item.label : undefined}
                    className={`
                      flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all text-[13px] font-semibold relative
                      ${active
                        ? "bg-white/15 text-white"
                        : "text-white/60 hover:bg-white/8 hover:text-white"}
                      ${collapsed ? "justify-center" : ""}
                    `}
                  >
                    {/* Indicateur actif */}
                    {active && !collapsed && (
                      <span className="absolute left-0 top-1/2 -translate-y-1/2 w-0.5 h-5 bg-white rounded-r-full" />
                    )}
                    <Icon size={16} className="shrink-0" />
                    {!collapsed && (
                      <>
                        <span className="truncate">{item.label}</span>
                        {item.badge && item.badge > 0 && (
                          <span className="ml-auto min-w-[18px] h-[18px] bg-rose-500 text-white text-[9px] font-black rounded-full flex items-center justify-center px-1">
                            {item.badge}
                          </span>
                        )}
                      </>
                    )}
                    {/* Badge collapsed */}
                    {collapsed && item.badge && item.badge > 0 && (
                      <span className="absolute -top-0.5 -right-0.5 w-2 h-2 bg-rose-500 rounded-full" />
                    )}
                  </Link>
                );
              })}
            </div>
          </div>
        ))}
      </nav>

      {/* Bottom */}
      <div className="px-2 py-3 border-t border-white/10 space-y-0.5">
        <Link
          href="/admin/parametres"
          className={`flex items-center gap-3 px-3 py-2.5 rounded-lg transition text-[13px] font-semibold text-white/60 hover:bg-white/8 hover:text-white ${collapsed ? "justify-center" : ""}`}
          title={collapsed ? "Paramètres" : undefined}
        >
          <Settings size={16} className="shrink-0" />
          {!collapsed && <span>Paramètres</span>}
        </Link>

        <button
          onClick={() => setShowLogout(true)}
          className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition text-[13px] font-semibold text-white/60 hover:bg-red-900/40 hover:text-red-300 ${collapsed ? "justify-center" : ""}`}
          title={collapsed ? "Se déconnecter" : undefined}
        >
          <LogOut size={16} className="shrink-0" />
          {!collapsed && <span>Se déconnecter</span>}
        </button>

        {/* User */}
        {!collapsed && (
          <div className="flex items-center gap-2.5 px-3 pt-3 mt-1 border-t border-white/10">
            <div className="w-7 h-7 rounded-full bg-[#34a853] flex items-center justify-center text-[11px] font-black text-white shrink-0">
              GG
            </div>
            <div className="min-w-0">
              <p className="text-[11px] font-bold text-white/90 truncate">Goh Gédéon</p>
              <p className="text-[9px] text-white/40 font-medium">Super admin</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop */}
      <aside
        className={`hidden md:flex flex-col fixed left-0 top-0 h-full z-40 transition-all duration-300 ${
          collapsed ? "w-16" : "w-60"
        }`}
        style={{ backgroundColor: "var(--sidebar-bg)" }}
      >
        <SidebarContent />
      </aside>

      {/* Mobile overlay */}
      {/* (géré par le parent) */}

      {showLogout && (
        <LogoutModal
          onCancel={() => setShowLogout(false)}
          onConfirm={() => {
            setShowLogout(false);
            window.location.href = "/login";
          }}
        />
      )}
    </>
  );
}
