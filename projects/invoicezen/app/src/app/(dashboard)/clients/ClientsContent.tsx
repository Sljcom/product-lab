"use client";

import { useState } from "react";
import Link from "next/link";
import { createClientAction, deleteClientAction } from "@/actions/clients";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Modal } from "@/components/ui/modal";
import { PageHeader } from "@/components/shared/PageHeader";
import { EmptyState } from "@/components/icons/EmptyState";
import type { Client, Address } from "@/types/database";
import { PlusCircle, Search, Mail, Phone, MapPin, Loader2, Trash2 } from "lucide-react";

interface ClientsContentProps {
  clients: Client[];
}

export function ClientsContent({ clients }: ClientsContentProps) {
  const [showCreate, setShowCreate] = useState(false);
  const [search, setSearch] = useState("");
  const [creating, setCreating] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const filtered = clients.filter((c) =>
    c.name.toLowerCase().includes(search.toLowerCase()) ||
    c.email?.toLowerCase().includes(search.toLowerCase())
  );

  async function handleCreate(formData: FormData) {
    setCreating(true);
    setError(null);
    const result = await createClientAction(formData);
    setCreating(false);
    if (result?.error) {
      setError(result.error);
    } else {
      setShowCreate(false);
    }
  }

  async function handleDelete(id: string) {
    if (!confirm("Delete this client? Clients with invoices will be archived instead.")) return;
    await deleteClientAction(id);
  }

  return (
    <div>
      <PageHeader
        title="Clients"
        description={`${clients.length} client${clients.length !== 1 ? "s" : ""}`}
        action={
          <Button onClick={() => setShowCreate(true)}>
            <PlusCircle className="mr-2 h-4 w-4" />
            Add Client
          </Button>
        }
      />

      {clients.length === 0 ? (
        <EmptyState
          type="clients"
          title="No clients yet"
          description="Add your first client to get started with invoicing."
          action={
            <Button onClick={() => setShowCreate(true)}>
              <PlusCircle className="mr-2 h-4 w-4" />
              Add Client
            </Button>
          }
        />
      ) : (
        <>
          <div className="mb-6">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Search clients..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full rounded-lg border border-gray-300 bg-white py-2.5 pl-10 pr-4 text-sm placeholder:text-gray-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500"
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((client) => {
              const addr = client.address as Address | null;
              return (
                <div
                  key={client.id}
                  className="group relative rounded-xl border border-gray-200 bg-white p-5 shadow-sm transition-shadow hover:shadow-md"
                >
                  <Link href={`/clients/${client.id}`} className="absolute inset-0 z-10" />
                  <div className="flex items-start justify-between">
                    <div className="min-w-0 flex-1">
                      <h3 className="truncate font-semibold text-gray-900">{client.name}</h3>
                      {client.email && (
                        <div className="mt-1 flex items-center gap-1.5 text-sm text-gray-500">
                          <Mail className="h-3.5 w-3.5 shrink-0" />
                          <span className="truncate">{client.email}</span>
                        </div>
                      )}
                      {client.phone && (
                        <div className="mt-1 flex items-center gap-1.5 text-sm text-gray-500">
                          <Phone className="h-3.5 w-3.5 shrink-0" />
                          <span>{client.phone}</span>
                        </div>
                      )}
                      {addr?.city && (
                        <div className="mt-1 flex items-center gap-1.5 text-sm text-gray-500">
                          <MapPin className="h-3.5 w-3.5 shrink-0" />
                          <span>{[addr.city, addr.state].filter(Boolean).join(", ")}</span>
                        </div>
                      )}
                    </div>
                    <button
                      onClick={(e) => { e.preventDefault(); handleDelete(client.id); }}
                      className="relative z-20 rounded-lg p-1.5 text-gray-400 opacity-0 transition-opacity hover:bg-gray-100 hover:text-danger-500 group-hover:opacity-100"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </>
      )}

      <Modal open={showCreate} onClose={() => setShowCreate(false)} title="Add Client">
        {error && (
          <div className="mb-4 rounded-lg bg-danger-50 p-3 text-sm text-danger-700">
            {error}
          </div>
        )}
        <form action={handleCreate} className="space-y-4">
          <Input label="Name" name="name" placeholder="Client name" required />
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <Input label="Email" name="email" type="email" placeholder="client@example.com" />
            <Input label="Phone" name="phone" type="tel" placeholder="+1 (555) 000-0000" />
          </div>
          <Input label="Street" name="street" placeholder="123 Main St" />
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            <Input label="City" name="city" placeholder="City" />
            <Input label="State" name="state" placeholder="ST" />
            <Input label="ZIP" name="zip" placeholder="00000" />
            <Input label="Country" name="country" placeholder="US" />
          </div>
          <Textarea label="Notes" name="notes" placeholder="Internal notes about this client" />
          <div className="flex justify-end gap-3">
            <Button type="button" variant="ghost" onClick={() => setShowCreate(false)}>
              Cancel
            </Button>
            <Button type="submit" disabled={creating}>
              {creating ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <PlusCircle className="mr-2 h-4 w-4" />}
              Add Client
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
