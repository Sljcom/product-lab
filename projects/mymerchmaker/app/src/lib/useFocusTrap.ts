import { useEffect, useRef, useCallback } from "react";

/**
 * Focusable element selector for focus trapping.
 * Matches all standard interactive elements that are visible and not disabled.
 */
const FOCUSABLE_SELECTOR = [
  'a[href]:not([tabindex="-1"])',
  'button:not([disabled]):not([tabindex="-1"])',
  'input:not([disabled]):not([tabindex="-1"])',
  'select:not([disabled]):not([tabindex="-1"])',
  'textarea:not([disabled]):not([tabindex="-1"])',
  '[tabindex]:not([tabindex="-1"])',
  '[contenteditable="true"]',
].join(", ");

/**
 * Returns a ref to attach to the modal container element.
 * When `active` is true:
 *   - Focus moves to the first focusable element inside the container
 *   - Tab / Shift+Tab cycle within the container
 *   - When deactivated, focus returns to the element that was focused before activation
 */
export function useFocusTrap<T extends HTMLElement = HTMLDivElement>(active: boolean) {
  const containerRef = useRef<T>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  const getFocusableElements = useCallback((): HTMLElement[] => {
    if (!containerRef.current) return [];
    const elements = containerRef.current.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR);
    // Filter out elements that are not visible (e.g. inside collapsed sections)
    return Array.from(elements).filter(
      (el) => el.offsetParent !== null || el.getAttribute("tabindex") !== null
    );
  }, []);

  useEffect(() => {
    if (!active) return;

    // Save the currently focused element to restore later
    previousFocusRef.current = document.activeElement as HTMLElement | null;

    // Focus the first focusable element inside the container, with a small
    // delay to allow framer-motion enter animations to start (elements
    // may not be mounted/visible immediately)
    const focusTimer = setTimeout(() => {
      const focusable = getFocusableElements();
      const firstEl = focusable[0];
      if (firstEl) {
        firstEl.focus();
      } else {
        // If no focusable children, focus the container itself
        containerRef.current?.focus();
      }
    }, 50);

    function handleKeyDown(e: KeyboardEvent) {
      if (e.key !== "Tab") return;

      const focusable = getFocusableElements();
      if (focusable.length === 0) return;

      const first = focusable[0] as HTMLElement;
      const last = focusable[focusable.length - 1] as HTMLElement;

      if (e.shiftKey) {
        // Shift+Tab: if focus is on the first element, wrap to last
        if (document.activeElement === first) {
          e.preventDefault();
          last.focus();
        }
      } else {
        // Tab: if focus is on the last element, wrap to first
        if (document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    }

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      clearTimeout(focusTimer);
      document.removeEventListener("keydown", handleKeyDown);

      // Restore focus to the element that was focused before the trap activated
      if (previousFocusRef.current && typeof previousFocusRef.current.focus === "function") {
        previousFocusRef.current.focus();
      }
    };
  }, [active, getFocusableElements]);

  return containerRef;
}
