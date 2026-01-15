/**
 * Auth Provider Interface
 *
 * All auth adapters must implement this interface.
 * The apiClient uses getAuthHeaders() before each request.
 */
export interface AuthProvider {
  /**
   * Returns headers to include with API requests
   */
  getAuthHeaders(): Record<string, string>;

  /**
   * Called when API returns 401 Unauthorized
   * Use for redirecting to login, clearing tokens, etc.
   */
  onAuthError?(): void;

  /**
   * Optional: Get current identity info
   */
  getIdentity?(): { tenantId?: string; userId?: string } | null;
}
