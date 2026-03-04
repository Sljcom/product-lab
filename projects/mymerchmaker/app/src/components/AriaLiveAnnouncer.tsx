"use client";

import { createContext, useContext, useCallback, useState, useRef } from "react";

interface AnnouncerContextValue {
  announce: (message: string, priority?: "polite" | "assertive") => void;
}

const AnnouncerContext = createContext<AnnouncerContextValue>({
  announce: () => {},
});

export function useAnnounce() {
  return useContext(AnnouncerContext);
}

interface AriaLiveAnnouncerProps {
  children: React.ReactNode;
}

/**
 * Provides an accessible ARIA live region for screen reader announcements.
 * Renders two visually-hidden live regions (polite + assertive) that
 * screen readers monitor for changes.
 *
 * Usage: Call `announce("message")` from any descendant component via
 * the `useAnnounce` hook. Messages are cleared after 5 seconds to avoid
 * stale announcements on re-read.
 */
export function AriaLiveAnnouncer({ children }: AriaLiveAnnouncerProps) {
  const [politeMessage, setPoliteMessage] = useState("");
  const [assertiveMessage, setAssertiveMessage] = useState("");
  const politeTimer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const assertiveTimer = useRef<ReturnType<typeof setTimeout>>(undefined);

  const announce = useCallback((message: string, priority: "polite" | "assertive" = "polite") => {
    if (priority === "assertive") {
      // Clear first to ensure re-announcement of the same message
      setAssertiveMessage("");
      clearTimeout(assertiveTimer.current);
      requestAnimationFrame(() => {
        setAssertiveMessage(message);
        assertiveTimer.current = setTimeout(() => setAssertiveMessage(""), 5000);
      });
    } else {
      setPoliteMessage("");
      clearTimeout(politeTimer.current);
      requestAnimationFrame(() => {
        setPoliteMessage(message);
        politeTimer.current = setTimeout(() => setPoliteMessage(""), 5000);
      });
    }
  }, []);

  return (
    <AnnouncerContext.Provider value={{ announce }}>
      {children}
      {/* Visually hidden live regions — positioned off-screen for screen readers only */}
      <div
        role="status"
        aria-live="polite"
        aria-atomic="true"
        className="sr-only"
      >
        {politeMessage}
      </div>
      <div
        role="alert"
        aria-live="assertive"
        aria-atomic="true"
        className="sr-only"
      >
        {assertiveMessage}
      </div>
    </AnnouncerContext.Provider>
  );
}
