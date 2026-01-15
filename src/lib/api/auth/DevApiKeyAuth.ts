import type { AuthProvider } from "./types";

/**
 * Dev API Key Auth
 *
 * FOR LOCAL DEVELOPMENT ONLY.
 * Uses VITE_DEV_API_KEY environment variable.
 *
 * NEVER use this in production - API keys in browser are insecure.
 */
export class DevApiKeyAuth implements AuthProvider {
  private apiKey: string;

  constructor() {
    const key = import.meta.env.VITE_DEV_API_KEY;
    if (!key) {
      console.warn(
        "DevApiKeyAuth: VITE_DEV_API_KEY not set. API calls will fail authentication.",
      );
    }
    this.apiKey = key || "";
  }

  getAuthHeaders(): Record<string, string> {
    if (!this.apiKey) {
      return {};
    }
    return {
      "X-API-Key": this.apiKey,
    };
  }

  onAuthError(): void {
    console.error("DevApiKeyAuth: Authentication failed. Check VITE_DEV_API_KEY.");
  }
}
