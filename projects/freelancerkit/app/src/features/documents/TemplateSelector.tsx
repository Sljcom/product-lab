import clsx from "clsx";
import { FileText } from "lucide-react";
import { DOCUMENT_TEMPLATES, type DocumentTemplate } from "@/types/document";

interface TemplateSelectorProps {
  selected: DocumentTemplate | null;
  onSelect: (template: DocumentTemplate) => void;
}

const TEMPLATE_INFO: Record<DocumentTemplate, { label: string; description: string }> = {
  "web-development": {
    label: "Web Development",
    description: "Website, app, or software project",
  },
  design: {
    label: "Design",
    description: "Logo, branding, UI/UX design",
  },
  photography: {
    label: "Photography",
    description: "Photo shoot, editing, licensing",
  },
  consulting: {
    label: "Consulting",
    description: "Strategy, advisory, coaching",
  },
  writing: {
    label: "Writing",
    description: "Content, copywriting, editing",
  },
  blank: {
    label: "Blank",
    description: "Start from scratch",
  },
};

function TemplateSelector({ selected, onSelect }: TemplateSelectorProps) {
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
      {DOCUMENT_TEMPLATES.map((template) => {
        const info = TEMPLATE_INFO[template];
        return (
          <button
            key={template}
            type="button"
            onClick={() => onSelect(template)}
            className={clsx(
              "flex flex-col items-center gap-2 rounded-xl border-2 p-4 text-center transition-colors",
              selected === template
                ? "border-primary-500 bg-primary-50"
                : "border-gray-200 hover:border-primary-200",
            )}
          >
            <FileText
              className={clsx(
                "h-6 w-6",
                selected === template ? "text-primary-600" : "text-gray-400",
              )}
            />
            <div>
              <p className="text-sm font-medium text-gray-900">{info.label}</p>
              <p className="text-xs text-gray-500">{info.description}</p>
            </div>
          </button>
        );
      })}
    </div>
  );
}

export default TemplateSelector;
