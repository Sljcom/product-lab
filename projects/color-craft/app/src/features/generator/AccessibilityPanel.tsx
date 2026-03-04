import { ShieldCheck, Shield, ShieldAlert } from "lucide-react";
import clsx from "clsx";
import type { Color } from "@/types/palette";
import { checkContrast, contrastLabel } from "@/lib/contrast";

interface AccessibilityPanelProps {
  colors: Color[];
}

function AccessibilityPanel({ colors }: AccessibilityPanelProps) {
  return (
    <div className="space-y-3">
      <h3 className="text-sm font-semibold text-text-primary">
        Contrast Matrix (WCAG 2.1)
      </h3>
      <div className="overflow-x-auto">
        <table className="w-full text-xs">
          <thead>
            <tr>
              <th className="p-1" />
              {colors.map((c, i) => (
                <th key={i} className="p-1">
                  <div
                    className="mx-auto h-6 w-6 rounded-md"
                    style={{ backgroundColor: c.hex }}
                    title={c.hex.toUpperCase()}
                  />
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {colors.map((rowColor, rowIdx) => (
              <tr key={rowIdx}>
                <td className="p-1">
                  <div
                    className="h-6 w-6 rounded-md"
                    style={{ backgroundColor: rowColor.hex }}
                    title={rowColor.hex.toUpperCase()}
                  />
                </td>
                {colors.map((colColor, colIdx) => {
                  if (rowIdx === colIdx) {
                    return (
                      <td key={colIdx} className="p-1">
                        <div className="flex h-10 w-14 items-center justify-center rounded-md bg-surface-elevated text-text-muted">
                          --
                        </div>
                      </td>
                    );
                  }

                  const result = checkContrast(rowColor.hex, colColor.hex);
                  const label = contrastLabel(result);

                  const Icon = result.aaa
                    ? ShieldCheck
                    : result.aaLarge
                      ? Shield
                      : ShieldAlert;

                  return (
                    <td key={colIdx} className="p-1">
                      <div
                        className={clsx(
                          "flex h-10 w-14 flex-col items-center justify-center rounded-md text-center",
                          result.aaa && "bg-success/10 text-success",
                          !result.aaa && result.aa && "bg-success/10 text-success",
                          !result.aa && result.aaLarge && "bg-warning/10 text-warning",
                          !result.aaLarge && "bg-danger/10 text-danger"
                        )}
                        title={`${result.ratio}:1`}
                      >
                        <Icon className="h-3 w-3" strokeWidth={1.5} />
                        <span className="mt-0.5 text-[10px] font-medium">
                          {label}
                        </span>
                      </div>
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="text-xs text-text-muted">
        AA requires 4.5:1 for normal text, 3:1 for large text. AAA requires
        7:1 and 4.5:1 respectively.
      </p>
    </div>
  );
}

export default AccessibilityPanel;
