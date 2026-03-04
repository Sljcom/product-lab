import { useEffect, useRef, useCallback } from "react";
import { useGameState } from "./useGameState";

const DAS_DELAY = 170; // ms before auto-repeat starts
const DAS_RATE = 50; // ms between auto-repeat moves

export function useGameInput() {
  const dasTimerRef = useRef<number | null>(null);
  const dasDirectionRef = useRef<"left" | "right" | null>(null);
  const dasActiveRef = useRef(false);
  const touchStartRef = useRef<{ x: number; y: number; time: number } | null>(null);

  const handleAction = useCallback((action: string) => {
    const state = useGameState.getState();
    if (state.phase !== "playing") return;

    switch (action) {
      case "left":
        state.moveLeft();
        break;
      case "right":
        state.moveRight();
        break;
      case "softDrop":
        state.softDrop();
        break;
      case "hardDrop":
        state.hardDrop();
        break;
      case "rotateCW":
        state.rotateCW();
        break;
      case "rotateCCW":
        state.rotateCCW();
        break;
      case "hold":
        state.holdPiece();
        break;
    }
  }, []);

  // Keyboard input
  useEffect(() => {
    const startDAS = (direction: "left" | "right") => {
      stopDAS();
      dasDirectionRef.current = direction;
      dasTimerRef.current = window.setTimeout(() => {
        dasActiveRef.current = true;
        const repeat = () => {
          handleAction(direction);
          dasTimerRef.current = window.setTimeout(repeat, DAS_RATE);
        };
        repeat();
      }, DAS_DELAY);
    };

    const stopDAS = () => {
      if (dasTimerRef.current !== null) {
        clearTimeout(dasTimerRef.current);
        dasTimerRef.current = null;
      }
      dasDirectionRef.current = null;
      dasActiveRef.current = false;
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.repeat) return;

      switch (e.key) {
        case "ArrowLeft":
        case "a":
          e.preventDefault();
          handleAction("left");
          startDAS("left");
          break;
        case "ArrowRight":
        case "d":
          e.preventDefault();
          handleAction("right");
          startDAS("right");
          break;
        case "ArrowDown":
        case "s":
          e.preventDefault();
          handleAction("softDrop");
          break;
        case "ArrowUp":
        case "w":
          e.preventDefault();
          handleAction("rotateCW");
          break;
        case " ":
          e.preventDefault();
          handleAction("hardDrop");
          break;
        case "z":
          e.preventDefault();
          handleAction("rotateCCW");
          break;
        case "x":
          e.preventDefault();
          handleAction("rotateCW");
          break;
        case "c":
        case "Shift":
          e.preventDefault();
          handleAction("hold");
          break;
      }
    };

    const handleKeyUp = (e: KeyboardEvent) => {
      if (
        (e.key === "ArrowLeft" || e.key === "a") &&
        dasDirectionRef.current === "left"
      ) {
        stopDAS();
      }
      if (
        (e.key === "ArrowRight" || e.key === "d") &&
        dasDirectionRef.current === "right"
      ) {
        stopDAS();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("keyup", handleKeyUp);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("keyup", handleKeyUp);
      stopDAS();
    };
  }, [handleAction]);

  // Touch input
  useEffect(() => {
    const SWIPE_THRESHOLD = 30;
    const TAP_THRESHOLD = 200; // ms

    const handleTouchStart = (e: TouchEvent) => {
      const touch = e.touches[0];
      if (!touch) return;
      touchStartRef.current = {
        x: touch.clientX,
        y: touch.clientY,
        time: Date.now(),
      };
    };

    const handleTouchEnd = (e: TouchEvent) => {
      const touch = e.changedTouches[0];
      const start = touchStartRef.current;
      if (!touch || !start) return;

      const dx = touch.clientX - start.x;
      const dy = touch.clientY - start.y;
      const dt = Date.now() - start.time;
      const absDx = Math.abs(dx);
      const absDy = Math.abs(dy);

      if (absDx < SWIPE_THRESHOLD && absDy < SWIPE_THRESHOLD) {
        // Tap — rotate
        if (dt < TAP_THRESHOLD) {
          e.preventDefault();
          handleAction("rotateCW");
        }
      } else if (absDx > absDy) {
        // Horizontal swipe
        e.preventDefault();
        handleAction(dx > 0 ? "right" : "left");
      } else if (dy > SWIPE_THRESHOLD) {
        // Swipe down — hard drop
        e.preventDefault();
        handleAction("hardDrop");
      }

      touchStartRef.current = null;
    };

    window.addEventListener("touchstart", handleTouchStart, { passive: true });
    window.addEventListener("touchend", handleTouchEnd, { passive: false });

    return () => {
      window.removeEventListener("touchstart", handleTouchStart);
      window.removeEventListener("touchend", handleTouchEnd);
    };
  }, [handleAction]);
}
