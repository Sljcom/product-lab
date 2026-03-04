import Link from "next/link";
import type { Metadata } from "next";
import {
  ArrowLeft,
  Send,
  Download,
  Copy,
  Pencil,
  Trash2,
  Link as LinkIcon,
  ExternalLink,
} from "lucide-react";
import { StatusBadge } from "@/components/ui/Badge";
import Card from "@/components/ui/Card";
import AuditTrail from "@/components/contracts/AuditTrail";
import { formatDate, formatCurrency } from "@/lib/utils";
import { TEMPLATE_CONFIG } from "@/lib/constants";
import type { Contract, Client, TemplateType } from "@/lib/types";

export const metadata: Metadata = {
  title: "Contract Details",
};

// Mock data for development
const mockClient: Client = {
  id: "client-1",
  user_id: "user-1",
  name: "Sarah Thompson",
  email: "sarah@example.com",
  company: "Thompson Design Co",
  phone: "+1 (555) 234-5678",
  address: null,
  notes: null,
  created_at: "2026-02-15T10:00:00Z",
  updated_at: "2026-02-15T10:00:00Z",
};

const mockContract: Contract = {
  id: "contract-1",
  user_id: "user-1",
  client_id: "client-1",
  contract_number: "CS-001",
  template: "service",
  title: "Website Redesign — Service Agreement",
  status: "sent",
  content: {},
  issue_date: "2026-02-15",
  expiry_date: "2026-03-01",
  total_amount: 5000,
  currency: "USD",
  public_token: "abc123",
  provider_signature_url: null,
  provider_signed_at: null,
  provider_ip: null,
  client_signature_url: null,
  client_signed_at: null,
  client_ip: null,
  sent_at: "2026-02-15T14:30:00Z",
  viewed_at: "2026-02-16T09:15:00Z",
  signed_pdf_url: null,
  created_at: "2026-02-15T10:00:00Z",
  updated_at: "2026-02-16T09:15:00Z",
};

