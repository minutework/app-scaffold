import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { useTheme } from "@/theme";

/**
 * Home Page
 *
 * Example page demonstrating scaffold patterns.
 * AI-generated pages should follow similar structure.
 */
export function Home() {
  const { theme } = useTheme();

  return (
    <div className="flex flex-col gap-6">
      {/* Page header */}
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Welcome</h1>
        <p className="text-[var(--color-muted-fg)]">
          This is the MinuteWork App Scaffold — a starting point for AI-generated apps.
        </p>
      </div>

      {/* Stats cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        <Card>
          <CardHeader className="pb-2">
            <CardDescription>Current Theme</CardDescription>
            <CardTitle className="text-4xl">{theme}</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-xs text-[var(--color-muted-fg)]">
              Click the moon/sun icon in the header to cycle themes
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardDescription>SDK Ready</CardDescription>
            <CardTitle className="flex items-center gap-2">
              Workforce
              <Badge variant="success">Connected</Badge>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-xs text-[var(--color-muted-fg)]">
              Use useWorkforceExecute() to run goals
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardDescription>Design Tokens</CardDescription>
            <CardTitle className="text-4xl">3</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-xs text-[var(--color-muted-fg)]">
              default, dark, brand-example themes available
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Quick actions */}
      <Card>
        <CardHeader>
          <CardTitle>Quick Start</CardTitle>
          <CardDescription>
            This scaffold is ready for AI code generation. Key patterns:
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-4">
          <div className="grid gap-2 text-sm">
            <div className="flex items-center gap-2">
              <Badge variant="outline">Pages</Badge>
              <span>Add new pages to <code>src/pages/_ai_generated/</code></span>
            </div>
            <div className="flex items-center gap-2">
              <Badge variant="outline">Routes</Badge>
              <span>Routes are registered in <code>src/App.tsx</code></span>
            </div>
            <div className="flex items-center gap-2">
              <Badge variant="outline">Navigation</Badge>
              <span>Nav items defined in <code>src/layout/nav.ts</code></span>
            </div>
            <div className="flex items-center gap-2">
              <Badge variant="outline">API</Badge>
              <span>Use <code>apiClient</code> or <code>useWorkforceExecute()</code></span>
            </div>
            <div className="flex items-center gap-2">
              <Badge variant="outline">Theming</Badge>
              <span>All colors via CSS variables in <code>tokens.css</code></span>
            </div>
          </div>

          <div className="flex gap-2">
            <Button>Get Started</Button>
            <Button variant="outline">View Docs</Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
