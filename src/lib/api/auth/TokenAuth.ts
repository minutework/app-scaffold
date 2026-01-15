import type { AuthProvider } from "./types";

/**
 * Token-based Auth
 *
 * For apps that use short-lived access tokens (e.g., from token exchange).
 * Stores token in memory (not localStorage for security).
 */
export class TokenAuth implements AuthProvider {
  private accessToken: string | null = null;
  private onTokenExpired?: () => void;

  constructor(options?: { onTokenExpired?: () => void }) {
    this.onTokenExpired = options?.onTokenExpired;
  }

  setToken(token: string): void {
    this.accessToken = token;
  }

  clearToken(): void {
    this.accessToken = null;
  }

  getAuthHeaders(): Record<string, string> {
    if (!this.accessToken) {
      return {};
    }
    return {
      Authorization: `Bearer ${this.accessToken}`,
    };
  }

  onAuthError(): void {
    this.clearToken();
    this.onTokenExpired?.();
  }
}
