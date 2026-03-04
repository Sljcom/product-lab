import { useParams, useNavigate } from "react-router-dom";
import { ArrowLeft, Send } from "lucide-react";
import { useDocument, useDocuments } from "./useDocuments";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import StatusBadge from "@/components/ui/StatusBadge";
import Spinner from "@/components/ui/Spinner";
import { formatCurrency, formatDate } from "@/lib/utils";

function DocumentPreview() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { data: doc, isLoading } = useDocument(id ?? "");
  const { updateStatus } = useDocuments();

  if (isLoading) {
    return (
      <div className="flex justify-center py-12">
        <Spinner />
      </div>
    );
  }

  if (!doc) {
    return <p className="py-12 text-center text-gray-500">Document not found.</p>;
  }

  function handleSend() {
    if (!doc) return;
    updateStatus.mutate({ id: doc.id, status: "sent" });
  }

  return (
    <div className="mx-auto max-w-3xl">
      <button
        onClick={() => navigate(-1)}
        className="mb-4 flex items-center gap-1 text-sm text-gray-500 hover:text-gray-700"
      >
        <ArrowLeft className="h-4 w-4" />
        Back
      </button>

      <div className="mb-6 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <h1 className="text-2xl font-bold text-gray-900">{doc.title}</h1>
          <StatusBadge status={doc.status} type="document" />
        </div>
        {doc.status === "draft" && (
          <Button onClick={handleSend} loading={updateStatus.isPending}>
            <Send className="mr-1.5 h-4 w-4" />
            Mark as Sent
          </Button>
        )}
      </div>

      <div className="space-y-6">
        <Card>
          <p className="mb-1 text-sm text-gray-500">
            {doc.type === "proposal" ? "Proposal" : "Contract"} &middot;{" "}
            Created {formatDate(doc.created_at)}
            {doc.sent_at && ` &middot; Sent ${formatDate(doc.sent_at)}`}
          </p>
        </Card>

        {doc.content.scope && (
          <Card>
            <h2 className="mb-2 text-lg font-semibold">Scope of Work</h2>
            <p className="whitespace-pre-wrap text-sm text-gray-700">
              {doc.content.scope}
            </p>
          </Card>
        )}

        {doc.content.deliverables && doc.content.deliverables.length > 0 && (
          <Card>
            <h2 className="mb-2 text-lg font-semibold">Deliverables</h2>
            <ul className="list-inside list-disc space-y-1 text-sm text-gray-700">
              {doc.content.deliverables.map((d, i) => (
                <li key={i}>{d}</li>
              ))}
            </ul>
          </Card>
        )}

        {doc.content.pricing && doc.content.pricing.length > 0 && (
          <Card>
            <h2 className="mb-2 text-lg font-semibold">Pricing</h2>
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-200 text-left text-xs uppercase text-gray-500">
                  <th className="pb-2">Item</th>
                  <th className="pb-2 text-right">Qty</th>
                  <th className="pb-2 text-right">Rate</th>
                  <th className="pb-2 text-right">Total</th>
                </tr>
              </thead>
              <tbody>
                {doc.content.pricing.map((p, i) => (
                  <tr key={i} className="border-b border-gray-100">
                    <td className="py-2">{p.description}</td>
                    <td className="py-2 text-right">{p.quantity}</td>
                    <td className="py-2 text-right">{formatCurrency(p.rate)}</td>
                    <td className="py-2 text-right font-medium">
                      {formatCurrency(p.quantity * p.rate)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            <div className="mt-2 text-right text-lg font-bold">
              Total:{" "}
              {formatCurrency(
                doc.content.pricing.reduce(
                  (sum, p) => sum + p.quantity * p.rate,
                  0,
                ),
              )}
            </div>
          </Card>
        )}

        {doc.content.timeline && (
          <Card>
            <h2 className="mb-2 text-lg font-semibold">Timeline</h2>
            <p className="whitespace-pre-wrap text-sm text-gray-700">
              {doc.content.timeline}
            </p>
          </Card>
        )}

        {doc.content.terms && (
          <Card>
            <h2 className="mb-2 text-lg font-semibold">Terms & Conditions</h2>
            <p className="whitespace-pre-wrap text-sm text-gray-700">
              {doc.content.terms}
            </p>
          </Card>
        )}
      </div>
    </div>
  );
}

export default DocumentPreview;
