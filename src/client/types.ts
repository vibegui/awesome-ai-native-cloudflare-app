// State of the MCP-App bridge (see context.tsx). Tool result shapes are not
// mirrored here: views import them from the server with `import type`.

export type McpStatus =
  | "initializing"
  | "connected"
  | "tool-input"
  | "tool-result"
  | "tool-cancelled"
  | "error";

export interface McpState<TInput = unknown, TResult = unknown> {
  status: McpStatus;
  toolName?: string;
  toolInput?: TInput;
  toolResult?: TResult;
  error?: string;
}

export const INITIAL_STATE: McpState = { status: "initializing" };
