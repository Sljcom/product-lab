"use client";

import { useState, useRef } from "react";
import { useProfile } from "@/hooks/useProfile";
import { useInvalidateProducts } from "@/hooks/useProducts";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import Badge from "@/components/ui/Badge";
import Skeleton from "@/components/ui/Skeleton";
import ProgressBar from "@/components/ui/ProgressBar";
import Modal from "@/components/ui/Modal";
import { useToast } from "@/components/ui/Toast";
import {
  FileSpreadsheet,
  Upload,
  Download,
  Lock,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  ArrowRight,
  Trash2,
} from "lucide-react";
import Link from "next/link";

interface CsvRow {
  [key: string]: string;
}

interface ValidationResult {
  row: number;
  status: "valid" | "warning" | "error";
  message?: string;
  data: CsvRow;
}

interface ImportResult {
  imported: number;
  skipped: number;
  errors: { row: number; message: string }[];
}

const REQUIRED_FIELDS = ["name", "category"];
const OPTIONAL_FIELDS = [
  "description",
  "sku",
  "manufacturing_country",
  "manufacturing_city",
  "origin_story",
  "repair_guidance",
  "end_of_life",
  "weight_grams",
  "materials",
  "certifications",
];
const ALL_FIELDS = [...REQUIRED_FIELDS, ...OPTIONAL_FIELDS];

const VALID_CATEGORIES = [
  "textile",
  "footwear",
  "leather",
  "ceramics",
  "jewelry",
  "accessories",
  "other",
];

