import {
  NetworkError,
  UnauthorizedError,
  normalizeError,
  type ApiError,
} from "./errors";
import type { AuthProvider } from "./auth/types";
import { SessionAuth } from "./auth/SessionAuth";

/**
 * API Client Configuration
 */
interface ApiClientConfig {
  baseUrl: string;
  authProvider: AuthProvider;
  defaultHeaders?: Record<string, string>;
  onError?: (error: ApiError) => void;
}

/**
 * Request options for API calls
 */
interface RequestOptions {
  headers?: Record<string, string>;
  signal?: AbortSignal;
  idempotencyKey?: string;
}

/**
 * Create a configured API client instance
 */
function createApiClient(config: ApiClientConfig) {
  const { baseUrl, authProvider, defaultHeaders = {}, onError } = config;

  async function request<T>(
    method: string,
    path: string,
    body?: unknown,
    options: RequestOptions = {},
  ): Promise<T> {
    const url = `${baseUrl}${path}`;

    const headers: Record<string, string> = {
      "Content-Type": "application/json",
      Accept: "application/json",
      ...defaultHeaders,
      ...authProvider.getAuthHeaders(),
      ...options.headers,
    };

    // Add idempotency key for POST requests
    if (options.idempotencyKey && method === "POST") {
      headers["Idempotency-Key"] = options.idempotencyKey;
    }

    // Add request ID for tracing
    headers["X-Request-ID"] = crypto.randomUUID();

    try {
      const response = await fetch(url, {
        method,
        headers,
        body: body ? JSON.stringify(body) : undefined,
        credentials: "include", // Include cookies for session auth
        signal: options.signal,
      });

      // Handle no-content responses
      if (response.status === 204) {
        return undefined as T;
      }

      // Parse response body
      let responseBody: unknown;
      const contentType = response.headers.get("content-type");
      if (contentType?.includes("application/json")) {
        responseBody = await response.json();
      } else {
        responseBody = await response.text();
      }

      // Handle errors
      if (!response.ok) {
        const error = normalizeError(response.status, responseBody);

        // Call auth error handler for 401
        if (response.status === 401) {
          authProvider.onAuthError?.();
        }

        // Call global error handler
        onError?.(error);

        throw error;
      }

      return responseBody as T;
    } catch (error) {
      // Re-throw API errors
      if (error instanceof UnauthorizedError || error instanceof Error && error.name.endsWith("Error")) {
        throw error;
      }

      // Wrap network errors
      const networkError = new NetworkError(
        error instanceof Error ? error.message : "Network request failed",
      );
      onError?.(networkError);
      throw networkError;
    }
  }

  return {
    get: <T>(path: string, options?: RequestOptions) =>
      request<T>("GET", path, undefined, options),

    post: <T>(path: string, body?: unknown, options?: RequestOptions) =>
      request<T>("POST", path, body, options),

    put: <T>(path: string, body?: unknown, options?: RequestOptions) =>
      request<T>("PUT", path, body, options),

    patch: <T>(path: string, body?: unknown, options?: RequestOptions) =>
      request<T>("PATCH", path, body, options),

    delete: <T>(path: string, options?: RequestOptions) =>
      request<T>("DELETE", path, undefined, options),
  };
}

/**
 * Default API client instance
 *
 * Uses environment variable for base URL and session auth by default.
 * Override auth provider as needed.
 */
export const apiClient = createApiClient({
  baseUrl: import.meta.env.VITE_API_BASE_URL || "",
  authProvider: new SessionAuth(),
});

/**
 * Create a custom API client with different configuration
 */
export { createApiClient };
export type { ApiClientConfig, RequestOptions };
