import { apiClient } from "@/lib/api";
import type {
  WorkforceDoRequest,
  WorkforceRun,
  WorkforceRunResult,
  PaginatedResponse,
} from "./types";

/**
 * Workforce SDK Client
 *
 * Communicates with MinuteWork's Workforce API for goal-oriented orchestration.
 */

/**
 * Execute a goal using AI-orchestrated engine calls
 *
 * @param request - Goal and context for execution
 * @param idempotencyKey - Required for POST requests
 * @returns Execution result with run_id for tracking
 */
export async function executeGoal(
  request: WorkforceDoRequest,
  idempotencyKey: string,
): Promise<WorkforceRunResult> {
  return apiClient.post<WorkforceRunResult>("/api/v1/workforce/do/", request, {
    idempotencyKey,
  });
}

/**
 * Get the status of a Workforce run
 *
 * @param runId - The run ID returned from executeGoal
 * @returns Current run status and result
 */
export async function getRunStatus(runId: string): Promise<WorkforceRun> {
  return apiClient.get<WorkforceRun>(`/api/v1/workforce/runs/${runId}/`);
}

/**
 * List all Workforce runs for the current tenant
 *
 * @param params - Pagination parameters
 * @returns Paginated list of runs
 */
export async function listRuns(params?: {
  limit?: number;
  offset?: number;
  status?: string;
}): Promise<PaginatedResponse<WorkforceRun>> {
  const searchParams = new URLSearchParams();
  if (params?.limit) searchParams.set("limit", String(params.limit));
  if (params?.offset) searchParams.set("offset", String(params.offset));
  if (params?.status) searchParams.set("status", params.status);

  const query = searchParams.toString();
  const path = query ? `/api/v1/workforce/runs/?${query}` : "/api/v1/workforce/runs/";

  return apiClient.get<PaginatedResponse<WorkforceRun>>(path);
}

/**
 * Generate a unique idempotency key
 *
 * Use this when you don't have a natural key for the operation.
 */
export function generateIdempotencyKey(): string {
  return crypto.randomUUID();
}
