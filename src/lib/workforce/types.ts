/**
 * Workforce SDK Types
 *
 * These match the MinuteWork Workforce API response schemas.
 */

export interface WorkforceRunResult {
  success: boolean;
  run_id: string | null;
  status: "pending" | "queued" | "running" | "completed" | "failed";
  error?: string;
  job_id?: string;
  workflow_id?: string;
  result?: Record<string, unknown>;
  plan?: ExecutionPlan;
}

export interface ExecutionPlan {
  steps: ExecutionStep[];
  estimated_duration_seconds?: number;
}

export interface ExecutionStep {
  engine: string;
  method: string;
  args: Record<string, unknown>;
  description?: string;
}

export interface WorkforceRun {
  id: string;
  status: "pending" | "queued" | "running" | "completed" | "failed";
  goal: string;
  created_at: string;
  started_at?: string;
  completed_at?: string;
  error?: string;
  workflow_id?: string;
  result?: Record<string, unknown>;
}

export interface WorkforceDoRequest {
  goal: string;
  context?: Record<string, unknown>;
  dry_run?: boolean;
  explain?: boolean;
  model?: string;
  session_id?: string;
  enrich_context?: boolean;
}

export interface PaginatedResponse<T> {
  count: number;
  next: string | null;
  previous: string | null;
  results: T[];
}
