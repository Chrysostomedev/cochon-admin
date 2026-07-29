"use client";

import { useSidebar } from "@/components/layouts/sidebar";

export default function MainContent({ children }: { children: React.ReactNode }) {
  const { collapsed } = useSidebar();
  return (
    <div
      className={`flex flex-col min-h-screen w-full transition-all duration-300 ${
        collapsed ? "md:pl-16" : "md:pl-60"
      }`}
    >
      {children}
    </div>
  );
}
