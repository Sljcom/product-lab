import { AlertCircle, AlertTriangle, CheckCircle } from "lucide-react";
import { Badge } from "./ui/Badge";
import type { Severity } from "@/types/scan";

interface SeverityBadgeProps {
  severity: Severity;
}

const SEVERITY_CONFIG = {
  critical: {
    label: "Critical",
    variant: "critical" as const,
    Icon: AlertCircle,
  },
  warning: {
    label: "Warning",
    variant: "warning" as const,
    Icon: AlertTriangle,
  },
  info: {
    label: "Passed",
    variant: "safe" as const,
    Icon: CheckCircle,
  },
} as const;

export function SeverityBadge({ severity }: SeverityBadgeProps) {
  const config = SEVERITY_CONFIG[severity];
  const { Icon } = config;

  return (
    <Badge variant={config.variant} size="sm">
      <Icon className="mr-1 size-3" />
      {config.label}
    </Badge>
  );
}
