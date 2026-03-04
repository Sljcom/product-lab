import Link from "next/link";
import {
  Plus,
  FileText,
  Clock,
  CheckCircle2,
  AlertTriangle,
  ArrowRight,
} from "lucide-react";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import { StatusBadge } from "@/components/ui/Badge";
import EmptyState from "@/components/ui/EmptyState";
import FirstContract from "@/components/illustrations/FirstContract";
import type { ContractWithClient, DashboardStats, ContractStatus } from "@/lib/types";

// --- Mock data ---

const mockStats: DashboardStats = {
  total: 12,
  draft: 3,
  sent: 4,
  signed: 4,
  expired: 1,
};

const mockContracts: ContractWithClient[] = [
  {
    id: "c1",
    user_id: "u1",
    client_id: "cl1",
    contract_number: "CS-2026-001",
    template: "service",
    title: "Website Redesign Agreement",
    status: "signed",
    content: {},
    issue_date: "2026-01-15",
    expiry_date: "2026-02-15",
    total_amount: 4500,
    currency: "USD",
    public_token: "tok_1",
    provider_signature_url: null,
    provider_signed_at: null,
    provider_ip: null,
    client_signature_url: null,
    client_signed_at: null,
    client_ip: null,
    sent_at: "2026-01-16",
    viewed_at: "2026-01-16",
    signed_pdf_url: null,
    created_at: "2026-01-15",
    updated_at: "2026-01-20",
    client: {
      id: "cl1",
      user_id: "u1",
      name: "Sarah Chen",
      email: "sarah@acmeco.com",
      company: "Acme Co",
      phone: null,
      address: null,
      notes: null,
      created_at: "2026-01-10",
      updated_at: "2026-01-10",
    },
  },
  {
    id: "c2",
    user_id: "u1",
    client_id: "cl2",
    contract_number: "CS-2026-002",
    template: "nda",
    title: "Mutual NDA",
    status: "sent",
    content: {},
    issue_date: "2026-02-01",
    expiry_date: "2026-02-15",
    total_amount: null,
    currency: "USD",
    public_token: "tok_2",
    provider_signature_url: null,
    provider_signed_at: null,
    provider_ip: null,
    client_signature_url: null,
    client_signed_at: null,
    client_ip: null,
    sent_at: "2026-02-01",
    viewed_at: null,
    signed_pdf_url: null,
    created_at: "2026-02-01",
    updated_at: "2026-02-01",
    client: {
      id: "cl2",
      user_id: "u1",
      name: "Marcus Rivera",
      email: "marcus@startupxyz.io",
      company: "StartupXYZ",
      phone: null,
      address: null,
      notes: null,
      created_at: "2026-01-20",
      updated_at: "2026-01-20",
    },
  },
  {
    id: "c3",
    user_id: "u1",
    client_id: "cl3",
    contract_number: "CS-2026-003",
    template: "consulting",
    title: "Monthly Consulting Retainer",
    status: "draft",
    content: {},
    issue_date: "2026-02-10",
    expiry_date: null,
    total_amount: 3000,
    currency: "USD",
    public_token: "tok_3",
    provider_signature_url: null,
    provider_signed_at: null,
    provider_ip: null,
    client_signature_url: null,
    client_signed_at: null,
    client_ip: null,
    sent_at: null,
    viewed_at: null,
    signed_pdf_url: null,
    created_at: "2026-02-10",
    updated_at: "2026-02-10",
    client: {
      id: "cl3",
      user_id: "u1",
      name: "Emily Park",
      email: "emily@designstudio.co",
      company: "Design Studio",
      phone: null,
      address: null,
      notes: null,
      created_at: "2026-02-05",
      updated_at: "2026-02-05",
    },
  },
  {
    id: "c4",
    user_id: "u1",
    client_id: "cl1",
    contract_number: "CS-2026-004",
    template: "sow",
    title: "Q1 Marketing SOW",
    status: "expired",
    content: {},
    issue_date: "2025-12-01",
    expiry_date: "2025-12-15",
    total_amount: 8000,
    currency: "USD",
    public_token: "tok_4",
    provider_signature_url: null,
    provider_signed_at: null,
    provider_ip: null,
    client_signature_url: null,
    client_signed_at: null,
    client_ip: null,
    sent_at: "2025-12-01",
    viewed_at: "2025-12-02",
    signed_pdf_url: null,
    created_at: "2025-12-01",
    updated_at: "2025-12-15",
    client: {
      id: "cl1",
      user_id: "u1",
      name: "Sarah Chen",
      email: "sarah@acmeco.com",
      company: "Acme Co",
      phone: null,
      address: null,
      notes: null,
      created_at: "2026-01-10",
      updated_at: "2026-01-10",
    },
  },
];

