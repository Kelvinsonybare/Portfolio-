import type { ResultKind } from "./types";

/** Plain labels for what each headline figure is. */
export const RESULT_KIND: Record<ResultKind, string> = {
  result: "Business result",
  spec: "Design spec",
  test: "Test result",
  scope: "Scope",
  context: "Market context",
  status: "Status",
  role: "My role",
};

/** Status, worded so a prototype never reads as a launched product. */
export function statusLabel(status?: string): string | undefined {
  if (!status) return undefined;
  if (status === "Live") return "Live product";
  return status;
}
