# Generated App Summary

> **This file is auto-updated by the App Builder.** Do not edit manually.

## App Info

| Field | Value |
|-------|-------|
| Name | My App |
| Slug | my-app |
| Scaffold Version | 0.1.0 |
| Generated | (not yet generated) |
| Last Modified | 2026-01-15T02:40:48.994Z |

## Pages

| Page | Route | Generated | Description |
|------|-------|-----------|-------------|
| Landing | `/` | No | Public landing/marketing page |
| SignIn | `/signin` | No | User sign in page |
| SignUp | `/signup` | No | User registration page |
| ForgotPassword | `/forgot-password` | No | Password reset request page |
| Dashboard | `/dashboard` | No | Dashboard/home page (authenticated) |
| NotFound | `*` | No | 404 error page |

## Navigation

| Label | Route | Section |
|-------|-------|---------|
| Dashboard | `/dashboard` | - |
| Settings | `/settings` | Settings |

## Engines Used

None configured yet.

## Features

| Feature | Enabled |
|---------|---------|
| workforce Chat | No |
| notifications | No |
| dark Mode | Yes |

## API Endpoints

### Workforce
- `/api/v1/workforce/do/` - do
- `/api/v1/workforce/runs/` - runs
- `/api/v1/workforce/runs/{id}/` - runDetail

### Resources
None configured yet.

## Components

### Built-in UI
Button, Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter, Input, Badge, Toast

### Custom (AI-Generated)
None yet.

---

## How This File Updates

When the App Builder generates new code, it:

1. Updates `app-manifest.json` with the new page/component/route
2. Regenerates this `GENERATED.md` from the manifest
3. Updates `src/App.tsx` routes (between markers)
4. Updates `src/layout/nav.ts` navigation (between markers)

This ensures AI always knows the current app state before generating more code.