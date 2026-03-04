import { useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { ArrowLeft, Plus, Trash2 } from "lucide-react";
import { useDocuments } from "./useDocuments";
import { useClients } from "@/features/clients/useClients";
import TemplateSelector from "./TemplateSelector";
import type { DocumentFormData, DocumentPricingItem, DocumentTemplate } from "@/types/document";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import Select from "@/components/ui/Select";
import Textarea from "@/components/ui/Textarea";
import Card from "@/components/ui/Card";

function DocumentEditor() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { create } = useDocuments();
  const { list: clientList } = useClients();

  const preselectedClient = searchParams.get("client") ?? "";
  const preselectedType = (searchParams.get("type") ?? "proposal") as "proposal" | "contract";

  const [clientId, setClientId] = useState(preselectedClient);
  const [docType, setDocType] = useState(preselectedType);
  const [title, setTitle] = useState("");
  const [template, setTemplate] = useState<DocumentTemplate | null>(null);
  const [scope, setScope] = useState("");
  const [deliverables, setDeliverables] = useState<string[]>([""]);
  const [timeline, setTimeline] = useState("");
  const [terms, setTerms] = useState("");
  const [pricing, setPricing] = useState<DocumentPricingItem[]>([
    { description: "", quantity: 1, rate: 0 },
  ]);

  const clientOptions = (clientList.data ?? [])
    .filter((c) => !c.archived)
    .map((c) => ({ value: c.id, label: c.name }));

  function addDeliverable() {
    setDeliverables([...deliverables, ""]);
  }

  function updateDeliverable(index: number, value: string) {
    setDeliverables(deliverables.map((d, i) => (i === index ? value : d)));
  }

  function removeDeliverable(index: number) {
    setDeliverables(deliverables.filter((_, i) => i !== index));
  }

  function addPricingItem() {
    setPricing([...pricing, { description: "", quantity: 1, rate: 0 }]);
  }

  function updatePricing(index: number, field: keyof DocumentPricingItem, value: string | number) {
    setPricing(pricing.map((p, i) => (i === index ? { ...p, [field]: value } : p)));
  }

  function removePricing(index: number) {
    setPricing(pricing.filter((_, i) => i !== index));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!clientId || !title) return;

    const formData: DocumentFormData = {
      client_id: clientId,
      type: docType,
      title,
      content: {
        scope: scope || undefined,
        deliverables: deliverables.filter((d) => d.trim()),
        timeline: timeline || undefined,
        pricing: pricing.filter((p) => p.description.trim()),
        terms: terms || undefined,
      },
      template_used: template ?? undefined,
    };

    create.mutate(formData, {
      onSuccess: (doc) => navigate(`/documents/${doc.id}`),
    });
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

      <h1 className="mb-6 text-2xl font-bold text-gray-900">
        Create {docType === "proposal" ? "Proposal" : "Contract"}
      </h1>

      <form onSubmit={handleSubmit} className="space-y-6">
        <Card>
          <h2 className="mb-4 text-lg font-semibold">Template</h2>
          <TemplateSelector selected={template} onSelect={setTemplate} />
        </Card>

        <Card>
          <div className="space-y-4">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <Select
                label="Client"
                options={clientOptions}
                value={clientId}
                onChange={(e) => setClientId(e.target.value)}
                placeholder="Select a client"
              />
              <Select
                label="Type"
                options={[
                  { value: "proposal", label: "Proposal" },
                  { value: "contract", label: "Contract" },
                ]}
                value={docType}
                onChange={(e) => setDocType(e.target.value as "proposal" | "contract")}
              />
            </div>
            <Input
              label="Title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Website Redesign Proposal"
            />
          </div>
        </Card>

        <Card>
          <h2 className="mb-4 text-lg font-semibold">Scope of Work</h2>
          <Textarea
            value={scope}
            onChange={(e) => setScope(e.target.value)}
            placeholder="Describe the scope of the project..."
            rows={6}
          />
        </Card>

        <Card>
          <h2 className="mb-4 text-lg font-semibold">Deliverables</h2>
          <div className="space-y-2">
            {deliverables.map((d, i) => (
              <div key={i} className="flex items-center gap-2">
                <Input
                  value={d}
                  onChange={(e) => updateDeliverable(i, e.target.value)}
                  placeholder={`Deliverable ${i + 1}`}
                  className="flex-1"
                />
                {deliverables.length > 1 && (
                  <button
                    type="button"
                    onClick={() => removeDeliverable(i)}
                    className="text-gray-400 hover:text-red-500"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                )}
              </div>
            ))}
            <Button type="button" variant="ghost" size="sm" onClick={addDeliverable}>
              <Plus className="mr-1 h-4 w-4" />
              Add Deliverable
            </Button>
          </div>
        </Card>

        <Card>
          <h2 className="mb-4 text-lg font-semibold">Pricing</h2>
          <div className="space-y-2">
            {pricing.map((p, i) => (
              <div key={i} className="grid grid-cols-12 items-start gap-2">
                <div className="col-span-6">
                  <Input
                    value={p.description}
                    onChange={(e) => updatePricing(i, "description", e.target.value)}
                    placeholder="Item"
                  />
                </div>
                <div className="col-span-2">
                  <Input
                    type="number"
                    min="1"
                    value={p.quantity}
                    onChange={(e) =>
                      updatePricing(i, "quantity", parseInt(e.target.value) || 1)
                    }
                  />
                </div>
                <div className="col-span-3">
                  <Input
                    type="number"
                    min="0"
                    step="0.01"
                    value={p.rate}
                    onChange={(e) =>
                      updatePricing(i, "rate", parseFloat(e.target.value) || 0)
                    }
                  />
                </div>
                <div className="col-span-1 flex h-10 items-center justify-center">
                  {pricing.length > 1 && (
                    <button
                      type="button"
                      onClick={() => removePricing(i)}
                      className="text-gray-400 hover:text-red-500"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  )}
                </div>
              </div>
            ))}
            <Button type="button" variant="ghost" size="sm" onClick={addPricingItem}>
              <Plus className="mr-1 h-4 w-4" />
              Add Pricing Item
            </Button>
          </div>
        </Card>

        <Card>
          <h2 className="mb-4 text-lg font-semibold">Timeline</h2>
          <Textarea
            value={timeline}
            onChange={(e) => setTimeline(e.target.value)}
            placeholder="Describe milestones and timeline..."
          />
        </Card>

        <Card>
          <h2 className="mb-4 text-lg font-semibold">Terms & Conditions</h2>
          <Textarea
            value={terms}
            onChange={(e) => setTerms(e.target.value)}
            placeholder="Payment terms, cancellation policy, IP ownership..."
            rows={6}
          />
        </Card>

        <div className="flex justify-end gap-3">
          <Button variant="secondary" type="button" onClick={() => navigate(-1)}>
            Cancel
          </Button>
          <Button type="submit" loading={create.isPending} disabled={!clientId || !title}>
            Create {docType === "proposal" ? "Proposal" : "Contract"}
          </Button>
        </div>
      </form>
    </div>
  );
}

export default DocumentEditor;
