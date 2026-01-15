import { Home, Settings, type LucideIcon } from "lucide-react";

/**
 * Navigation Configuration
 *
 * Single source of truth for app navigation.
 * AI_GENERATED pages should add their nav items here.
 */

export interface NavItem {
  label: string;
  href: string;
  icon: LucideIcon;
  badge?: string | number;
}

export interface NavSection {
  title?: string;
  items: NavItem[];
}

/**
 * Main navigation sections
 */
export const navigation: NavSection[] = [
  {
    items: [
      { label: "Dashboard", href: "/dashboard", icon: Home },
    ],
  },
  /* AI_GENERATED_NAV_START */
  /* AI_GENERATED_NAV_END */
  {
    title: "Settings",
    items: [
      { label: "Settings", href: "/settings", icon: Settings },
    ],
  },
];