// --- Stat card config ---

interface StatCardConfig {
  label: string;
  icon: React.ReactNode;
  key: keyof DashboardStats;
  iconBg: string;
}

const statCards: StatCardConfig[] = [
  {
    label: "Total Contracts",
    icon: <FileText className="h-5 w-5 text-teal-600" />,
    key: "total",
    iconBg: "bg-teal-50",
  },
  {
    label: "Pending",
    icon: <Clock className="h-5 w-5 text-blue-600" />,
    key: "sent",
    iconBg: "bg-blue-50",
  },
  {
    label: "Signed This Month",
    icon: <CheckCircle2 className="h-5 w-5 text-emerald-600" />,
    key: "signed",
    iconBg: "bg-emerald-50",
  },
  {
    label: "Expired",
    icon: <AlertTriangle className="h-5 w-5 text-amber-600" />,
    key: "expired",
    iconBg: "bg-amber-50",
  },
];

// --- Helpers ---

function formatCurrency(amount: number | null, currency: string): string {
  if (amount === null) return "--";
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency,
    minimumFractionDigits: 0,
  }).format(amount);
}

function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

// --- Page ---

export default function DashboardPage() {
  const hasContracts = mockContracts.length > 0;

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <h1 className="text-2xl font-bold text-slate-900">Dashboard</h1>
        <Link href="/contracts/new">
          <Button>
            <Plus className="h-4 w-4" />
            New Contract
          </Button>
        </Link>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {statCards.map((stat) => (
          <Card key={stat.key} padding="sm">
            <div className="flex items-center gap-3">
              <div
                className={`flex items-center justify-center h-10 w-10 rounded-lg ${stat.iconBg}`}
              >
                {stat.icon}
              </div>
              <div>
                <p className="text-2xl font-bold text-slate-900">
                  {mockStats[stat.key]}
                </p>
                <p className="text-xs text-slate-500">{stat.label}</p>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Recent Contracts */}
      {hasContracts ? (
        <section>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-slate-900">
              Recent Contracts
            </h2>
            <Link
              href="/contracts"
              className="inline-flex items-center gap-1 text-sm font-medium text-teal-600 hover:text-teal-700 transition-colors"
            >
              View all
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="space-y-3">
            {mockContracts.map((contract) => (
              <Link key={contract.id} href={`/contracts/${contract.id}`}>
                <Card hover className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-0">
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-slate-900 truncate">
                      {contract.title}
                    </p>
                    <p className="text-xs text-slate-500 mt-0.5">
                      {contract.client.name}
                      {contract.client.company && (
                        <span className="text-slate-300"> / </span>
                      )}
                      {contract.client.company}
                    </p>
                  </div>

                  <div className="flex items-center gap-4 sm:gap-6">
                    <StatusBadge status={contract.status} />
                    <span className="text-xs text-slate-400 whitespace-nowrap">
                      {formatDate(contract.issue_date)}
                    </span>
                    <span className="text-sm font-medium text-slate-700 w-20 text-right">
                      {formatCurrency(contract.total_amount, contract.currency)}
                    </span>
                  </div>
                </Card>
              </Link>
            ))}
          </div>
        </section>
      ) : (
        <EmptyState
          illustration={<FirstContract />}
          title="Create your first contract"
          description="Get started by choosing a template. You can send a professional contract in under a minute."
          actionLabel="New Contract"
          actionHref="/contracts/new"
        />
      )}
    </div>
  );
}
