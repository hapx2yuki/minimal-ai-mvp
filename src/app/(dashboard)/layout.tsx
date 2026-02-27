import { SidebarNav, MobileSidebar } from "@/components/shared/sidebar-nav";
import { DemoBanner } from "@/components/shared/demo-banner";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex h-screen overflow-hidden">
      <SidebarNav />
      <div className="flex flex-1 flex-col overflow-hidden">
        <DemoBanner />
        <header className="flex h-14 items-center gap-4 border-b px-4 md:px-6">
          <MobileSidebar />
          <div className="flex-1" />
        </header>
        <main className="flex-1 overflow-y-auto p-4 md:p-6">
          {children}
        </main>
      </div>
    </div>
  );
}
