"use client";

import { useState, useMemo } from "react";
import { Plus, Search, Mail, Building2, FileText } from "lucide-react";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import EmptyState from "@/components/ui/EmptyState";
import EmptyClients from "@/components/illustrations/EmptyClients";
import type { Client } from "@/lib/types";

// --- Mock data ---

interface ClientWithCount extends Client {
  contractCount: number;
}

const mockClients: ClientWithCount[] = [
  {
    id: "cl1",
    user_id: "u1",
    name: "Sarah Chen",
    email: "sarah@acmeco.com",
    company: "Acme Co",
    phone: "+1 (555) 234-5678",
    address: null,
    notes: null,
    created_at: "2026-01-10",
    updated_at: "2026-01-10",
    contractCount: 3,
  },
  {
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
    contractCount: 1,
  },
  {
    id: "cl3",
    user_id: "u1",
    name: "Emily Park",
    email: "emily@designstudio.co",
    company: "Design Studio",
    phone: "+1 (555) 987-6543",
    address: null,
    notes: null,
    created_at: "2026-02-05",
    updated_at: "2026-02-05",
    contractCount: 1,
  },
  {
    id: "cl4",
    user_id: "u1",
    name: "James O'Brien",
    email: "james@consulting.com",
    company: null,
    phone: null,
    address: null,
    notes: null,
    created_at: "2026-02-12",
    updated_at: "2026-02-12",
    contractCount: 0,
  },
];

// --- Page ---

export default function ClientsPage() {
  const [searchQuery, setSearchQuery] = useState("");

  const filteredClients = useMemo(() => {
    if (!searchQuery.trim()) return mockClients;
    const query = searchQuery.toLowerCase();
    return mockClients.filter(
      (c) =>
        c.name.toLowerCase().includes(query) ||
        (c.email && c.email.toLowerCase().includes(query)) ||
        (c.company && c.company.toLowerCase().includes(query))
    );
  }, [searchQuery]);

  const isEmpty = mockClients.length === 0;
  const noResults = !isEmpty && filteredClients.length === 0;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <h1 className="text-2xl font-bold text-slate-900">Clients</h1>
        <Button onClick={() => console.log("Add client placeholder")}>
          <Plus className="h-4 w-4" />
          Add Client
        </Button>
      </div>

      {isEmpty ? (
        <EmptyState
          illustration={<EmptyClients />}
          title="No clients yet"
          description="Add your first client to start sending contracts."
          actionLabel="Add Client"
          onAction={() => console.log("Add client placeholder")}
        />
      ) : (
        <>
          {/* Search */}
          <div className="relative max-w-sm">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400 pointer-events-none" />
            <input
              type="text"
              placeholder="Search clients..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="block w-full rounded-lg border border-slate-300 pl-10 pr-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-teal-500 hover:border-slate-400 transition-colors"
            />
          </div>

          {/* Client grid */}
          {noResults ? (
            <div className="py-12 text-center">
              <p className="text-sm text-slate-500">
                No clients match your search.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredClients.map((client) => (
                <Card key={client.id} hover padding="md">
                  <div className="flex items-start gap-4">
                    {/* Avatar */}
                    <div className="flex-shrink-0 flex items-center justify-center h-11 w-11 rounded-full bg-teal-50 text-teal-700 font-semibold text-sm">
                      {client.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")
                        .slice(0, 2)
                        .toUpperCase()}
                    </div>

                    {/* Info */}
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-slate-900 truncate">
                        {client.name}
                      </p>

                      {client.email && (
                        <div className="flex items-center gap-1.5 mt-1">
                          <Mail className="h-3.5 w-3.5 text-slate-400 flex-shrink-0" />
                          <p className="text-xs text-slate-500 truncate">
                            {client.email}
                          </p>
                        </div>
                      )}

                      {client.company && (
                        <div className="flex items-center gap-1.5 mt-1">
                          <Building2 className="h-3.5 w-3.5 text-slate-400 flex-shrink-0" />
                          <p className="text-xs text-slate-500 truncate">
                            {client.company}
                          </p>
                        </div>
                      )}

                      <div className="flex items-center gap-1.5 mt-2">
                        <FileText className="h-3.5 w-3.5 text-slate-400 flex-shrink-0" />
                        <p className="text-xs text-slate-400">
                          {client.contractCount}{" "}
                          {client.contractCount === 1
                            ? "contract"
                            : "contracts"}
                        </p>
                      </div>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
}