export default function ImportPage() {
  const { data: profile, isLoading: loading } = useProfile();
  const invalidateProducts = useInvalidateProducts();
  const [file, setFile] = useState<File | null>(null);
  const [headers, setHeaders] = useState<string[]>([]);
  const [rows, setRows] = useState<CsvRow[]>([]);
  const [columnMapping, setColumnMapping] = useState<Record<string, string>>(
    {},
  );
  const [validationResults, setValidationResults] = useState<
    ValidationResult[]
  >([]);
  const [step, setStep] = useState<
    "upload" | "mapping" | "preview" | "importing" | "done"
  >("upload");
  const [importProgress, setImportProgress] = useState(0);
  const [importResult, setImportResult] = useState<ImportResult | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();

  function parseCsv(text: string): { headers: string[]; rows: CsvRow[] } {
    const lines = text.split("\n").filter((l) => l.trim().length > 0);
    if (lines.length < 2) return { headers: [], rows: [] };

    const headerLine = lines[0];
    if (!headerLine) return { headers: [], rows: [] };
    const csvHeaders = headerLine.split(",").map((h) => h.trim().toLowerCase());

    const csvRows: CsvRow[] = [];
    for (let i = 1; i < lines.length; i++) {
      const line = lines[i];
      if (!line) continue;
      const values = line.split(",").map((v) => v.trim());
      const row: CsvRow = {};
      csvHeaders.forEach((h, idx) => {
        row[h] = values[idx] ?? "";
      });
      csvRows.push(row);
    }

    return { headers: csvHeaders, rows: csvRows };
  }

  function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const f = e.target.files?.[0];
    if (!f) return;

    if (!f.name.endsWith(".csv")) {
      toast("error", "Please upload a CSV file.");
      return;
    }

    if (f.size > 5 * 1024 * 1024) {
      toast("error", "File size must be under 5MB.");
      return;
    }

    setFile(f);
    const reader = new FileReader();
    reader.onload = (ev) => {
      const text = ev.target?.result as string;
      const { headers: h, rows: r } = parseCsv(text);
      if (h.length === 0) {
        toast("error", "Could not parse CSV headers.");
        return;
      }
      if (r.length > 1000) {
        toast("error", "Maximum 1,000 rows per import.");
        return;
      }
      setHeaders(h);
      setRows(r);

      // Auto-map matching column names
      const autoMap: Record<string, string> = {};
      for (const header of h) {
        const normalized = header.replace(/[\s_-]+/g, "_").toLowerCase();
        const match = ALL_FIELDS.find(
          (f) => f === normalized || f === header.toLowerCase(),
        );
        if (match) {
          autoMap[header] = match;
        }
      }
      setColumnMapping(autoMap);
      setStep("mapping");
    };
    reader.readAsText(f);
  }

  function handleDrop(e: React.DragEvent) {
    e.preventDefault();
    const f = e.dataTransfer.files[0];
    if (!f) return;
    const input = fileInputRef.current;
    if (input) {
      const dt = new DataTransfer();
      dt.items.add(f);
      input.files = dt.files;
      input.dispatchEvent(new Event("change", { bubbles: true }));
    }
  }

  function validateRows(): ValidationResult[] {
    const results: ValidationResult[] = [];
    const mappedFields = Object.values(columnMapping);

    for (let i = 0; i < rows.length; i++) {
      const row = rows[i];
      if (!row) continue;

      // Build mapped data
      const mapped: CsvRow = {};
      for (const [csvCol, appField] of Object.entries(columnMapping)) {
        mapped[appField] = row[csvCol] ?? "";
      }

      // Check required fields
      if (!mappedFields.includes("name") || !mapped["name"]?.trim()) {
        results.push({
          row: i + 1,
          status: "error",
          message: "Missing required field: name",
          data: mapped,
        });
        continue;
      }

      if (!mappedFields.includes("category") || !mapped["category"]?.trim()) {
        results.push({
          row: i + 1,
          status: "error",
          message: "Missing required field: category",
          data: mapped,
        });
        continue;
      }

      // Validate category
      if (
        mapped["category"] &&
        !VALID_CATEGORIES.includes(mapped["category"].toLowerCase())
      ) {
        results.push({
          row: i + 1,
          status: "error",
          message: `Invalid category: "${mapped["category"]}". Valid: ${VALID_CATEGORIES.join(", ")}`,
          data: mapped,
        });
        continue;
      }

      // Warnings
      const warnings: string[] = [];
      if (!mapped["description"]) warnings.push("No description");
      if (!mapped["manufacturing_country"])
        warnings.push("No manufacturing country");

      if (warnings.length > 0) {
        results.push({
          row: i + 1,
          status: "warning",
          message: warnings.join("; "),
          data: mapped,
        });
      } else {
        results.push({
          row: i + 1,
          status: "valid",
          data: mapped,
        });
      }
    }

    return results;
  }

  function handleValidate() {
    const results = validateRows();
    setValidationResults(results);
    setStep("preview");
  }

  async function handleImport() {
    const validRows = validationResults.filter((r) => r.status !== "error");
    if (validRows.length === 0) {
      toast("error", "No valid rows to import.");
      return;
    }

    setStep("importing");
    setImportProgress(0);

    let imported = 0;
    let skipped = 0;
    const errors: { row: number; message: string }[] = [];

    for (let i = 0; i < validRows.length; i++) {
      const vr = validRows[i];
      if (!vr) continue;

      try {
        const body: Record<string, unknown> = {
          name: vr.data["name"] ?? "",
          category: (vr.data["category"] ?? "other").toLowerCase(),
        };
        if (vr.data["description"])
          body["description"] = vr.data["description"];
        if (vr.data["sku"]) body["sku"] = vr.data["sku"];
        if (vr.data["manufacturing_country"])
          body["manufacturing_country"] = vr.data["manufacturing_country"];
        if (vr.data["manufacturing_city"])
          body["manufacturing_city"] = vr.data["manufacturing_city"];
        if (vr.data["origin_story"])
          body["origin_story"] = vr.data["origin_story"];
        if (vr.data["repair_guidance"])
          body["repair_guidance"] = vr.data["repair_guidance"];
        if (vr.data["end_of_life"])
          body["end_of_life"] = vr.data["end_of_life"];
        if (vr.data["weight_grams"])
          body["weight_grams"] = parseInt(vr.data["weight_grams"], 10) || null;

        // Materials: comma-separated "material:percentage" pairs
        if (vr.data["materials"]) {
          const materials = vr.data["materials"].split(";").map((m) => {
            const [name, pct] = m.split(":").map((s) => s.trim());
            return {
              name: name ?? "",
              percentage: parseInt(pct ?? "0", 10),
              origin_country: "",
            };
          });
          body["materials"] = materials;
        }

        // Certifications: comma-separated
        if (vr.data["certifications"]) {
          body["certifications"] = vr.data["certifications"]
            .split(",")
            .map((c) => c.trim());
        }

        const res = await fetch("/api/products", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(body),
        });

        if (res.ok) {
          imported++;
        } else {
          const err = await res.json();
          errors.push({
            row: vr.row,
            message: err.error || "Failed to create",
          });
          skipped++;
        }
      } catch {
        errors.push({ row: vr.row, message: "Network error" });
        skipped++;
      }

      setImportProgress(((i + 1) / validRows.length) * 100);
    }

    setImportResult({ imported, skipped, errors });
    setStep("done");
    if (imported > 0) invalidateProducts();
  }

  function handleReset() {
    setFile(null);
    setHeaders([]);
    setRows([]);
    setColumnMapping({});
    setValidationResults([]);
    setImportResult(null);
    setStep("upload");
    setImportProgress(0);
    if (fileInputRef.current) fileInputRef.current.value = "";
  }

  function downloadTemplate() {
    const csv = [ALL_FIELDS.join(","), ""].join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "passportforge-template.csv";
    a.click();
    URL.revokeObjectURL(url);
  }

  if (loading) {
    return (
      <div className="space-y-6">
        <Skeleton className="h-8 w-48" />
        <Skeleton className="h-64" />
      </div>
    );
  }

  if (!profile) return null;

  // Gate: Studio only
  if (profile.plan !== "studio") {
    return (
      <div className="space-y-6">
        <h1 className="font-serif text-2xl text-ink">CSV Import</h1>
        <Card className="text-center py-16">
          <div className="h-16 w-16 rounded-full bg-mist flex items-center justify-center mx-auto mb-4">
            <Lock className="h-8 w-8 text-slate" />
          </div>
          <h2 className="font-serif text-xl text-ink mb-2">
            Upgrade to Studio for bulk import
          </h2>
          <p className="text-sm text-slate mb-6 max-w-md mx-auto">
            Import hundreds of products at once from a CSV file. Perfect for
            brands with larger catalogs that need to create passports quickly.
          </p>
          <Link href="/billing">
            <Button variant="accent">Upgrade to Studio</Button>
          </Link>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="font-serif text-2xl text-ink">CSV Import</h1>
        <Button variant="ghost" size="sm" onClick={downloadTemplate}>
          <Download className="h-4 w-4" />
          Download Template
        </Button>
      </div>

      {/* Step indicator */}
      <div className="flex items-center gap-2 text-xs text-slate">
        {["Upload", "Map Columns", "Preview", "Import"].map((label, i) => {
          const stepIndex =
            step === "upload"
              ? 0
              : step === "mapping"
                ? 1
                : step === "preview"
                  ? 2
                  : 3;
          return (
            <div key={label} className="flex items-center gap-2">
              {i > 0 && <div className="w-8 h-px bg-cloud" />}
              <span
                className={
                  i <= stepIndex ? "text-forge-blue font-medium" : "text-slate"
                }
              >
                {label}
              </span>
            </div>
          );
        })}
      </div>

      {/* Upload step */}
      {step === "upload" && (
        <Card>
          <div
            className="border-2 border-dashed border-cloud rounded-card p-12 text-center hover:border-forge-teal transition-colors cursor-pointer"
            onClick={() => fileInputRef.current?.click()}
            onDragOver={(e) => e.preventDefault()}
            onDrop={handleDrop}
          >
            <Upload className="h-10 w-10 text-slate mx-auto mb-4" />
            <p className="text-sm text-ink mb-1">
              Drop your CSV file here or click to browse
            </p>
            <p className="text-xs text-slate">Max 5MB, up to 1,000 rows</p>
            <input
              ref={fileInputRef}
              type="file"
              accept=".csv"
              onChange={handleFileChange}
              className="hidden"
            />
          </div>
        </Card>
      )}

      {/* Mapping step */}
      {step === "mapping" && (
        <Card>
          <h2 className="font-medium text-ink mb-4">
            Map CSV Columns to Fields
          </h2>
          <p className="text-sm text-slate mb-4">
            {file?.name} — {rows.length} rows detected
          </p>
          <div className="space-y-3">
            {headers.map((header) => (
              <div
                key={header}
                className="flex items-center gap-4"
              >
                <span className="text-sm text-charcoal w-40 truncate font-mono">
                  {header}
                </span>
                <ArrowRight className="h-4 w-4 text-slate shrink-0" />
                <select
                  value={columnMapping[header] ?? ""}
                  onChange={(e) =>
                    setColumnMapping({
                      ...columnMapping,
                      [header]: e.target.value,
                    })
                  }
                  className="flex-1 px-3 py-2 border border-cloud rounded-button text-sm text-ink bg-white focus:outline-none focus:ring-2 focus:ring-forge-teal/40"
                >
                  <option value="">— Skip this column —</option>
                  {ALL_FIELDS.map((field) => (
                    <option key={field} value={field}>
                      {field}
                      {REQUIRED_FIELDS.includes(field) ? " *" : ""}
                    </option>
                  ))}
                </select>
              </div>
            ))}
          </div>
          <div className="flex justify-between mt-6">
            <Button variant="ghost" onClick={handleReset}>
              Cancel
            </Button>
            <Button onClick={handleValidate}>
              Validate & Preview
              <ArrowRight className="h-4 w-4" />
            </Button>
          </div>
        </Card>
      )}

      {/* Preview step */}
      {step === "preview" && (
        <>
          {/* Summary */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <Card>
              <div className="flex items-center gap-3">
                <CheckCircle2 className="h-5 w-5 text-success" />
                <div>
                  <p className="text-xl font-semibold text-ink">
                    {validationResults.filter((r) => r.status === "valid").length}
                  </p>
                  <p className="text-xs text-slate">Valid rows</p>
                </div>
              </div>
            </Card>
            <Card>
              <div className="flex items-center gap-3">
                <AlertTriangle className="h-5 w-5 text-warning" />
                <div>
                  <p className="text-xl font-semibold text-ink">
                    {
                      validationResults.filter((r) => r.status === "warning")
                        .length
                    }
                  </p>
                  <p className="text-xs text-slate">Warnings (will import)</p>
                </div>
              </div>
            </Card>
            <Card>
              <div className="flex items-center gap-3">
                <XCircle className="h-5 w-5 text-error" />
                <div>
                  <p className="text-xl font-semibold text-ink">
                    {
                      validationResults.filter((r) => r.status === "error")
                        .length
                    }
                  </p>
                  <p className="text-xs text-slate">Errors (will skip)</p>
                </div>
              </div>
            </Card>
          </div>

          {/* Preview table */}
          <Card padding="sm">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-cloud">
                    <th className="text-left py-2 px-3 text-xs text-slate font-medium">
                      Row
                    </th>
                    <th className="text-left py-2 px-3 text-xs text-slate font-medium">
                      Status
                    </th>
                    <th className="text-left py-2 px-3 text-xs text-slate font-medium">
                      Name
                    </th>
                    <th className="text-left py-2 px-3 text-xs text-slate font-medium">
                      Category
                    </th>
                    <th className="text-left py-2 px-3 text-xs text-slate font-medium">
                      Message
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {validationResults.slice(0, 20).map((vr) => (
                    <tr key={vr.row} className="border-b border-cloud/50">
                      <td className="py-2 px-3 text-xs text-slate">
                        {vr.row}
                      </td>
                      <td className="py-2 px-3">
                        <Badge
                          variant={
                            vr.status === "valid"
                              ? "compliant"
                              : vr.status === "warning"
                                ? "warning"
                                : "non_compliant"
                          }
                        >
                          {vr.status}
                        </Badge>
                      </td>
                      <td className="py-2 px-3 text-ink truncate max-w-[200px]">
                        {vr.data["name"] ?? "—"}
                      </td>
                      <td className="py-2 px-3 text-charcoal capitalize">
                        {vr.data["category"] ?? "—"}
                      </td>
                      <td className="py-2 px-3 text-xs text-slate">
                        {vr.message ?? "OK"}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {validationResults.length > 20 && (
                <p className="text-xs text-slate text-center py-2">
                  Showing first 20 of {validationResults.length} rows
                </p>
              )}
            </div>
          </Card>

          <div className="flex justify-between">
            <Button variant="ghost" onClick={() => setStep("mapping")}>
              Back to Mapping
            </Button>
            <Button
              onClick={handleImport}
              disabled={
                validationResults.filter((r) => r.status !== "error").length ===
                0
              }
            >
              Import{" "}
              {validationResults.filter((r) => r.status !== "error").length}{" "}
              Products
              <ArrowRight className="h-4 w-4" />
            </Button>
          </div>
        </>
      )}

      {/* Importing step */}
      {step === "importing" && (
        <Card className="text-center py-12">
          <FileSpreadsheet className="h-10 w-10 text-forge-teal mx-auto mb-4" />
          <h2 className="font-medium text-ink mb-4">Importing products...</h2>
          <div className="max-w-sm mx-auto">
            <ProgressBar value={importProgress} showLabel />
          </div>
        </Card>
      )}

      {/* Done step */}
      {step === "done" && importResult && (
        <>
          <Card className="text-center py-12">
            <CheckCircle2 className="h-12 w-12 text-success mx-auto mb-4" />
            <h2 className="font-serif text-xl text-ink mb-2">
              Import Complete
            </h2>
            <p className="text-sm text-slate mb-6">
              {importResult.imported} products imported
              {importResult.skipped > 0
                ? `, ${importResult.skipped} skipped`
                : ""}
            </p>
            <div className="flex justify-center gap-3">
              <Button variant="ghost" onClick={handleReset}>
                <Trash2 className="h-4 w-4" />
                Import More
              </Button>
              <Link href="/products">
                <Button>View Products</Button>
              </Link>
            </div>
          </Card>

          {importResult.errors.length > 0 && (
            <Card>
              <h3 className="font-medium text-ink mb-3 flex items-center gap-2">
                <XCircle className="h-4 w-4 text-error" />
                Errors ({importResult.errors.length})
              </h3>
              <div className="space-y-1">
                {importResult.errors.map((err) => (
                  <p key={err.row} className="text-xs text-slate">
                    Row {err.row}: {err.message}
                  </p>
                ))}
              </div>
            </Card>
          )}
        </>
      )}
    </div>
  );
}
