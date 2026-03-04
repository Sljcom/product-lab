import type { ContractSection } from "@/lib/templates";
import { formatDate } from "@/lib/utils";

interface ContractPreviewProps {
  title: string;
  contractNumber: string;
  issueDate: string;
  sections: ContractSection[];
  providerSignatureUrl?: string | null;
  clientSignatureUrl?: string | null;
  providerName?: string;
  clientName?: string;
  providerSignedAt?: string | null;
  clientSignedAt?: string | null;
  showBranding?: boolean;
}

function ContractPreview({
  title,
  contractNumber,
  issueDate,
  sections,
  providerSignatureUrl,
  clientSignatureUrl,
  providerName,
  clientName,
  providerSignedAt,
  clientSignedAt,
  showBranding = true,
}: ContractPreviewProps) {
  return (
    <div className="bg-white rounded-xl shadow-xl border border-slate-200 overflow-hidden max-w-2xl mx-auto">
      {/* Header */}
      <div className="px-8 pt-8 pb-6 border-b border-slate-200">
        <div className="flex items-start justify-between">
          <div>
            <h1 className="font-serif text-xl font-semibold text-slate-900">
              {title}
            </h1>
          </div>
          <div className="text-right text-sm text-slate-500 font-mono">
            <p>{contractNumber}</p>
            <p>{formatDate(issueDate)}</p>
          </div>
        </div>
      </div>

      {/* Sections */}
      <div className="px-8 py-6 space-y-6">
        {sections.map((section, i) => (
          <div key={i}>
            <h2 className="font-serif text-sm font-semibold text-teal-700 uppercase tracking-wider mb-3">
              {section.heading}
            </h2>
            <div className="space-y-2">
              {section.paragraphs.map((p, j) => (
                <p
                  key={j}
                  className="font-serif text-sm text-slate-700 leading-relaxed whitespace-pre-line"
                >
                  {p}
                </p>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Signatures */}
      <div className="px-8 py-6 border-t border-slate-200">
        <h2 className="font-serif text-sm font-semibold text-teal-700 uppercase tracking-wider mb-6">
          SIGNATURES
        </h2>
        <div className="grid grid-cols-2 gap-8">
          <div>
            <p className="text-xs text-slate-500 mb-2">Provider</p>
            <div className="h-20 border-b-2 border-slate-300 flex items-end pb-1">
              {providerSignatureUrl ? (
                <img
                  src={providerSignatureUrl}
                  alt="Provider signature"
                  className="max-h-16 object-contain"
                />
              ) : (
                <p className="text-sm text-slate-300 italic">Pending</p>
              )}
            </div>
            <p className="text-sm text-slate-700 mt-2">{providerName}</p>
            {providerSignedAt && (
              <p className="text-xs text-slate-400 font-mono">
                {formatDate(providerSignedAt)}
              </p>
            )}
          </div>
          <div>
            <p className="text-xs text-slate-500 mb-2">Client</p>
            <div className="h-20 border-b-2 border-slate-300 flex items-end pb-1">
              {clientSignatureUrl ? (
                <img
                  src={clientSignatureUrl}
                  alt="Client signature"
                  className="max-h-16 object-contain"
                />
              ) : (
                <p className="text-sm text-slate-300 italic">Pending</p>
              )}
            </div>
            <p className="text-sm text-slate-700 mt-2">{clientName}</p>
            {clientSignedAt && (
              <p className="text-xs text-slate-400 font-mono">
                {formatDate(clientSignedAt)}
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Branding */}
      {showBranding && (
        <div className="px-8 py-3 bg-slate-50 border-t border-slate-200 text-center">
          <p className="text-xs text-slate-400">
            Made with{" "}
            <span className="font-semibold">
              Contract<span className="text-teal-600">Snap</span>
            </span>
          </p>
        </div>
      )}
    </div>
  );
}

export default ContractPreview;
