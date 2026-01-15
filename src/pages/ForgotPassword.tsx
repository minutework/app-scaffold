import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/Card";
import { apiClient } from "@/lib/api";
import { useBranding } from "@/lib/branding";
import { ArrowLeft, CheckCircle } from "lucide-react";

/**
 * Forgot Password Page
 *
 * Handles password reset request via MinuteWork API.
 * All copy comes from app-manifest.json branding section.
 */
export function ForgotPassword() {
  const branding = useBranding();
  const [isLoading, setIsLoading] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [email, setEmail] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      await apiClient.post("/api/v1/auth/forgot-password/", { email });
      setIsSubmitted(true);
    } catch {
      // Still show success to prevent email enumeration
      setIsSubmitted(true);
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
          <CardTitle className="text-2xl">{branding.auth.forgotPasswordTitle}</CardTitle>
          <CardDescription>{branding.auth.forgotPasswordDescription}</CardDescription>
        </CardHeader>
        <CardContent>
          {isSubmitted ? (
            <div className="flex flex-col items-center gap-4 py-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-green-100">
                <CheckCircle className="h-6 w-6 text-green-600" />
              </div>
              <div className="text-center">
                <h3 className="font-medium">Check your email</h3>
                <p className="mt-1 text-sm text-[var(--color-muted-fg)]">
                  If an account exists for {email}, you'll receive a password reset link.
                </p>
              </div>
              <Button variant="outline" asChild className="mt-4">
                <Link to="/signin">
                  <ArrowLeft className="mr-2 h-4 w-4" />
                  Back to sign in
                </Link>
              </Button>
            </div>
          ) : (
            <>
              <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                <div className="flex flex-col gap-2">
                  <label htmlFor="email" className="text-sm font-medium">
                    Email
                  </label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="you@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    autoComplete="email"
                  />
                </div>

                <Button type="submit" className="mt-2" disabled={isLoading}>
                  {isLoading ? "Sending..." : "Send Reset Link"}
                </Button>
              </form>

              <div className="mt-6 text-center">
                <Link
                  to="/signin"
                  className="inline-flex items-center text-sm text-[var(--color-link)] hover:underline"
                >
                  <ArrowLeft className="mr-1 h-4 w-4" />
                  Back to sign in
                </Link>
              </div>
            </>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
