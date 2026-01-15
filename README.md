# App Scaffold

A **golden master** React + Vite scaffold designed for AI-powered app generation. AI clones this template and customizes it to build fully functional applications.

## What This Is

This scaffold provides:

- **Complete auth flow** - Landing, Sign In, Sign Up, Forgot Password pages
- **Protected dashboard shell** - Sidebar navigation, header, theme switching
- **Design token system** - Semantic CSS variables for easy theming
- **Centralized branding** - All copy in `app-manifest.json` for easy customization
- **Type-safe API client** - With auth providers and error handling
- **AI contract** - Clear rules for what AI can/cannot modify

## Quick Start

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Type check
npm run typecheck

# Sync manifest → routes/nav
npm run sync-manifest
```

## Customizing Your App

### 1. Update Branding

Edit `app-manifest.json`:

```json
{
  "name": "Your App Name",
  "slug": "your-app",
  "branding": {
    "companyName": "Your Company",
    "tagline": "Your tagline",
    "logo": { "text": "Y" },
    ...
  }
}
```

### 2. Configure API

Edit `.env.local`:

```bash
VITE_API_BASE_URL=https://your-api.com
```

### 3. Add Pages

AI-generated pages go in `src/pages/_ai_generated/`. After adding pages, update `app-manifest.json` and run:

```bash
npm run sync-manifest
```

## Project Structure

```
app-scaffold/
├── app-manifest.json      # App config, branding, pages, nav
├── AI_CONTRACT.md         # Rules for AI modifications
├── GENERATED.md           # Auto-generated app summary
├── src/
│   ├── pages/             # Route pages
│   │   ├── _ai_generated/ # AI adds pages here
│   │   ├── Landing.tsx    # Public landing
│   │   ├── SignIn.tsx     # Auth pages
│   │   └── Home.tsx       # Dashboard
│   ├── layout/            # App shell components
│   ├── components/ui/     # Reusable UI primitives
│   ├── lib/
│   │   ├── api/           # API client + auth providers
│   │   ├── auth/          # Auth context + protected routes
│   │   └── branding/      # Branding context from manifest
│   └── styles/
│       └── tokens.css     # Design tokens
└── scripts/
    └── sync-manifest.ts   # Syncs manifest → routes/nav
```

## For AI Agents

**Read `AI_CONTRACT.md` first.** It defines:

- What you CAN modify (pages, manifest, tokens)
- What you CANNOT modify (core layout, auth flow)
- Approved patterns for API calls, routing, styling

**Read `app-manifest.json` before generating.** It contains:

- Current pages and routes
- Available UI components
- API endpoints to use
- Branding/copy to reference

## Tech Stack

- **Vite** - Fast builds
- **React 18** - UI framework
- **TypeScript** - Type safety
- **TanStack Query** - Data fetching
- **React Router** - Client routing
- **Tailwind CSS v4** - Styling
- **Radix UI** - Accessible primitives
- **Zod** - Runtime validation
- **Biome** - Linting/formatting
