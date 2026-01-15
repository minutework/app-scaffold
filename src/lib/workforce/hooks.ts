import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { executeGoal, getRunStatus, listRuns, generateIdempotencyKey } from "./client";
import type { WorkforceDoRequest, WorkforceRunResult } from "./types";

/**
 * Query Keys for Workforce
 */
export const workforceKeys = {
  all: ["workforce"] as const,
  runs: () => [...workforceKeys.all, "runs"] as const,
  runsList: (params?: { status?: string }) => [...workforceKeys.runs(), "list", params] as const,
  run: (id: string) => [...workforceKeys.runs(), id] as const,
};

/**
 * Hook to execute a Workforce goal
 *
 * @example
 * const { mutate: execute, isPending } = useWorkforceExecute();
 * execute({ goal: "Create a workstream for...", context: { entity_id: "..." } });
 */
export function useWorkforceExecute(options?: {
  onSuccess?: (result: WorkforceRunResult) => void;
  onError?: (error: Error) => void;
}) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (request: WorkforceDoRequest & { idempotencyKey?: string }) => {
      const key = request.idempotencyKey || generateIdempotencyKey();
      return executeGoal(request, key);
    },
    onSuccess: (result) => {
      // Invalidate runs list to show the new run
      queryClient.invalidateQueries({ queryKey: workforceKeys.runs() });
      options?.onSuccess?.(result);
    },
    onError: options?.onError,
  });
}

/**
 * Hook to get Workforce run status
 *
 * @param runId - The run ID to track
 * @param options - Query options
 *
 * @example
 * const { data: run, isLoading } = useWorkforceRun(runId);
 */
export function useWorkforceRun(
  runId: string | null,
  options?: {
    enabled?: boolean;
    refetchInterval?: number | false;
  },
) {
  return useQuery({
    queryKey: workforceKeys.run(runId || ""),
    queryFn: () => getRunStatus(runId!),
    enabled: Boolean(runId) && (options?.enabled ?? true),
    refetchInterval: options?.refetchInterval,
  });
}

/**
 * Hook to poll a run until completion
 *
 * Automatically stops polling when run completes or fails.
 *
 * @example
 * const { data: run } = useWorkforceRunPolling(runId);
 */
export function useWorkforceRunPolling(runId: string | null) {
  const query = useWorkforceRun(runId);
  const { data } = query;

  // Determine if we should keep polling
  const shouldPoll =
    data && data.status !== "completed" && data.status !== "failed";

  return useWorkforceRun(runId, {
    refetchInterval: shouldPoll ? 2000 : false,
  });
}

/**
 * Hook to list Workforce runs
 *
 * @example
 * const { data: runs } = useWorkforceRuns({ status: "completed" });
 */
export function useWorkforceRuns(params?: { status?: string; limit?: number; offset?: number }) {
  return useQuery({
    queryKey: workforceKeys.runsList(params),
    queryFn: () => listRuns(params),
  });
}
