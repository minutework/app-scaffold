/**
 * Sync Manifest Script
 *
 * Reads app-manifest.json and updates:
 * - GENERATED.md (human+AI readable summary)
 * - src/App.tsx (routes between markers)
 * - src/layout/nav.ts (navigation between markers)
 *
 * Run after modifying app-manifest.json:
 *   npx tsx scripts/sync-manifest.ts
 */

import { readFileSync, writeFileSync } from "fs";
import { dirname, join } from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const ROOT = join(__dirname, "..");

interface Page {
  name: string;
  route: string;
  file: string;
  description?: string;
  generated: boolean;
  dataSources?: string[];
  actions?: string[];
}

interface NavItem {
  label: string;
  href: string;
  icon: string;
  section?: string | null;
  badge?: string | number | null;
}

interface Manifest {
  name: string;
  slug: string;
  description: string;
  generatedAt: string | null;
  lastModified: string | null;
  scaffold: { version: string; repo: string };
  theme: { active: string; available: string[] };
  engines: { required: string[]; optional: string[] };
  features: Record<string, boolean>;
  pages: Page[];
  navigation: NavItem[];
  components: { ui: string[]; custom: string[] };
  apiEndpoints: {
    workforce: Record<string, string>;
    resources: Record<string, string>;
  };
}

function loadManifest(): Manifest {
  const path = join(ROOT, "app-manifest.json");
  return JSON.parse(readFileSync(path, "utf-8"));
}

function generateMarkdown(manifest: Manifest): string {
  const lines: string[] = [];

  lines.push("# Generated App Summary");
  lines.push("");
  lines.push("> **This file is auto-updated by the App Builder.** Do not edit manually.");
  lines.push("");

  // App Info
  lines.push("## App Info");
  lines.push("");
  lines.push("| Field | Value |");
  lines.push("|-------|-------|");
  lines.push(`| Name | ${manifest.name} |`);
  lines.push(`| Slug | ${manifest.slug} |`);
  lines.push(`| Scaffold Version | ${manifest.scaffold.version} |`);
  lines.push(`| Generated | ${manifest.generatedAt || "(not yet generated)"} |`);
  lines.push(`| Last Modified | ${manifest.lastModified || "(not yet modified)"} |`);
  lines.push("");

  // Pages
  lines.push("## Pages");
  lines.push("");
  lines.push("| Page | Route | Generated | Description |");
  lines.push("|------|-------|-----------|-------------|");
  for (const page of manifest.pages) {
    lines.push(
      `| ${page.name} | \`${page.route}\` | ${page.generated ? "Yes" : "No"} | ${page.description || "-"} |`,
    );
  }
  lines.push("");

  // Navigation
  lines.push("## Navigation");
  lines.push("");
  lines.push("| Label | Route | Section |");
  lines.push("|-------|-------|---------|");
  for (const nav of manifest.navigation) {
    lines.push(`| ${nav.label} | \`${nav.href}\` | ${nav.section || "-"} |`);
  }
  lines.push("");

  // Engines
  lines.push("## Engines Used");
  lines.push("");
  const allEngines = [...manifest.engines.required, ...manifest.engines.optional];
  if (allEngines.length === 0) {
    lines.push("None configured yet.");
  } else {
    lines.push(`Required: ${manifest.engines.required.join(", ") || "None"}`);
    lines.push(`Optional: ${manifest.engines.optional.join(", ") || "None"}`);
  }
  lines.push("");

  // Features
  lines.push("## Features");
  lines.push("");
  lines.push("| Feature | Enabled |");
  lines.push("|---------|---------|");
  for (const [key, value] of Object.entries(manifest.features)) {
    const label = key.replace(/([A-Z])/g, " $1").trim();
    lines.push(`| ${label} | ${value ? "Yes" : "No"} |`);
  }
  lines.push("");

  // API Endpoints
  lines.push("## API Endpoints");
  lines.push("");
  lines.push("### Workforce");
  const workforceEndpoints = Object.entries(manifest.apiEndpoints.workforce);
  if (workforceEndpoints.length === 0) {
    lines.push("None configured.");
  } else {
    for (const [name, path] of workforceEndpoints) {
      lines.push(`- \`${path}\` - ${name}`);
    }
  }
  lines.push("");

  lines.push("### Resources");
  const resourceEndpoints = Object.entries(manifest.apiEndpoints.resources);
  if (resourceEndpoints.length === 0) {
    lines.push("None configured yet.");
  } else {
    for (const [name, path] of resourceEndpoints) {
      lines.push(`- \`${path}\` - ${name}`);
    }
  }
  lines.push("");

  // Components
  lines.push("## Components");
  lines.push("");
  lines.push("### Built-in UI");
  lines.push(manifest.components.ui.join(", "));
  lines.push("");
  lines.push("### Custom (AI-Generated)");
  lines.push(manifest.components.custom.length > 0 ? manifest.components.custom.join(", ") : "None yet.");
  lines.push("");

  lines.push("---");
  lines.push("");
  lines.push("## How This File Updates");
  lines.push("");
  lines.push("When the App Builder generates new code, it:");
  lines.push("");
  lines.push("1. Updates `app-manifest.json` with the new page/component/route");
  lines.push("2. Regenerates this `GENERATED.md` from the manifest");
  lines.push("3. Updates `src/App.tsx` routes (between markers)");
  lines.push("4. Updates `src/layout/nav.ts` navigation (between markers)");
  lines.push("");
  lines.push("This ensures AI always knows the current app state before generating more code.");

  return lines.join("\n");
}

