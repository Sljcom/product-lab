"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Save, Send, Eye } from "lucide-react";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import Textarea from "@/components/ui/Textarea";
import Select from "@/components/ui/Select";
import Card from "@/components/ui/Card";
import ContractPreview from "@/components/contracts/ContractPreview";
import { getTemplate } from "@/lib/templates";
import type { TemplateType } from "@/lib/types";
import { TEMPLATE_CONFIG } from "@/lib/constants";

interface ContractBuilderProps {
  templateType: TemplateType;
}

function ContractBuilder({ templateType }: ContractBuilderProps) {
  const template = getTemplate(templateType);
  const config = TEMPLATE_CONFIG[templateType];
  const [currentSection, setCurrentSection] = useState(0);
  const [formData, setFormData] = useState<Record<string, string | number>>({});
  const [showPreview, setShowPreview] = useState(false);
  const [contractTitle, setContractTitle] = useState<string>(config.name);

  const sections = template.sections;
  const section = sections[currentSection];

  const updateField = (name: string, value: string | number) => {
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const isCurrentSectionComplete = useMemo(() => {
    if (!section) return false;
    return section.fields
      .filter((f) => f.required)
      .every((f) => {
        const val = formData[f.name];
        if (val === undefined || val === "") return false;
        return true;
      });
  }, [section, formData]);

  const previewSections = useMemo(() => {
    try {
      return template.generateContent(
        formData,
        { name: "Your Name", business: "Your Business", email: "you@example.com", address: "Your Address" },
        { name: "Client Name", email: "client@example.com", company: "Client Company" }
      );
    } catch {
      return [];
    }
  }, [template, formData]);

  const allComplete = sections.every((s) =>
    s.fields.filter((f) => f.required).every((f) => {
      const val = formData[f.name];
      return val !== undefined && val !== "";
    })
  );

  if (showPreview) {
    return (
      <div>
        <div className="flex items-center justify-between mb-6">
          <Button variant="ghost" onClick={() => setShowPreview(false)}>
            <ArrowLeft className="h-4 w-4" />
            Back to Editor
          </Button>
          <div className="flex items-center gap-3">
            <Button variant="secondary">
              <Save className="h-4 w-4" />
              Save as Draft
            </Button>
            <Button disabled={!allComplete}>
              <Send className="h-4 w-4" />
              Send for Signature
            </Button>
          </div>
        </div>
        <ContractPreview
          title={contractTitle}
          contractNumber="CS-001"
          issueDate={new Date().toISOString()}
          sections={previewSections}
          providerName="Your Name"
          clientName="Client Name"
          showBranding={true}
        />
      </div>
    );
  }

  return (
    <div>
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <Link href="/contracts/new">
            <Button variant="ghost" size="sm">
              <ArrowLeft className="h-4 w-4" />
            </Button>
          </Link>
          <div>
            <h1 className="text-2xl font-bold text-slate-900">{config.name}</h1>
            <p className="text-sm text-slate-500">{config.description}</p>
          </div>
        </div>
        <Button variant="secondary" onClick={() => setShowPreview(true)}>
          <Eye className="h-4 w-4" />
          Preview
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Form */}
        <div className="lg:col-span-2">
          {/* Contract title */}
          <Card className="mb-6">
            <Input
              label="Contract Title"
              value={contractTitle}
              onChange={(e) => setContractTitle(e.target.value)}
              placeholder="Give this contract a name"
              required
            />
          </Card>

          {/* Section navigation */}
          <div className="flex items-center gap-2 mb-4 overflow-x-auto">
            {sections.map((s, i) => (
              <button
                key={s.id}
                onClick={() => setCurrentSection(i)}
                className={`shrink-0 px-3 py-1.5 rounded-full text-sm font-medium transition-colors ${
                  i === currentSection
                    ? "bg-teal-600 text-white"
                    : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                }`}
              >
                {s.title}
              </button>
            ))}
          </div>

          {/* Current section fields */}
          {section && (
            <Card>
              <h2 className="text-lg font-semibold text-slate-900 mb-4">
                {section.title}
              </h2>
              <div className="space-y-4">
                {section.fields.map((field) => {
                  const value = formData[field.name] ?? field.defaultValue ?? "";
                  if (field.type === "textarea") {
                    return (
                      <Textarea
                        key={field.name}
                        label={field.label}
                        name={field.name}
                        value={String(value)}
                        onChange={(e) => updateField(field.name, e.target.value)}
                        placeholder={field.placeholder}
                        required={field.required}
                        hint={field.hint}
                      />
                    );
                  }
                  if (field.type === "select" && field.options) {
                    return (
                      <Select
                        key={field.name}
                        label={field.label}
                        name={field.name}
                        value={String(value)}
                        onChange={(e) => updateField(field.name, e.target.value)}
                        options={field.options}
                        placeholder="Select..."
                        required={field.required}
                      />
                    );
                  }
                  if (field.type === "number" || field.type === "currency") {
                    return (
                      <Input
                        key={field.name}
                        label={field.label}
                        name={field.name}
                        type="number"
                        value={String(value)}
                        onChange={(e) =>
                          updateField(field.name, e.target.value ? Number(e.target.value) : "")
                        }
                        placeholder={field.placeholder}
                        required={field.required}
                        hint={field.hint}
                        min={0}
                        step={field.type === "currency" ? "0.01" : "1"}
                      />
                    );
                  }
                  return (
                    <Input
                      key={field.name}
                      label={field.label}
                      name={field.name}
                      type={field.type === "date" ? "date" : "text"}
                      value={String(value)}
                      onChange={(e) => updateField(field.name, e.target.value)}
                      placeholder={field.placeholder}
                      required={field.required}
                      hint={field.hint}
                    />
                  );
                })}
              </div>

              {/* Section navigation buttons */}
              <div className="flex items-center justify-between mt-6 pt-4 border-t border-slate-100">
                <Button
                  variant="ghost"
                  onClick={() => setCurrentSection((prev) => prev - 1)}
                  disabled={currentSection === 0}
                >
                  <ArrowLeft className="h-4 w-4" />
                  Previous
                </Button>
                {currentSection < sections.length - 1 ? (
                  <Button
                    onClick={() => setCurrentSection((prev) => prev + 1)}
                    disabled={!isCurrentSectionComplete}
                  >
                    Next
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                ) : (
                  <div className="flex items-center gap-3">
                    <Button variant="secondary">
                      <Save className="h-4 w-4" />
                      Save Draft
                    </Button>
                    <Button
                      onClick={() => setShowPreview(true)}
                      disabled={!allComplete}
                    >
                      Review & Send
                      <ArrowRight className="h-4 w-4" />
                    </Button>
                  </div>
                )}
              </div>
            </Card>
          )}
        </div>

        {/* Live preview sidebar (desktop only) */}
        <div className="hidden lg:block">
          <div className="sticky top-8">
            <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-3">
              Live Preview
            </h3>
            <div className="transform scale-[0.55] origin-top-left w-[180%]">
              <ContractPreview
                title={contractTitle}
                contractNumber="CS-001"
                issueDate={new Date().toISOString()}
                sections={previewSections}
                providerName="Your Name"
                clientName="Client Name"
                showBranding={true}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ContractBuilder;
