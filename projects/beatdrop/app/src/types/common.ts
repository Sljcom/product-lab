export type AsyncState<T> =
  | { status: "idle" }
  | { status: "loading" }
  | { status: "success"; data: T }
  | { status: "error"; error: string };

export interface Toast {
  id: string;
  message: string;
  type: "success" | "error" | "info" | "warning";
}
