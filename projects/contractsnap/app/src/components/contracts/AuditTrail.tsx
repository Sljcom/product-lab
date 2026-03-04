import { FileEdit, Send, Eye, CheckCircle2, AlertCircle } from "lucide-react";
import { formatDateTime } from "@/lib/utils";
import type { Contract } from "@/lib/types";

interface AuditTrailProps {
  contract: Contract;
}

interface TrailEvent {
  icon: React.ElementType;
  label: string;
  timestamp: string | null;
  detail?: string | null;
  color: string;
}

function AuditTrail({ contract }: AuditTrailProps) {
  const events: TrailEvent[] = [
    {
      icon: FileEdit,
      label: "Contract Created",
      timestamp: contract.created_at,
      color: "text-slate-500 bg-slate-100",
    },
    {
      icon: Send,
      label: "Sent to Client",
      timestamp: contract.sent_at,
      color: "text-blue-500 bg-blue-50",
    },
    {
      icon: Eye,
      label: "Viewed by Client",
      timestamp: contract.viewed_at,
      detail: contract.client_ip ? `IP: ${contract.client_ip}` : null,
      color: "text-violet-500 bg-violet-50",
    },
    {
      icon: CheckCircle2,
      label: "Provider Signed",
      timestamp: contract.provider_signed_at,
      detail: contract.provider_ip ? `IP: ${contract.provider_ip}` : null,
      color: "text-teal-500 bg-teal-50",
    },
    {
      icon: CheckCircle2,
      label: "Client Signed",
      timestamp: contract.client_signed_at,
      detail: contract.client_ip ? `IP: ${contract.client_ip}` : null,
      color: "text-emerald-500 bg-emerald-50",
    },
  ];

  if (contract.status === "expired") {
    events.push({
      icon: AlertCircle,
      label: "Contract Expired",
      timestamp: contract.expiry_date,
      color: "text-amber-500 bg-amber-50",
    });
  }

  const activeEvents = events.filter((e) => e.timestamp);

  return (
    <div className="space-y-1">
      <h3 className="text-sm font-semibold text-slate-900 mb-4">Audit Trail</h3>
      <div className="relative">
        {activeEvents.map((event, i) => (
          <div key={i} className="flex gap-3 pb-4 last:pb-0">
            <div className="relative flex flex-col items-center">
              <div
                className={`flex items-center justify-center w-8 h-8 rounded-full ${event.color}`}
              >
                <event.icon className="h-4 w-4" />
              </div>
              {i < activeEvents.length - 1 && (
                <div className="w-px h-full bg-slate-200 absolute top-8" />
              )}
            </div>
            <div className="pb-2">
              <p className="text-sm font-medium text-slate-700">{event.label}</p>
              {event.timestamp && (
                <p className="text-xs text-slate-400 font-mono">
                  {formatDateTime(event.timestamp)}
                </p>
              )}
              {event.detail && (
                <p className="text-xs text-slate-400">{event.detail}</p>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default AuditTrail;
