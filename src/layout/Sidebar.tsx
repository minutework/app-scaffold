import { Link, useLocation } from "react-router-dom";
import { cn } from "@/lib/utils";
import { useBranding } from "@/lib/branding";
import { navigation, type NavItem, type NavSection } from "./nav";

export function Sidebar() {
  const location = useLocation();
  const branding = useBranding();

  return (
    <aside
      className="fixed left-0 top-0 z-40 h-screen border-r border-[var(--color-border)] bg-[var(--color-card)]"
      style={{ width: "var(--sidebar-width)" }}
    >
      {/* Logo */}
      <div
        className="flex items-center border-b border-[var(--color-border)] px-6"
        style={{ height: "var(--header-height)" }}
      >
        <Link to="/dashboard" className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--color-primary)]">
            <span className="text-sm font-bold text-[var(--color-primary-fg)]">
              {branding.logo.text}
            </span>
          </div>
          <span className="font-semibold text-[var(--color-fg)]">{branding.companyName}</span>
        </Link>
      </div>

      {/* Navigation */}
      <nav className="flex flex-col gap-2 p-4">
        {navigation.map((section, idx) => (
          <NavSectionComponent key={idx} section={section} currentPath={location.pathname} />
        ))}
      </nav>
    </aside>
  );
}

function NavSectionComponent({
  section,
  currentPath,
}: {
  section: NavSection;
  currentPath: string;
}) {
  return (
    <div className="flex flex-col gap-1">
      {section.title && (
        <div className="px-3 py-2 text-xs font-medium uppercase tracking-wider text-[var(--color-muted-fg)]">
          {section.title}
        </div>
      )}
      {section.items.map((item) => (
        <NavItemComponent key={item.href} item={item} isActive={currentPath === item.href} />
      ))}
    </div>
  );
}

function NavItemComponent({ item, isActive }: { item: NavItem; isActive: boolean }) {
  const Icon = item.icon;

  return (
    <Link
      to={item.href}
      className={cn(
        "flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition-colors",
        isActive
          ? "bg-[var(--color-primary)] text-[var(--color-primary-fg)]"
          : "text-[var(--color-muted-fg)] hover:bg-[var(--color-muted)] hover:text-[var(--color-fg)]",
      )}
    >
      <Icon className="h-5 w-5" />
      <span>{item.label}</span>
      {item.badge !== undefined && (
        <span className="ml-auto rounded-full bg-[var(--color-accent)] px-2 py-0.5 text-xs text-[var(--color-accent-fg)]">
          {item.badge}
        </span>
      )}
    </Link>
  );
}
