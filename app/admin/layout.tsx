import { SidebarProvider } from "@/components/layouts/sidebar";
import Sidebar from "@/components/layouts/sidebar";
import MainContent from "@/components/layouts/MainContent";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <SidebarProvider>
      <div className="flex min-h-screen" style={{ backgroundColor: "var(--bg-canvas)" }}>
        <Sidebar />
        <MainContent>
          {children}
        </MainContent>
      </div>
    </SidebarProvider>
  );
}
