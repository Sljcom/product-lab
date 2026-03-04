import clsx from "clsx";
import type { InvoiceStatus } from "@/types/database";
import { getStatusColor } from "@/lib/utils";

interface BadgeProps {
  status: InvoiceStatus;
}

function StatusBadge({ status }: BadgeProps) {
  const colors = getStatusColor(status);

  return (
    <span
      className={clsx(
        "inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium capitalize",
        colors.bg,
        colors.text
      )}
    >
      <span className={clsx("h-1.5 w-1.5 rounded-full", colors.dot)} />
      {status}
    </span>
  );
}

export { StatusBadge, StatusBadge as Badge };
