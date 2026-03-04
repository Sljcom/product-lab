type ToastType = "success" | "error" | "info";

let addToastFn: ((message: string, type: ToastType) => void) | null = null;

export function toast(message: string, type: ToastType = "info") {
  addToastFn?.(message, type);
}

export function setToastHandler(
  handler: ((message: string, type: ToastType) => void) | null
) {
  addToastFn = handler;
}

export type { ToastType };
