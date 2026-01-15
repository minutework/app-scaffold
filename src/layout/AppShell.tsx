import { Outlet } from "react-router-dom";
import { Sidebar } from "./Sidebar";
import { Header } from "./Header";

/**
 * AppShell - Main layout wrapper
 *
 * Provides consistent layout with sidebar and header.
 * Use <Outlet /> for nested routes.
 */
export function AppShell() {
  return (
    <div className="min-h-screen bg-[var(--color-bg)]">
      <Sidebar />
      <Header />
      <main
        className="pt-[var(--header-height)]"
        style={{ marginLeft: "var(--sidebar-width)" }}
      >
        <div className="p-6">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
