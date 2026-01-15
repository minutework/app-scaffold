/**
 * Normalized API Errors
 *
 * All API failures are normalized into one of these types,
 * so UI can reliably render error states without guessing.
 */

export class ApiError extends Error {
  constructor(
    message: string,
    public status: number,
    public code?: string,
    public details?: Record<string, unknown>,
  ) {
    super(message);
    this.name = "ApiError";
  }
}

export class NetworkError extends ApiError {
  constructor(message = "Network request failed") {
    super(message, 0, "NETWORK_ERROR");
    this.name = "NetworkError";
  }
}

export class UnauthorizedError extends ApiError {
  constructor(message = "Authentication required") {
    super(message, 401, "UNAUTHORIZED");
    this.name = "UnauthorizedError";
  }
}

export class ForbiddenError extends ApiError {
  constructor(message = "Access denied") {
    super(message, 403, "FORBIDDEN");
    this.name = "ForbiddenError";
  }
}

export class NotFoundError extends ApiError {
  constructor(message = "Resource not found") {
    super(message, 404, "NOT_FOUND");
    this.name = "NotFoundError";
  }
}

export class ValidationError extends ApiError {
  constructor(
    message = "Validation failed",
    public fieldErrors?: Record<string, string[]>,
  ) {
    super(message, 400, "VALIDATION_ERROR", { fieldErrors });
    this.name = "ValidationError";
  }
}

export class ServerError extends ApiError {
  constructor(message = "Server error") {
    super(message, 500, "SERVER_ERROR");
    this.name = "ServerError";
  }
}

export class RateLimitError extends ApiError {
  constructor(
    message = "Rate limit exceeded",
    public retryAfter?: number,
  ) {
    super(message, 429, "RATE_LIMIT", { retryAfter });
    this.name = "RateLimitError";
  }
}

/**
 * Normalize any error response into a typed ApiError
 */
export function normalizeError(status: number, body?: unknown): ApiError {
  const message = extractMessage(body);

  switch (status) {
    case 400:
      return new ValidationError(message, extractFieldErrors(body));
    case 401:
      return new UnauthorizedError(message);
    case 403:
      return new ForbiddenError(message);
    case 404:
      return new NotFoundError(message);
    case 429:
      return new RateLimitError(message, extractRetryAfter(body));
    default:
      if (status >= 500) {
        return new ServerError(message);
      }
      return new ApiError(message, status);
  }
}

function extractMessage(body: unknown): string {
  if (!body || typeof body !== "object") return "Request failed";
  const obj = body as Record<string, unknown>;
  if (typeof obj.message === "string") return obj.message;
  if (typeof obj.detail === "string") return obj.detail;
  if (typeof obj.error === "string") return obj.error;
  return "Request failed";
}

function extractFieldErrors(body: unknown): Record<string, string[]> | undefined {
  if (!body || typeof body !== "object") return undefined;
  const obj = body as Record<string, unknown>;
  if (obj.fieldErrors && typeof obj.fieldErrors === "object") {
    return obj.fieldErrors as Record<string, string[]>;
  }
  if (obj.errors && typeof obj.errors === "object") {
    return obj.errors as Record<string, string[]>;
  }
  return undefined;
}

function extractRetryAfter(body: unknown): number | undefined {
  if (!body || typeof body !== "object") return undefined;
  const obj = body as Record<string, unknown>;
  if (typeof obj.retryAfter === "number") return obj.retryAfter;
  return undefined;
}
