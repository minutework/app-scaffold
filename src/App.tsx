import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { ThemeProvider } from "@/theme/ThemeProvider";
import { ToastProvider } from "@/components/ui/Toast";
import { BrandingProvider } from "@/lib/branding";
import { AuthProvider, ProtectedRoute } from "@/lib/auth";
import { AppShell } from "@/layout/AppShell";
import { Home } from "@/pages/Home";
import { NotFound } from "@/pages/NotFound";
import { Landing } from "@/pages/Landing";
import { SignIn } from "@/pages/SignIn";
import { SignUp } from "@/pages/SignUp";
import { ForgotPassword } from "@/pages/ForgotPassword";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5, // 5 minutes
      retry: 1,
    },
  },
});

export function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider defaultTheme="default">
        <ToastProvider>
          <BrandingProvider>
            <AuthProvider>
              <BrowserRouter>
              <Routes>
                {/* Public routes (no auth required) */}
                <Route path="/" element={<Landing />} />
                <Route path="/signin" element={<SignIn />} />
                <Route path="/signup" element={<SignUp />} />
                <Route path="/forgot-password" element={<ForgotPassword />} />

                {/* Protected routes (inside AppShell) */}
                <Route
                  element={
                    <ProtectedRoute>
                      <AppShell />
                    </ProtectedRoute>
                  }
                >
                  <Route path="/dashboard" element={<Home />} />
                  {/* AI_GENERATED_ROUTES_START */}
                  {/* AI_GENERATED_ROUTES_END */}
                  <Route path="*" element={<NotFound />} />
                </Route>
              </Routes>
              </BrowserRouter>
            </AuthProvider>
          </BrandingProvider>
        </ToastProvider>
      </ThemeProvider>
    </QueryClientProvider>
  );
}
