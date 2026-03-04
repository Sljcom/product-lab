import { useParams } from "react-router-dom";
import { FileText, Receipt, FolderKanban, CheckCircle } from "lucide-react";
import { usePortal } from "./usePortal";
import Card from "@/components/ui/Card";
import StatusBadge from "@/components/ui/StatusBadge";
import Spinner from "@/components/ui/Spinner";
import { formatCurrency, formatDate, calculateInvoiceTotal } from "@/lib/utils";
import { getInitials } from "@/lib/utils";

function PortalDashboard() {
  const { clientId, token } = useParams<{ clientId: string; token: string }>();
  const { data, isLoading, error } = usePortal(clientId ?? "", token ?? "");

  if (isLoading) {
    return (
      <div className="flex justify-center py-12">
        <Spinner size="lg" />
      </div>
    );
  }

  if (error || !data) {
    return (
      <div className="py-12 text-center">
        <p className="text-lg font-semibold text-gray-900">
          Invalid or expired link
        </p>
        <p className="mt-1 text-sm text-gray-500">
          Please contact your freelancer for an updated link.
        </p>
      </div>
    );
  }

  const { client, documents, invoices, projects } = data;
  const pendingDocs = documents.filter(
    (d) => d.status === "sent" || d.status === "viewed",
  );
  const unpaidInvoices = invoices.filter(
    (i) => i.status !== "paid" && i.status !== "draft",
  );

  return (
    <div>
      <div className="mb-8 flex items-center gap-4">
        <div className="flex h-14 w-14 items-center justify-center rounded-full bg-primary-100 text-lg font-semibold text-primary-700">
          {getInitials(client.name)}
        </div>
        <div>
          <h1 className="text-2xl font-bold text-gray-900">{client.name}</h1>
          {client.company && (
            <p className="text-sm text-gray-500">{client.company}</p>
          )}
        </div>
      </div>

      {pendingDocs.length > 0 && (
        <section className="mb-8">
          <h2 className="mb-4 flex items-center gap-2 text-lg font-semibold text-gray-900">
            <FileText className="h-5 w-5" />
            Pending Documents
          </h2>
          <div className="space-y-2">
            {pendingDocs.map((doc) => (
              <Card key={doc.id}>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium text-gray-900">{doc.title}</p>
                    <p className="text-sm text-gray-500">
                      {doc.type === "proposal" ? "Proposal" : "Contract"} &middot;{" "}
                      {formatDate(doc.created_at)}
                    </p>
                  </div>
                  <StatusBadge status={doc.status} type="document" />
                </div>
              </Card>
            ))}
          </div>
        </section>
      )}

      {unpaidInvoices.length > 0 && (
        <section className="mb-8">
          <h2 className="mb-4 flex items-center gap-2 text-lg font-semibold text-gray-900">
            <Receipt className="h-5 w-5" />
            Outstanding Invoices
          </h2>
          <div className="space-y-2">
            {unpaidInvoices.map((inv) => {
              const { total } = calculateInvoiceTotal(
                inv.items ?? [],
                inv.tax_rate,
                inv.discount,
              );
              return (
                <Card key={inv.id}>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium text-gray-900">{inv.number}</p>
                      <p className="text-sm text-gray-500">
                        Due {formatDate(inv.due_date)}
                      </p>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-lg font-bold text-gray-900">
                        {formatCurrency(total)}
                      </span>
                      <StatusBadge status={inv.status} type="invoice" />
                    </div>
                  </div>
                </Card>
              );
            })}
          </div>
        </section>
      )}

      {projects.length > 0 && (
        <section className="mb-8">
          <h2 className="mb-4 flex items-center gap-2 text-lg font-semibold text-gray-900">
            <FolderKanban className="h-5 w-5" />
            Projects
          </h2>
          <div className="space-y-2">
            {projects.map((project) => {
              const tasks = project.tasks ?? [];
              const total = tasks.length;
              const done = tasks.filter((t) => t.column_name === "Done").length;
              const progress = total > 0 ? Math.round((done / total) * 100) : 0;

              return (
                <Card key={project.id}>
                  <p className="font-medium text-gray-900">{project.title}</p>
                  <div className="mt-2 flex items-center gap-3">
                    <div className="h-2 flex-1 overflow-hidden rounded-full bg-gray-200">
                      <div
                        className="h-full rounded-full bg-primary-500"
                        style={{ width: `${progress}%` }}
                      />
                    </div>
                    <span className="text-sm text-gray-600">{progress}%</span>
                  </div>
                  {total > 0 && (
                    <div className="mt-2 space-y-1">
                      {tasks
                        .filter((t) => t.column_name !== "Done")
                        .slice(0, 5)
                        .map((task) => (
                          <div
                            key={task.id}
                            className="flex items-center gap-2 text-sm text-gray-600"
                          >
                            <span className="h-1.5 w-1.5 rounded-full bg-gray-400" />
                            {task.title}
                          </div>
                        ))}
                      {tasks.filter((t) => t.column_name === "Done").length > 0 && (
                        <div className="flex items-center gap-2 text-sm text-green-600">
                          <CheckCircle className="h-3.5 w-3.5" />
                          {done} task{done !== 1 ? "s" : ""} completed
                        </div>
                      )}
                    </div>
                  )}
                </Card>
              );
            })}
          </div>
        </section>
      )}

      {pendingDocs.length === 0 &&
        unpaidInvoices.length === 0 &&
        projects.length === 0 && (
          <Card>
            <div className="py-8 text-center">
              <CheckCircle className="mx-auto h-12 w-12 text-green-500" />
              <p className="mt-2 text-lg font-semibold text-gray-900">
                All caught up!
              </p>
              <p className="text-sm text-gray-500">
                No pending items right now.
              </p>
            </div>
          </Card>
        )}
    </div>
  );
}

export default PortalDashboard;
