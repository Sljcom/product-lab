"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Pencil,
  PlusCircle,
  Mail,
  Phone,
  Building2,
  FileSignature,
  Calendar,
} from "lucide-react";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import { StatusBadge } from "@/components/ui/Badge";
import ClientForm from "@/components/clients/ClientForm";
import { formatDate, formatCurrency } from "@/lib/utils";
import type { Contract, ContractStatus } from "@/lib/types";

// Mock data
const mockClient = {
  id: "client-1",
  name: "Sarah Thompson",
  email: "sarah@example.com",
  company: "Thompson Design Co",
  phone: "+1 (555) 234-5678",
  notes: "Referred by Jake. Prefers email communication.",
};

const mockContracts: (Contract & { title: string })[] = [
  {
    id: "c1",
    user_id: "u1",
    client_id: "client-1",
    contract_number: "CS-001",
    template: "service",
    title: "Website Redesign",
    status: "signed" as ContractStatus,
    content: {},
    issue_date: "2026-01-15",
    expiry_date: null,
    total_amount: 5000,
    currency: "USD",
    public_token: "abc",
    provider_signature_url: null,
    provider_signed_at: "2026-01-15T10:00:00Z",
    provider_ip: null,
    client_signature_url: null,
    client_signed_at: "2026-01-16T14:00:00Z",
    client_ip: null,
    sent_at: "2026-01-15T10:00:00Z",
    viewed_at: "2026-01-16T09:00:00Z",
    signed_pdf_url: null,
    created_at: "2026-01-15T10:00:00Z",
    updated_at: "2026-01-16T14:00:00Z",
  },
  {
    id: "c2",
    user_id: "u1",
    client_id: "client-1",
    contract_number: "CS-004",
    template: "nda",
    title: "NDA — Thompson Design",
    status: "sent" as ContractStatus,
    content: {},
    issue_date: "2026-02-10",
    expiry_date: "2026-02-24",
    total_amount: null,
    currency: "USD",
    public_token: "def",
    provider_signature_url: null,
    provider_signed_at: null,
    provider_ip: null,
    client_signature_url: null,
    client_signed_at: null,
    client_ip: null,
    sent_at: "2026-02-10T11:00:00Z",
    viewed_at: null,
    signed_pdf_url: null,
    created_at: "2026-02-10T10:00:00Z",
    updated_at: "2026-02-10T11:00:00Z",
  },
];

export default function ClientDetailPage() {
  const [editOpen, setEditOpen] = useState(false);
  const client = mockClient;

  return (
    <div>
      {/* Header */}
      <div className="flex items-start justify-between mb-6">
        <div className="flex items-start gap-3">
          <Link
            href="/clients"
            className="mt-1 p-1.5 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors"
          >
            <ArrowLeft className="h-5 w-5" />
          </Link>
          <div>
            <h1 className="text-2xl font-bold text-slate-900">{client.name}</h1>
            {client.company && (
              <p className="text-sm text-slate-500">{client.company}</p>
            )}
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="secondary" onClick={() => setEditOpen(true)}>
            <Pencil className="h-4 w-4" />
            Edit
          </Button>
          <Link href={`/contracts/new?client=${client.id}`}>
            <Button>
              <PlusCircle className="h-4 w-4" />
              New Contract
            </Button>
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Client info */}
        <div className="lg:col-span-1 space-y-6">
          <Card>
            <h2 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-4">
              Contact Info
            </h2>
            <div className="space-y-3">
              {client.email && (
                <div className="flex items-center gap-3 text-sm">
                  <Mail className="h-4 w-4 text-slate-400" />
                  <a
                    href={`mailto:${client.email}`}
                    className="text-teal-600 hover:underline"
                  >
                    {client.email}
                  </a>
                </div>
              )}
              {client.phone && (
                <div className="flex items-center gap-3 text-sm">
                  <Phone className="h-4 w-4 text-slate-400" />
                  <span className="text-slate-700">{client.phone}</span>
                </div>
              )}
              {client.company && (
                <div className="flex items-center gap-3 text-sm">
                  <Building2 className="h-4 w-4 text-slate-400" />
                  <span className="text-slate-700">{client.company}</span>
                </div>
              )}
            </div>
            {client.notes && (
              <div className="mt-4 pt-4 border-t border-slate-100">
                <p className="text-xs text-slate-400 mb-1">Notes</p>
                <p className="text-sm text-slate-600">{client.notes}</p>
              </div>
            )}
          </Card>

          <Card>
            <h2 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-3">
              Summary
            </h2>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-2xl font-bold text-slate-900">
                  {mockContracts.length}
                </p>
                <p className="text-xs text-slate-500">Total Contracts</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-emerald-600">
                  {mockContracts.filter((c) => c.status === "signed").length}
                </p>
                <p className="text-xs text-slate-500">Signed</p>
              </div>
            </div>
          </Card>
        </div>

        {/* Contracts with this client */}
        <div className="lg:col-span-2">
          <h2 className="text-lg font-semibold text-slate-900 mb-4 flex items-center gap-2">
            <FileSignature className="h-5 w-5 text-slate-400" />
            Contracts
          </h2>
          <div className="space-y-3">
            {mockContracts.map((contract) => (
              <Link key={contract.id} href={`/contracts/${contract.id}`}>
                <Card hover>
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="font-medium text-slate-900">
                          {contract.title}
                        </h3>
                        <StatusBadge status={contract.status} />
                      </div>
                      <div className="flex items-center gap-3 text-xs text-slate-400">
                        <span className="font-mono">
                          {contract.contract_number}
                        </span>
                        <span className="flex items-center gap-1">
                          <Calendar className="h-3 w-3" />
                          {formatDate(contract.issue_date)}
                        </span>
                      </div>
                    </div>
                    {contract.total_amount != null && (
                      <p className="text-sm font-semibold text-slate-900">
                        {formatCurrency(contract.total_amount)}
                      </p>
                    )}
                  </div>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </div>

      <ClientForm
        open={editOpen}
        onClose={() => setEditOpen(false)}
        onSave={() => setEditOpen(false)}
        initialData={{
          name: client.name,
          email: client.email,
          company: client.company,
          phone: client.phone,
          notes: client.notes,
        }}
        title="Edit Client"
      />
    </div>
  );
}
