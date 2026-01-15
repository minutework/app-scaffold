import type { AuthProvider } from "./types";

/**
 * Session-based Auth (Cookie)
 *
 * Recommended for same-site hosted apps.
 * Relies on Django session cookie (HttpOnly, Secure).
 */
export class SessionAuth implements AuthProvider {
  getAuthHeaders(): Record<string, string> {
    // Session auth uses cookies, no explicit header needed
    // Just ensure credentials: "include" on fetch
    return {};
  }

  onAuthError(): void {
    // Redirect to login
    window.location.href = "/login";
  }
}