export default function ContractDetailPage() {
  const contract = mockContract;
  const client = mockClient;
  const templateName =
    TEMPLATE_CONFIG[contract.template as TemplateType]?.name ?? contract.template;

  return (
    <div>
      {/* Header */}
      <div className="flex items-start justify-between mb-6">
        <div className="flex items-start gap-3">
          <Link
            href="/contracts"
            className="mt-1 p-1.5 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors"
          >
            <ArrowLeft className="h-5 w-5" />
          </Link>
          <div>
            <div className="flex items-center gap-3">
              <h1 className="text-2xl font-bold text-slate-900">
                {contract.title}
              </h1>
              <StatusBadge status={contract.status} />
            </div>
            <p className="text-sm text-slate-500 mt-1">
              {templateName} &middot; {contract.contract_number} &middot;{" "}
              {formatDate(contract.issue_date)}
            </p>
          </div>
        </div>

        {/* Action buttons based on status */}
        <div className="flex items-center gap-2">
          {contract.status === "draft" && (
            <>
              <button className="inline-flex items-center gap-2 px-3 py-2 text-sm font-medium text-slate-600 border border-slate-300 rounded-lg hover:bg-slate-50 transition-colors">
                <Pencil className="h-4 w-4" />
                Edit
              </button>
              <button className="inline-flex items-center gap-2 px-3 py-2 text-sm font-medium text-white bg-teal-600 rounded-lg hover:bg-teal-700 transition-colors shadow-sm">
                <Send className="h-4 w-4" />
                Send for Signature
              </button>
            </>
          )}
          {(contract.status === "sent" || contract.status === "viewed") && (
            <>
              <button className="inline-flex items-center gap-2 px-3 py-2 text-sm font-medium text-slate-600 border border-slate-300 rounded-lg hover:bg-slate-50 transition-colors">
                <LinkIcon className="h-4 w-4" />
                Copy Link
              </button>
              <button className="inline-flex items-center gap-2 px-3 py-2 text-sm font-medium text-slate-600 border border-slate-300 rounded-lg hover:bg-slate-50 transition-colors">
                <Send className="h-4 w-4" />
                Resend
              </button>
            </>
          )}
          {contract.status === "signed" && (
            <button className="inline-flex items-center gap-2 px-3 py-2 text-sm font-medium text-white bg-teal-600 rounded-lg hover:bg-teal-700 transition-colors shadow-sm">
              <Download className="h-4 w-4" />
              Download PDF
            </button>
          )}
          <button className="inline-flex items-center gap-2 px-3 py-2 text-sm font-medium text-slate-600 border border-slate-300 rounded-lg hover:bg-slate-50 transition-colors">
            <Copy className="h-4 w-4" />
            Duplicate
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Client Info */}
          <Card>
            <h2 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-3">
              Client
            </h2>
            <div className="flex items-start justify-between">
              <div>
                <p className="font-semibold text-slate-900">{client.name}</p>
                {client.company && (
                  <p className="text-sm text-slate-500">{client.company}</p>
                )}
                {client.email && (
                  <p className="text-sm text-slate-500 mt-1">{client.email}</p>
                )}
              </div>
              <Link
                href={`/clients/${client.id}`}
                className="text-sm text-teal-600 hover:text-teal-700 flex items-center gap-1"
              >
                View Profile
                <ExternalLink className="h-3 w-3" />
              </Link>
            </div>
          </Card>

          {/* Contract Details */}
          <Card>
            <h2 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-3">
              Contract Details
            </h2>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-xs text-slate-400">Contract Number</p>
                <p className="text-sm font-mono text-slate-700">
                  {contract.contract_number}
                </p>
              </div>
              <div>
                <p className="text-xs text-slate-400">Template</p>
                <p className="text-sm text-slate-700">{templateName}</p>
              </div>
              <div>
                <p className="text-xs text-slate-400">Issue Date</p>
                <p className="text-sm text-slate-700">
                  {formatDate(contract.issue_date)}
                </p>
              </div>
              {contract.expiry_date && (
                <div>
                  <p className="text-xs text-slate-400">Expiry Date</p>
                  <p className="text-sm text-slate-700">
                    {formatDate(contract.expiry_date)}
                  </p>
                </div>
              )}
              {contract.total_amount != null && (
                <div>
                  <p className="text-xs text-slate-400">Total Amount</p>
                  <p className="text-sm font-semibold text-slate-900">
                    {formatCurrency(contract.total_amount, contract.currency)}
                  </p>
                </div>
              )}
            </div>
          </Card>

          {/* Public Link */}
          {contract.status !== "draft" && (
            <Card>
              <h2 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-3">
                Signing Link
              </h2>
              <div className="flex items-center gap-2">
                <code className="flex-1 text-sm text-slate-600 bg-slate-50 px-3 py-2 rounded-lg font-mono truncate">
                  {typeof window !== "undefined"
                    ? `${window.location.origin}/c/${contract.public_token}`
                    : `/c/${contract.public_token}`}
                </code>
                <button className="shrink-0 inline-flex items-center gap-1.5 px-3 py-2 text-sm font-medium text-teal-700 bg-teal-50 rounded-lg hover:bg-teal-100 transition-colors">
                  <Copy className="h-4 w-4" />
                  Copy
                </button>
              </div>
            </Card>
          )}
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Audit Trail */}
          <Card>
            <AuditTrail contract={contract} />
          </Card>

          {/* Danger Zone */}
          {contract.status === "draft" && (
            <Card>
              <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-3">
                Danger Zone
              </h3>
              <button className="inline-flex items-center gap-2 px-3 py-2 text-sm font-medium text-rose-600 border border-rose-200 rounded-lg hover:bg-rose-50 transition-colors w-full justify-center">
                <Trash2 className="h-4 w-4" />
                Delete Contract
              </button>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
