import { useState, useMemo } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Plus, FileText } from "lucide-react";
import { useDocuments } from "./useDocuments";
import type { DocumentType } from "@/types/document";
import Button from "@/components/ui/Button";
import StatusBadge from "@/components/ui/StatusBadge";
import EmptyState from "@/components/ui/EmptyState";
import Spinner from "@/components/ui/Spinner";
import { formatDate } from "@/lib/utils";
import clsx from "clsx";

const TABS: Array<{ value: DocumentType | "all"; label: string }> = [
  { value: "all", label: "All" },
  { value: "proposal", label: "Proposals" },
  { value: "contract", label: "Contracts" },
];

function DocumentList() {
  const navigate = useNavigate();
  const { list } = useDocuments();
  const [tab, setTab] = useState<DocumentType | "all">("all");

  const filtered = useMemo(() => {
    if (!list.data) return [];
    if (tab === "all") return list.data;
    return list.data.filter((doc) => doc.type === tab);
  }, [list.data, tab]);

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
        <h1 className="text-2xl font-bold text-gray-900">Documents</h1>
        <Button onClick={() => navigate("/documents/new?type=proposal")}>
          <Plus className="mr-1.5 h-4 w-4" />
          New Proposal
        </Button>
      </div>

      {list.data && list.data.length > 0 && (
        <div className="mb-4 flex gap-1 rounded-lg bg-gray-100 p-1">
          {TABS.map((t) => (
            <button
              key={t.value}
              onClick={() => setTab(t.value)}
              className={clsx(
                "rounded-md px-3 py-1.5 text-sm font-medium transition-colors",
                tab === t.value
                  ? "bg-white text-gray-900 shadow-sm"
                  : "text-gray-500 hover:text-gray-700",
              )}
            >
              {t.label}
            </button>
          ))}
        </div>
      )}

      {filtered.length === 0 && tab === "all" ? (
        <EmptyState
          icon={<FileText className="h-12 w-12" />}
          title="No documents yet"
          description="Create a proposal or contract for your clients."
          actionLabel="New Proposal"
          onAction={() => navigate("/documents/new?type=proposal")}
        />
      ) : filtered.length === 0 ? (
        <p className="py-8 text-center text-sm text-gray-500">
          No {tab}s found.
        </p>
      ) : (
        <div className="space-y-2">
          {filtered.map((doc) => (
            <Link
              key={doc.id}
              to={`/documents/${doc.id}`}
              className="flex items-center justify-between rounded-xl border border-gray-200 bg-white p-4 transition-colors hover:border-primary-200"
            >
              <div className="flex items-center gap-3">
                <FileText className="h-5 w-5 text-gray-400" />
                <div>
                  <p className="font-medium text-gray-900">{doc.title}</p>
                  <p className="text-sm text-gray-500">
                    {doc.type === "proposal" ? "Proposal" : "Contract"} &middot;{" "}
                    {formatDate(doc.created_at)}
                  </p>
                </div>
              </div>
              <StatusBadge status={doc.status} type="document" />
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

export default DocumentList;
