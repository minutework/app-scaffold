import { createContext, useContext, type ReactNode } from "react";
import type { Branding } from "./types";

/**
 * Default branding - loaded from app-manifest.json at build time
 * This is replaced by Vite's import of the JSON file
 */
import manifestData from "../../../app-manifest.json";

const defaultBranding: Branding = manifestData.branding as Branding;

const BrandingContext = createContext<Branding>(defaultBranding);

/**
 * Branding Provider
 *
 * Provides branding/copy throughout the app from app-manifest.json.
 * All text displayed to users should come from this context.
 */
export function BrandingProvider({
  children,
  overrides,
}: {
  children: ReactNode;
  overrides?: Partial<Branding>;
}) {
  const branding = overrides
    ? { ...defaultBranding, ...overrides }
    : defaultBranding;

  return (
    <BrandingContext.Provider value={branding}>
      {children}
    </BrandingContext.Provider>
  );
}

/**
 * Hook to access branding context
 */
export function useBranding(): Branding {
  return useContext(BrandingContext);
}

/**
 * Helper to interpolate variables in branding strings
 * e.g., "© {year} Company" -> "© 2026 Company"
 */
export function interpolate(
  template: string,
  vars: Record<string, string | number> = {}
): string {
  const defaults: Record<string, string | number> = {
    year: new Date().getFullYear(),
  };
  const allVars: Record<string, string | number> = { ...defaults, ...vars };

  return template.replace(/{(\w+)}/g, (_, key: string) =>
    String(allVars[key] ?? `{${key}}`)
  );
}
