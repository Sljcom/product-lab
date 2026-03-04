import { useCallback, useRef, useState, useEffect } from "react";
import { hexToHsl, hslToHex, isValidHex } from "@/lib/colors";

interface ColorPickerProps {
  hex: string;
  onChange: (hex: string) => void;
}

function ColorPicker({ hex, onChange }: ColorPickerProps) {
  const hsl = hexToHsl(hex);
  const [localHsl, setLocalHsl] = useState(hsl);
  const [hexInput, setHexInput] = useState(hex.toUpperCase());
  const satLightRef = useRef<HTMLDivElement>(null);
  const isDragging = useRef(false);

  useEffect(() => {
    setLocalHsl(hexToHsl(hex));
    setHexInput(hex.toUpperCase());
  }, [hex]);

  const commit = useCallback(
    (h: number, s: number, l: number) => {
      const newHsl = { h, s, l };
      setLocalHsl(newHsl);
      onChange(hslToHex(newHsl));
    },
    [onChange]
  );

  const handleSatLightMove = useCallback(
    (clientX: number, clientY: number) => {
      const el = satLightRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const s = Math.round(
        Math.max(0, Math.min(100, ((clientX - rect.left) / rect.width) * 100))
      );
      const l = Math.round(
        Math.max(0, Math.min(100, 100 - ((clientY - rect.top) / rect.height) * 100))
      );
      commit(localHsl.h, s, l);
    },
    [localHsl.h, commit]
  );

  const handleMouseDown = useCallback(
    (e: React.MouseEvent) => {
      isDragging.current = true;
      handleSatLightMove(e.clientX, e.clientY);

      const handleMove = (ev: MouseEvent) => {
        if (isDragging.current) handleSatLightMove(ev.clientX, ev.clientY);
      };
      const handleUp = () => {
        isDragging.current = false;
        window.removeEventListener("mousemove", handleMove);
        window.removeEventListener("mouseup", handleUp);
      };
      window.addEventListener("mousemove", handleMove);
      window.addEventListener("mouseup", handleUp);
    },
    [handleSatLightMove]
  );

  const handleTouchStart = useCallback(
    (e: React.TouchEvent) => {
      e.preventDefault();
      isDragging.current = true;
      const touch = e.touches[0];
      if (touch) handleSatLightMove(touch.clientX, touch.clientY);

      const handleMove = (ev: TouchEvent) => {
        ev.preventDefault();
        const t = ev.touches[0];
        if (isDragging.current && t) handleSatLightMove(t.clientX, t.clientY);
      };
      const handleEnd = () => {
        isDragging.current = false;
        window.removeEventListener("touchmove", handleMove);
        window.removeEventListener("touchend", handleEnd);
      };
      window.addEventListener("touchmove", handleMove, { passive: false });
      window.addEventListener("touchend", handleEnd);
    },
    [handleSatLightMove]
  );

  return (
    <div className="w-full space-y-3">
      <div
        ref={satLightRef}
        onMouseDown={handleMouseDown}
        onTouchStart={handleTouchStart}
        className="relative h-40 w-full cursor-crosshair rounded-lg touch-none"
        style={{
          background: `
            linear-gradient(to top, #000, transparent),
            linear-gradient(to right, #fff, hsl(${localHsl.h}, 100%, 50%))
          `,
        }}
      >
        <div
          className="pointer-events-none absolute h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white shadow"
          style={{
            left: `${localHsl.s}%`,
            top: `${100 - localHsl.l}%`,
            backgroundColor: hex,
          }}
        />
      </div>

      <input
        type="range"
        min={0}
        max={360}
        value={localHsl.h}
        onChange={(e) => commit(Number(e.target.value), localHsl.s, localHsl.l)}
        className="hue-slider w-full"
        style={{
          background:
            "linear-gradient(to right, #ff0000, #ffff00, #00ff00, #00ffff, #0000ff, #ff00ff, #ff0000)",
          height: "12px",
          borderRadius: "6px",
          appearance: "none",
          cursor: "pointer",
        }}
      />

      <input
        type="text"
        value={hexInput}
        onChange={(e) => {
          const val = e.target.value;
          setHexInput(val);
          if (isValidHex(val)) {
            const normalized = val.startsWith("#") ? val.toLowerCase() : `#${val.toLowerCase()}`;
            onChange(normalized);
          }
        }}
        onBlur={() => setHexInput(hex.toUpperCase())}
        className="w-full rounded-lg border border-border bg-surface px-3 py-1.5 font-mono text-sm text-text-primary focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent"
        maxLength={7}
      />
    </div>
  );
}

export default ColorPicker;