function syncRoutes(manifest: Manifest): void {
  const appPath = join(ROOT, "src/App.tsx");
  let content = readFileSync(appPath, "utf-8");

  // Find generated pages only
  const generatedPages = manifest.pages.filter((p) => p.generated);

  // Build route lines
  const routeLines = generatedPages.map((page) => {
    const componentName = page.name;
    const importPath = page.file.replace("src/", "@/").replace(".tsx", "");
    return `                <Route path="${page.route}" element={<${componentName} />} />`;
  });

  // Build import lines for generated pages
  const importLines = generatedPages.map((page) => {
    const componentName = page.name;
    const importPath = page.file.replace("src/", "@/").replace(".tsx", "");
    return `import { ${componentName} } from "${importPath}";`;
  });

  // Replace between markers
  const routeMarkerStart = "{/* AI_GENERATED_ROUTES_START */}";
  const routeMarkerEnd = "{/* AI_GENERATED_ROUTES_END */}";

  const routeRegex = new RegExp(
    `(${escapeRegex(routeMarkerStart)})([\\s\\S]*?)(${escapeRegex(routeMarkerEnd)})`,
  );

  if (routeLines.length > 0) {
    const routeBlock = `${routeMarkerStart}\n${routeLines.join("\n")}\n                ${routeMarkerEnd}`;
    content = content.replace(routeRegex, routeBlock);
  }

  writeFileSync(appPath, content);
  console.log(`Updated ${appPath}`);
}

function syncNavigation(manifest: Manifest): void {
  const navPath = join(ROOT, "src/layout/nav.ts");
  let content = readFileSync(navPath, "utf-8");

  // Navigation requires proper NavSection structure with icon imports
  // AI should manually update nav.ts when adding pages
  // This function just ensures the markers exist and are clean

  const navMarkerStart = "/* AI_GENERATED_NAV_START */";
  const navMarkerEnd = "/* AI_GENERATED_NAV_END */";

  const navRegex = new RegExp(
    `(${escapeRegex(navMarkerStart)})([\\s\\S]*?)(${escapeRegex(navMarkerEnd)})`,
  );

  // Keep markers clean (empty) - AI adds nav items manually
  const navBlock = `${navMarkerStart}\n  ${navMarkerEnd}`;
  content = content.replace(navRegex, navBlock);

  writeFileSync(navPath, content);
  console.log(`Updated ${navPath}`);
}

function escapeRegex(str: string): string {
  return str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

// Main
const manifest = loadManifest();

// Update lastModified
manifest.lastModified = new Date().toISOString();
writeFileSync(join(ROOT, "app-manifest.json"), JSON.stringify(manifest, null, 2));

// Generate GENERATED.md
const markdown = generateMarkdown(manifest);
writeFileSync(join(ROOT, "GENERATED.md"), markdown);
console.log("Updated GENERATED.md");

// Sync routes and navigation
syncRoutes(manifest);
syncNavigation(manifest);

console.log("Manifest sync complete!");
