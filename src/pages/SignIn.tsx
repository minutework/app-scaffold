import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/Card";
import { useToast } from "@/components/ui/Toast";
import { apiClient } from "@/lib/api";
import { useBranding } from "@/lib/branding";

/**
 * Sign In Page
 *
 * Handles user authentication via MinuteWork API.
 * All copy comes from app-manifest.json branding section.
 */
export function SignIn() {
  const navigate = useNavigate();
  const { toast } = useToast();
  const branding = useBranding();
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      await apiClient.post("/api/v1/auth/login/", {
        email: formData.email,
        password: formData.password,
      });

      toast({ title: "Welcome back!", variant: "success" });
      navigate("/dashboard");
    } catch (error) {
      toast({
        title: "Sign in failed",
        description: error instanceof Error ? error.message : "Please check your credentials",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-[var(--color-muted)] px-4">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <Link to="/" className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-[var(--color-primary)]">
            <span className="text-xl font-bold text-[var(--color-primary-fg)]">
              {branding.logo.text}
            </span>
          </Link>
          <CardTitle className="text-2xl">{branding.auth.signInTitle}</CardTitle>
          <CardDescription>{branding.auth.signInDescription}</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div className="flex flex-col gap-2">
              <label htmlFor="email" className="text-sm font-medium">
                Email
              </label>
              <Input
                id="email"
                type="email"
                placeholder="you@example.com"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                required
                autoComplete="email"
              />
            </div>

            <div className="flex flex-col gap-2">
              <div className="flex items-center justify-between">
                <label htmlFor="password" className="text-sm font-medium">
                  Password
                </label>
                <Link
                  to="/forgot-password"
                  className="text-sm text-[var(--color-link)] hover:underline"
                >
                  Forgot password?
                </Link>
              </div>
              <Input
                id="password"
                type="password"
                placeholder="••••••••"
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                required
                autoComplete="current-password"
              />
            </div>

            <Button type="submit" className="mt-2" disabled={isLoading}>
              {isLoading ? "Signing in..." : branding.cta.secondary}
            </Button>
          </form>

          <div className="mt-6 text-center text-sm text-[var(--color-muted-fg)]">
            Don't have an account?{" "}
            <Link to="/signup" className="text-[var(--color-link)] hover:underline">
              Sign up
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
