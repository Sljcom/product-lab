import Link from "next/link";
import { Calendar, DollarSign, ChevronRight } from "lucide-react";
import { StatusBadge } from "@/components/ui/Badge";
import Card from "@/components/ui/Card";
import { formatDate, formatCurrency } from "@/lib/utils";
import type { ContractWithClient } from "@/lib/types";
import { TEMPLATE_CONFIG } from "@/lib/constants";

interface ContractCardProps {
  contract: ContractWithClient;
}

function ContractCard({ contract }: ContractCardProps) {
  const templateName = TEMPLATE_CONFIG[contract.template]?.name ?? contract.template;

  return (
    <Link href={`/contracts/${contract.id}`}>
      <Card hover className="flex items-center justify-between gap-4">
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-3 mb-1">
            <h3 className="font-semibold text-slate-900 truncate">
              {contract.title}
            </h3>
            <StatusBadge status={contract.status} />
          </div>
          <p className="text-sm text-slate-600 truncate">
            {contract.client.name}
            {contract.client.company && (
              <span className="text-slate-400"> — {contract.client.company}</span>
            )}
          </p>
          <div className="flex items-center gap-4 mt-2">
            <span className="text-xs text-slate-400">{templateName}</span>
            <span className="flex items-center gap-1 text-xs text-slate-400">
              <Calendar className="h-3 w-3" />
              {formatDate(contract.created_at)}
            </span>
            {contract.total_amount != null && contract.total_amount > 0 && (
              <span className="flex items-center gap-1 text-xs text-slate-500 font-medium">
                <DollarSign className="h-3 w-3" />
                {formatCurrency(contract.total_amount, contract.currency)}
              </span>
            )}
          </div>
        </div>
        <ChevronRight className="h-5 w-5 text-slate-300 shrink-0" />
      </Card>
    </Link>
  );
}

export default ContractCard;
