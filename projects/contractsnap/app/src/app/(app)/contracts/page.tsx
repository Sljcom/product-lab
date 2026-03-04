"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { Plus, Search } from "lucide-react";
import clsx from "clsx";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import Input from "@/components/ui/Input";
import { StatusBadge } from "@/components/ui/Badge";
import EmptyState from "@/components/ui/EmptyState";
import EmptyContracts from "@/components/illustrations/EmptyContracts";
import type { ContractWithClient, ContractStatus } from "@/lib/types";
import { CONTRACT_STATUS_CONFIG, TEMPLATE_CONFIG } from "@/lib/constants";

// --- Mock data ---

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

// --- Filter tabs ---

type FilterTab = "all" | ContractStatus;

interface TabConfig {
  key: FilterTab;
  label: string;
}

const tabs: TabConfig[] = [
  { key: "all", label: "All" },
  { key: "draft", label: "Draft" },
  { key: "sent", label: "Sent" },
  { key: "signed", label: "Signed" },
  { key: "expired", label: "Expired" },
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

export default function ContractsPage() {
  const [activeTab, setActiveTab] = useState<FilterTab>("all");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredContracts = useMemo(() => {
    let result = mockContracts;

    // Filter by status tab
    if (activeTab !== "all") {
      result = result.filter((c) => c.status === activeTab);
    }

    // Filter by search query
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      result = result.filter(
        (c) =>
          c.title.toLowerCase().includes(query) ||
          c.client.name.toLowerCase().includes(query) ||
          (c.client.company && c.client.company.toLowerCase().includes(query)) ||
          c.contract_number.toLowerCase().includes(query)
      );
    }

    return result;
  }, [activeTab, searchQuery]);

  const isEmpty = mockContracts.length === 0;
  const noResults = !isEmpty && filteredContracts.length === 0;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <h1 className="text-2xl font-bold text-slate-900">Contracts</h1>
        <Link href="/contracts/new">
          <Button>
            <Plus className="h-4 w-4" />
            New Contract
          </Button>
        </Link>
      </div>

      {isEmpty ? (
        <EmptyState
          illustration={<EmptyContracts />}
          title="No contracts yet"
          description="Create your first contract by choosing a template. It only takes a minute."
          actionLabel="New Contract"
          actionHref="/contracts/new"
        />
      ) : (
        <>
          {/* Filter tabs */}
          <div className="flex items-center gap-1 border-b border-slate-200 overflow-x-auto">
            {tabs.map((tab) => (
              <button
                key={tab.key}
                type="button"
                onClick={() => setActiveTab(tab.key)}
                className={clsx(
                  "px-4 py-2.5 text-sm font-medium whitespace-nowrap transition-colors border-b-2 -mb-px",
                  activeTab === tab.key
                    ? "text-teal-600 border-teal-600"
                    : "text-slate-500 border-transparent hover:text-slate-700 hover:border-slate-300"
                )}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Search */}
          <div className="relative max-w-sm">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400 pointer-events-none" />
            <input
              type="text"
              placeholder="Search contracts..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="block w-full rounded-lg border border-slate-300 pl-10 pr-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-teal-500 hover:border-slate-400 transition-colors"
            />
          </div>

          {/* Contract list */}
          {noResults ? (
            <div className="py-12 text-center">
              <p className="text-sm text-slate-500">
                No contracts match your search.
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {filteredContracts.map((contract) => (
                <Link
                  key={contract.id}
                  href={`/contracts/${contract.id}`}
                >
                  <Card
                    hover
                    className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-0"
                  >
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-slate-900 truncate">
                        {contract.title}
                      </p>
                      <div className="flex items-center gap-2 mt-1">
                        <p className="text-xs font-medium text-slate-700">
                          {contract.client.name}
                        </p>
                        <span className="text-slate-300">|</span>
                        <p className="text-xs text-slate-400">
                          {TEMPLATE_CONFIG[contract.template].name}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-4 sm:gap-6">
                      <StatusBadge status={contract.status} />
                      <span className="text-xs text-slate-400 whitespace-nowrap">
                        {formatDate(contract.issue_date)}
                      </span>
                      <span className="text-sm font-medium text-slate-700 w-20 text-right">
                        {formatCurrency(
                          contract.total_amount,
                          contract.currency
                        )}
                      </span>
                    </div>
                  </Card>
                </Link>
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
}
