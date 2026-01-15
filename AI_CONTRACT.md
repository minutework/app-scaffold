# AI Code Generation Contract

This document defines the rules and boundaries for AI-generated code in this scaffold.

---

## Before You Generate: Read the Manifest

**ALWAYS read `app-manifest.json` first** to understand what already exists:

```json
// app-manifest.json contains:
{
  "pages": [...],        // What pages exist and their routes
  "navigation": [...],   // Current nav structure  
  "engines": {...},      // MinuteWork engines in use
  "components": {...},   // Available components
  "apiEndpoints": {...}  // API endpoints being used
}
```

This prevents:
- Duplicate pages/routes
- Conflicting navigation
- Missing engine dependencies
- Reinventing existing components

---

## Allowed Edits (AI CAN modify)

### 1. Pages (`src/pages/_ai_generated/`)

AI can create new page components here. Each page should:

- Export a default component or named export
- Use existing UI components from `@/components/ui`
- Use SDK hooks from `@/lib/workforce` or `@/lib/api`
- Follow the pattern in `src/pages/Home.tsx`

**Template:**

```tsx
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { useWorkforceExecute } from "@/lib/workforce";

export function MyNewPage() {
  const { mutate: execute, isPending } = useWorkforceExecute();

  return (
    <div className="flex flex-col gap-6">
      <h1 className="text-3xl font-bold">Page Title</h1>
      {/* Page content */}
    </div>
  );
}
```

### 2. Routes (`src/App.tsx`)

AI can add routes between the `AI_GENERATED_ROUTES_START` and `AI_GENERATED_ROUTES_END` comments:

```tsx
{/* AI_GENERATED_ROUTES_START */}
<Route path="/my-page" element={<MyNewPage />} />
{/* AI_GENERATED_ROUTES_END */}
```

### 3. Navigation (`src/layout/nav.ts`)

AI can add nav items between the `AI_GENERATED_NAV_START` and `AI_GENERATED_NAV_END` comments:

```ts
/* AI_GENERATED_NAV_START */
{ label: "My Page", href: "/my-page", icon: FileText },
/* AI_GENERATED_NAV_END */
```

### 4. Theme Tokens (`src/styles/tokens.css`)

AI can add new theme variations by duplicating an existing theme block:

```css
[data-theme="custom-brand"] {
  --color-primary: #...;
  /* ... */
}
```

### 5. Resource Clients (`src/lib/resources/`)

AI can create new typed API clients for resources:

```ts
// src/lib/resources/workstreams.ts
import { apiClient } from "@/lib/api";

export interface Workstream {
  id: string;
  title: string;
  // ...
}

export async function listWorkstreams() {
  return apiClient.get<Workstream[]>("/api/v1/workstreams/");
}
```

---

## Forbidden Edits (AI MUST NOT modify)

### 1. Core API Client (`src/lib/api/apiClient.ts`)

This file contains the base fetch wrapper and error handling.
Modifying it could break all API calls.

### 2. Auth Internals (`src/lib/api/auth/`)

Auth providers contain security-sensitive code.
AI should use the existing providers, not modify them.

### 3. Build Configs

- `vite.config.ts`
- `tsconfig.json`
- `biome.json`
- `postcss.config.js`

These affect the entire build. Changes here could break the app.

### 4. Theme Provider (`src/theme/ThemeProvider.tsx`)

Core theming logic. Modify tokens.css instead.

### 5. Layout Structure (`src/layout/*.tsx`)

The AppShell, Sidebar, Header are stable. AI should add nav items via `nav.ts`.

---

## Approved Patterns

### Creating a New Page

1. Create file in `src/pages/_ai_generated/MyPage.tsx`
2. Add route in `src/App.tsx` (between markers)
3. Add nav item in `src/layout/nav.ts` (between markers)

### Calling the API

```tsx
// For Workforce goals
const { mutate: execute } = useWorkforceExecute();
execute({ goal: "Create a workstream for X", context: { entity_id: "..." } });

// For resource endpoints
import { apiClient } from "@/lib/api";
const data = await apiClient.get("/api/v1/workstreams/");
```

### Handling Loading States

```tsx
const { data, isLoading, error } = useQuery({...});

if (isLoading) return <div>Loading...</div>;
if (error) return <div>Error: {error.message}</div>;
return <div>{/* render data */}</div>;
```

### Using Design Tokens

Always use CSS variables, never hardcoded colors:

```tsx
// ✅ Good
className="bg-[var(--color-primary)] text-[var(--color-primary-fg)]"

// ❌ Bad
className="bg-blue-500 text-white"
```

---

## File Ownership Summary

| Path | Owner | AI Can Edit |
|------|-------|-------------|
| `app-manifest.json` | AI | ✅ Update after generating |
| `src/pages/_ai_generated/` | AI | ✅ Create/Edit |
| `src/App.tsx` (between markers) | AI | ✅ Add routes |
| `src/layout/nav.ts` (between markers) | AI | ✅ Add nav items |
| `src/styles/tokens.css` | AI | ✅ Add themes |
| `src/lib/resources/` | AI | ✅ Create clients |
| `GENERATED.md` | Script | ❌ (auto-generated) |
| `src/lib/api/apiClient.ts` | Human | ❌ |
| `src/lib/api/auth/` | Human | ❌ |
| `src/theme/ThemeProvider.tsx` | Human | ❌ |
| `src/layout/*.tsx` | Human | ❌ |
| `*.config.*` | Human | ❌ |

---

## After Generating: Update the Manifest

After creating new pages/components, **update `app-manifest.json`**:

```bash
# Option 1: Run sync script (updates GENERATED.md, routes, nav)
npm run sync-manifest

# Option 2: Manually update app-manifest.json
# Then run sync to propagate changes
```

### Adding a New Page

1. Create the page file in `src/pages/_ai_generated/`
2. Add entry to `app-manifest.json`:
   ```json
   {
     "pages": [
       ...existing,
       {
         "name": "MyNewPage",
         "route": "/my-page",
         "file": "src/pages/_ai_generated/MyNewPage.tsx",
         "description": "Description of what this page does",
         "generated": true,
         "dataSources": ["/api/v1/some-resource/"],
         "actions": ["workforce.do: Create X"]
       }
     ]
   }
   ```
3. Add navigation entry:
   ```json
   {
     "navigation": [
       ...existing,
       {
         "label": "My Page",
         "href": "/my-page",
         "icon": "FileText",
         "section": null
       }
     ]
   }
   ```
4. Run `npm run sync-manifest`

### Adding a New Engine Dependency

When using a new MinuteWork engine:

```json
{
  "engines": {
    "required": ["idp", "course"],  // App won't work without these
    "optional": ["gamification"]     // Nice to have
  }
}
```

### Adding API Endpoints

```json
{
  "apiEndpoints": {
    "resources": {
      "idpPlans": "/api/v1/idp/plans/",
      "courses": "/api/v1/course/courses/"
    }
  }
}
```
