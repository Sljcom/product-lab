import { useState, useMemo } from "react";
import { Plus, Search, Users } from "lucide-react";
import { useClients } from "./useClients";
import ClientCard from "./ClientCard";
import ClientForm from "./ClientForm";
import type { ClientFormData } from "@/types/client";
import Button from "@/components/ui/Button";
import Modal from "@/components/ui/Modal";
import Input from "@/components/ui/Input";
import EmptyState from "@/components/ui/EmptyState";
import Spinner from "@/components/ui/Spinner";

function ClientList() {
  const { list, create } = useClients();
  const [showAdd, setShowAdd] = useState(false);
  const [search, setSearch] = useState("");

  const filteredClients = useMemo(() => {
    if (!list.data) return [];
    const q = search.toLowerCase();
    return list.data
      .filter((c) => !c.archived)
      .filter(
        (c) =>
          !q ||
          c.name.toLowerCase().includes(q) ||
          c.email.toLowerCase().includes(q) ||
          c.company?.toLowerCase().includes(q),
      );
  }, [list.data, search]);

  function handleCreate(data: ClientFormData) {
    create.mutate(data, {
      onSuccess: () => setShowAdd(false),
    });
  }

  if (list.isLoading) {
    return (
      <div className="flex justify-center py-12">
        <Spinner />
      </div>
    );
  }

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900">Clients</h1>
        <Button onClick={() => setShowAdd(true)}>
          <Plus className="mr-1.5 h-4 w-4" />
          Add Client
        </Button>
      </div>

      {list.data && list.data.length > 0 && (
        <div className="mb-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
            <Input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search clients..."
              className="pl-9"
            />
          </div>
        </div>
      )}

      {filteredClients.length === 0 && !search ? (
        <EmptyState
          icon={<Users className="h-12 w-12" />}
          title="No clients yet"
          description="Add your first client to get started with invoicing and project tracking."
          actionLabel="Add Client"
          onAction={() => setShowAdd(true)}
        />
      ) : filteredClients.length === 0 ? (
        <p className="py-8 text-center text-sm text-gray-500">
          No clients match your search.
        </p>
      ) : (
        <div className="space-y-2">
          {filteredClients.map((client) => (
            <ClientCard key={client.id} client={client} />
          ))}
        </div>
      )}

      <Modal
        open={showAdd}
        onClose={() => setShowAdd(false)}
        title="Add Client"
      >
        <ClientForm
          onSubmit={handleCreate}
          loading={create.isPending}
          submitLabel="Add Client"
        />
      </Modal>
    </div>
  );
}

export default ClientList;
