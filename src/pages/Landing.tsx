import { Link, Navigate } from "react-router-dom";
import { Button } from "@/components/ui/Button";
import { ArrowRight, Zap, Shield, Clock } from "lucide-react";
import { useAuth } from "@/lib/auth";
import { useBranding, interpolate } from "@/lib/branding";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Zap,
  Shield,
  Clock,
};

/**
 * Landing Page (Public)
 *
 * Marketing/welcome page shown to unauthenticated users.
 * All copy comes from app-manifest.json branding section.
 */
export function Landing() {
  const { isAuthenticated, isLoading } = useAuth();
  const branding = useBranding();

  // Redirect authenticated users to dashboard
  if (!isLoading && isAuthenticated) {
    return <Navigate to="/dashboard" replace />;
  }

  return (
    <div className="flex min-h-screen flex-col">
      {/* Header */}
      <header className="border-b border-[var(--color-border)] bg-[var(--color-bg)]">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
          <Link to="/" className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--color-primary)]">
              <span className="text-sm font-bold text-[var(--color-primary-fg)]">
                {branding.logo.text}
              </span>
            </div>
            <span className="text-xl font-bold">{branding.companyName}</span>
          </Link>
          <div className="flex items-center gap-4">
            <Button variant="ghost" asChild>
              <Link to="/signin">{branding.cta.secondary}</Link>
            </Button>
            <Button asChild>
              <Link to="/signup">Get Started</Link>
            </Button>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="flex flex-1 flex-col items-center justify-center px-4 py-16 text-center">
        <h1 className="max-w-3xl text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl">
          {branding.tagline.split("AI-powered").map((part, i) =>
            i === 0 ? (
              <span key={i}>
                {part}
                <span className="text-[var(--color-primary)]">AI-powered</span>
              </span>
            ) : (
              <span key={i}>{part}</span>
            )
          )}
        </h1>
        <p className="mt-6 max-w-2xl text-lg text-[var(--color-muted-fg)]">
          {branding.description}
        </p>
        <div className="mt-10 flex gap-4">
          <Button size="lg" asChild>
            <Link to="/signup">
              {branding.cta.primary} <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
          <Button size="lg" variant="outline" asChild>
            <Link to="/signin">{branding.cta.secondary}</Link>
          </Button>
        </div>
      </section>

      {/* Features */}
      <section className="border-t border-[var(--color-border)] bg-[var(--color-muted)] py-16">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="text-center text-2xl font-bold">
            Why {branding.companyName}?
          </h2>
          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {branding.features.map((feature, i) => (
              <FeatureCard
                key={i}
                icon={iconMap[feature.icon] || Zap}
                title={feature.title}
                description={feature.description}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[var(--color-border)] py-8">
        <div className="mx-auto max-w-6xl px-4 text-center text-sm text-[var(--color-muted-fg)]">
          {interpolate(branding.footer.copyright)}
        </div>
      </footer>
    </div>
  );
}

function FeatureCard({
  icon: Icon,
  title,
  description,
}: {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  description: string;
}) {
  return (
    <div className="flex flex-col items-center text-center">
      <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-[var(--color-primary)]">
        <Icon className="h-6 w-6 text-[var(--color-primary-fg)]" />
      </div>
      <h3 className="mt-4 text-lg font-semibold">{title}</h3>
      <p className="mt-2 text-sm text-[var(--color-muted-fg)]">{description}</p>
    </div>
  );
}
