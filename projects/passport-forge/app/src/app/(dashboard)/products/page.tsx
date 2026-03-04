"use client";

import { useState, useCallback, useEffect, useRef, useMemo } from "react";
import Link from "next/link";
import Image from "next/image";
import { Plus, Search, CheckCircle2, AlertTriangle, XCircle, QrCode, Download, X, FileDown, ArrowUpDown } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { useProducts } from "@/hooks/useProducts";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import Badge from "@/components/ui/Badge";
import Skeleton from "@/components/ui/Skeleton";

type FilterStatus = "all" | "published" | "draft" | "compliant" | "non_compliant";
type SortOption = "newest" | "oldest" | "name_asc" | "name_desc" | "compliance" | "category";
type QRFormat = "png" | "svg";

const SORT_OPTIONS: { value: SortOption; label: string }[] = [
  { value: "newest", label: "Newest first" },
  { value: "oldest", label: "Oldest first" },
  { value: "name_asc", label: "Name A\u2013Z" },
  { value: "name_desc", label: "Name Z\u2013A" },
  { value: "compliance", label: "Compliance status" },
  { value: "category", label: "Category" },
];

const COMPLIANCE_ORDER: Record<string, number> = {
  non_compliant: 0,
  partial: 1,
  draft: 2,
  compliant: 3,
};

function useDebounce<T>(value: T, delay: number): T {
  const [debouncedValue, setDebouncedValue] = useState(value);
  const timerRef = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => {
    timerRef.current = setTimeout(() => setDebouncedValue(value), delay);
    return () => clearTimeout(timerRef.current);
  }, [value, delay]);

  return debouncedValue;
}

