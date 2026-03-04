import { useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import {
  ArrowLeft,
  Mail,
  Phone,
  Building,
  Copy,
  FileText,
  Receipt,
  FolderKanban,
  Pencil,
  Archive,
} from "lucide-react";
import { useClient, useClients } from "./useClients";
import ClientForm from "./ClientForm";
import type { ClientFormData } from "@/types/client";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import Modal from "@/components/ui/Modal";
import Spinner from "@/components/ui/Spinner";
import { generatePortalUrl, getInitials } from "@/lib/utils";

function ClientDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { data: client, isLoading } = useClient(id ?? "");
  const { update, archive } = useClients();
  const [showEdit, setShowEdit] = useState(false);
  const [copied, setCopied] = useState(false);

  if (isLoading) {
    return (
      <div className="flex justify-center py-12">
        <Spinner />
      </div>
    );
  }

  if (!client) {
    return <p className="py-12 text-center text-gray-500">Client not found.</p>;
  }

  function handleUpdate(data: ClientFormData) {
    if (!client) return;
    update.mutate(
      { ...data, id: client.id },
      { onSuccess: () => setShowEdit(false) },
    );
  }

  function handleArchive() {
    if (!client) return;
    if (confirm("Archive this client? They will be hidden from your list.")) {
      archive.mutate(client.id, {
        onSuccess: () => navigate("/clients"),
      });
    }
  }

  function handleCopyPortalLink() {
    if (!client) return;
    const url = generatePortalUrl(client.id, client.portal_token);
    void navigator.clipboard.writeText(url);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <div>
      <button
        onClick={() => navigate("/clients")}
        className="mb-4 flex items-center gap-1 text-sm text-gray-500 hover:text-gray-700"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Clients
      </button>

      <Card>
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-4">
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-primary-100 text-lg font-semibold text-primary-700">
              {getInitials(client.name)}
            </div>
            <div>
              <h1 className="text-xl font-bold text-gray-900">{client.name}</h1>
              <div className="mt-1 flex flex-wrap items-center gap-3 text-sm text-gray-500">
                <span className="flex items-center gap-1">
                  <Mail className="h-3.5 w-3.5" />
                  {client.email}
                </span>
                {client.phone && (
                  <span className="flex items-center gap-1">
                    <Phone className="h-3.5 w-3.5" />
                    {client.phone}
                  </span>
                )}
                {client.company && (
                  <span className="flex items-center gap-1">
                    <Building className="h-3.5 w-3.5" />
                    {client.company}
                  </span>
                )}
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Button
              variant="secondary"
              size="sm"
              onClick={handleCopyPortalLink}
            >
              <Copy className="mr-1.5 h-3.5 w-3.5" />
              {copied ? "Copied!" : "Portal Link"}
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setShowEdit(true)}
            >
              <Pencil className="h-3.5 w-3.5" />
            </Button>
            <Button variant="ghost" size="sm" onClick={handleArchive}>
              <Archive className="h-3.5 w-3.5" />
            </Button>
          </div>
        </div>

        {client.notes && (
          <p className="mt-4 text-sm text-gray-600">{client.notes}</p>
        )}
      </Card>

      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
        <Link
          to={`/documents/new?client=${client.id}&type=proposal`}
          className="flex items-center gap-3 rounded-xl border border-gray-200 bg-white p-4 transition-colors hover:border-primary-200"
        >
          <FileText className="h-5 w-5 text-primary-600" />
          <span className="text-sm font-medium">New Proposal</span>
        </Link>
        <Link
          to={`/invoices/new?client=${client.id}`}
          className="flex items-center gap-3 rounded-xl border border-gray-200 bg-white p-4 transition-colors hover:border-primary-200"
        >
          <Receipt className="h-5 w-5 text-primary-600" />
          <span className="text-sm font-medium">New Invoice</span>
        </Link>
        <Link
          to={`/projects/new?client=${client.id}`}
          className="flex items-center gap-3 rounded-xl border border-gray-200 bg-white p-4 transition-colors hover:border-primary-200"
        >
          <FolderKanban className="h-5 w-5 text-primary-600" />
          <span className="text-sm font-medium">New Project</span>
        </Link>
      </div>

      <Modal
        open={showEdit}
        onClose={() => setShowEdit(false)}
        title="Edit Client"
      >
        <ClientForm
          defaultValues={{
            name: client.name,
            email: client.email,
            company: client.company ?? "",
            phone: client.phone ?? "",
            notes: client.notes ?? "",
          }}
          onSubmit={handleUpdate}
          loading={update.isPending}
          submitLabel="Update Client"
        />
      </Modal>
    </div>
  );
}

export default ClientDetail;