export default function ProductsPage() {
  const { data: products = [], isLoading: loading } = useProducts();
  const [search, setSearch] = useState("");
  const debouncedSearch = useDebounce(search, 250);
  const [filter, setFilter] = useState<FilterStatus>("all");
  const [sort, setSort] = useState<SortOption>("newest");
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const [downloading, setDownloading] = useState(false);

  const filtered = useMemo(() => {
    const searchLower = debouncedSearch.toLowerCase();
    const result = products.filter((p) => {
      const matchesSearch = p.name.toLowerCase().includes(searchLower);
      const matchesFilter =
        filter === "all" ||
        (filter === "published" && p.status === "published") ||
        (filter === "draft" && p.status === "draft") ||
        (filter === "compliant" && p.compliance_status === "compliant") ||
        (filter === "non_compliant" && p.compliance_status === "non_compliant");
      return matchesSearch && matchesFilter;
    });

    result.sort((a, b) => {
      switch (sort) {
        case "newest":
          return new Date(b.updated_at).getTime() - new Date(a.updated_at).getTime();
        case "oldest":
          return new Date(a.updated_at).getTime() - new Date(b.updated_at).getTime();
        case "name_asc":
          return a.name.localeCompare(b.name);
        case "name_desc":
          return b.name.localeCompare(a.name);
        case "compliance":
          return (COMPLIANCE_ORDER[a.compliance_status] ?? 2) - (COMPLIANCE_ORDER[b.compliance_status] ?? 2);
        case "category":
          return a.category.localeCompare(b.category);
        default:
          return 0;
      }
    });

    return result;
  }, [products, debouncedSearch, filter, sort]);

  const filters: { value: FilterStatus; label: string }[] = [
    { value: "all", label: "All" },
    { value: "published", label: "Published" },
    { value: "draft", label: "Drafts" },
    { value: "compliant", label: "Compliant" },
    { value: "non_compliant", label: "Non-compliant" },
  ];

  const toggleSelect = useCallback((id: string, e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  }, []);

  const selectAll = useCallback(() => {
    if (selectedIds.size === filtered.length) {
      setSelectedIds(new Set());
    } else {
      setSelectedIds(new Set(filtered.map((p) => p.id)));
    }
  }, [filtered, selectedIds.size]);

  const clearSelection = useCallback(() => {
    setSelectedIds(new Set());
  }, []);

  const downloadBatchQR = useCallback(async (format: QRFormat) => {
    if (selectedIds.size === 0) return;
    setDownloading(true);
    try {
      const res = await fetch("/api/products/qr-batch", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ids: Array.from(selectedIds), format }),
      });
      if (!res.ok) {
        const body = await res.json().catch(() => ({ error: "Download failed" }));
        throw new Error(body.error ?? "Download failed");
      }
      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `passportforge-qr-codes-${format}.zip`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    } catch (err) {
      console.error("Batch QR download failed:", err);
    } finally {
      setDownloading(false);
    }
  }, [selectedIds]);

  const downloadBatchPDF = useCallback(async () => {
    if (selectedIds.size === 0) return;
    setDownloading(true);
    try {
      const res = await fetch("/api/products/pdf-batch", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ids: Array.from(selectedIds) }),
      });
      if (!res.ok) {
        const body = await res.json().catch(() => ({ error: "Download failed" }));
        throw new Error(body.error ?? "Download failed");
      }
      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "passportforge-compliance-reports.zip";
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    } catch (err) {
      console.error("Batch PDF download failed:", err);
    } finally {
      setDownloading(false);
    }
  }, [selectedIds]);

  if (loading) {
    return (
      <div className="space-y-4">
        <Skeleton className="h-10 w-full max-w-md" />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <Skeleton key={i} className="h-40" />
          ))}
        </div>
      </div>
    );
  }

  const allFilteredSelected = filtered.length > 0 && selectedIds.size === filtered.length;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="font-serif text-2xl text-ink">Products</h1>
        <Link href="/products/new">
          <Button>
            <Plus className="h-4 w-4" />
            New Passport
          </Button>
        </Link>
      </div>

      <div className="flex flex-col gap-3">
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate" />
            <Input
              placeholder="Search products..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-10"
            />
          </div>
          <div className="relative">
            <ArrowUpDown className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate z-10" />
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as SortOption)}
              aria-label="Sort products"
              className="appearance-none rounded-button border border-cloud bg-white pl-9 pr-8 py-2.5 text-sm text-charcoal transition-colors hover:bg-mist focus:outline-none focus:ring-[3px] focus:border-forge-blue focus:ring-forge-teal/20 cursor-pointer"
            >
              {SORT_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>
        </div>
        <div className="flex gap-1.5 overflow-x-auto" role="group" aria-label="Filter products">
          {filters.map((f) => (
            <button
              key={f.value}
              onClick={() => setFilter(f.value)}
              aria-pressed={filter === f.value}
              className={`px-3 py-2 text-sm rounded-button whitespace-nowrap transition-colors ${
                filter === f.value
                  ? "bg-forge-blue text-white"
                  : "bg-white text-charcoal border border-cloud hover:bg-mist"
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      {filtered.length > 0 && (
        <div className="flex items-center gap-3">
          <button
            onClick={selectAll}
            className="flex items-center gap-2 text-sm text-charcoal hover:text-forge-blue transition-colors"
          >
            <span
              className={`inline-flex items-center justify-center h-[18px] w-[18px] rounded border transition-colors ${
                allFilteredSelected
                  ? "bg-forge-blue border-forge-blue"
                  : "border-cloud bg-white"
              }`}
              aria-hidden="true"
            >
              {allFilteredSelected && (
                <svg className="h-3 w-3 text-white" viewBox="0 0 12 12" fill="none">
                  <path d="M2.5 6L5 8.5L9.5 3.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              )}
            </span>
            {allFilteredSelected ? "Deselect all" : "Select all"}
          </button>
          {selectedIds.size > 0 && (
            <span className="text-sm text-slate">
              {selectedIds.size} selected
            </span>
          )}
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map((product) => {
          const isSelected = selectedIds.has(product.id);
          return (
            <div key={product.id} className="relative group">
              <button
                onClick={(e) => toggleSelect(product.id, e)}
                aria-label={isSelected ? `Deselect ${product.name}` : `Select ${product.name}`}
                className={`absolute top-3 left-3 z-10 flex items-center justify-center h-5 w-5 rounded border transition-all ${
                  isSelected
                    ? "bg-forge-blue border-forge-blue scale-100 opacity-100"
                    : "border-cloud bg-white/90 backdrop-blur-sm scale-90 opacity-0 group-hover:scale-100 group-hover:opacity-100"
                }`}
              >
                {isSelected && (
                  <svg className="h-3 w-3 text-white" viewBox="0 0 12 12" fill="none">
                    <path d="M2.5 6L5 8.5L9.5 3.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                )}
              </button>
              <Link href={`/products/${product.id}`}>
                <Card hover className={`h-full transition-all ${isSelected ? "ring-2 ring-forge-blue ring-offset-1" : ""}`}>
                  {product.photos[0] && (
                    <div className="relative h-32 -mx-5 -mt-5 mb-4 rounded-t-card overflow-hidden bg-mist">
                      <Image
                        src={product.photos[0]}
                        alt={product.name}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="object-cover"
                      />
                    </div>
                  )}
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="font-medium text-ink truncate">{product.name}</h3>
                    <ComplianceIcon status={product.compliance_status} />
                  </div>
                  <p className="text-xs text-slate capitalize mb-3">{product.category}</p>
                  <div className="flex items-center gap-2">
                    <Badge variant={product.status === "published" ? "compliant" : "draft"}>
                      {product.status}
                    </Badge>
                    {product.sku && (
                      <span className="text-xs text-slate font-mono">{product.sku}</span>
                    )}
                  </div>
                </Card>
              </Link>
            </div>
          );
        })}
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-12">
          <p className="text-sm text-slate">No products found.</p>
        </div>
      )}

      <AnimatePresence>
        {selectedIds.size > 0 && (
          <motion.div
            initial={{ y: 80, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 80, opacity: 0 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50"
          >
            <div className="flex items-center gap-3 bg-ink text-white px-5 py-3 rounded-xl shadow-lg border border-white/10">
              <span className="text-sm font-medium whitespace-nowrap">
                {selectedIds.size} product{selectedIds.size > 1 ? "s" : ""} selected
              </span>
              <div className="w-px h-5 bg-white/20" />
              <Button
                variant="ghost"
                size="sm"
                className="text-white hover:bg-white/10 hover:text-white"
                onClick={() => downloadBatchQR("png")}
                loading={downloading}
                disabled={downloading}
              >
                <QrCode className="h-4 w-4" />
                <Download className="h-3 w-3" />
                PNG
              </Button>
              <Button
                variant="ghost"
                size="sm"
                className="text-white hover:bg-white/10 hover:text-white"
                onClick={() => downloadBatchQR("svg")}
                loading={downloading}
                disabled={downloading}
              >
                <QrCode className="h-4 w-4" />
                <Download className="h-3 w-3" />
                SVG
              </Button>
              <div className="w-px h-5 bg-white/20" />
              <Button
                variant="ghost"
                size="sm"
                className="text-white hover:bg-white/10 hover:text-white"
                onClick={downloadBatchPDF}
                loading={downloading}
                disabled={downloading}
              >
                <FileDown className="h-4 w-4" />
                PDF
              </Button>
              <div className="w-px h-5 bg-white/20" />
              <button
                onClick={clearSelection}
                aria-label="Clear selection"
                className="p-1 rounded hover:bg-white/10 transition-colors"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function ComplianceIcon({ status }: { status: string }) {
  switch (status) {
    case "compliant":
      return <CheckCircle2 className="h-4 w-4 text-success shrink-0" />;
    case "partial":
      return <AlertTriangle className="h-4 w-4 text-warning shrink-0" />;
    case "non_compliant":
      return <XCircle className="h-4 w-4 text-error shrink-0" />;
    default:
      return null;
  }
}
