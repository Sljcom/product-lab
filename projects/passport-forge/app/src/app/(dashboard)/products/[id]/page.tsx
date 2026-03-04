"use client";

import { useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import {
  ExternalLink, QrCode, Trash2, Pencil,
  CheckCircle2, AlertTriangle, XCircle, Copy, ArrowLeft,
  FileDown, CopyPlus,
} from "lucide-react";
import { COUNTRIES } from "@/lib/constants";
import { useProduct, useDeleteProduct, useDuplicateProduct } from "@/hooks/useProducts";
import { useProfile } from "@/hooks/useProfile";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import Badge from "@/components/ui/Badge";
import Skeleton from "@/components/ui/Skeleton";
import Modal from "@/components/ui/Modal";
import EmbedCodeGenerator from "@/components/EmbedCodeGenerator";

export default function ProductDetailPage() {
  const params = useParams();
  const router = useRouter();
  const productId = typeof params.id === "string" ? params.id : "";
  const { data: product, isLoading: productLoading } = useProduct(productId);
  const { data: profile, isLoading: profileLoading } = useProfile();
  const deleteProduct = useDeleteProduct();
  const duplicateProduct = useDuplicateProduct();
  const [deleteModal, setDeleteModal] = useState(false);
  const [copied, setCopied] = useState(false);
  const [downloadingPdf, setDownloadingPdf] = useState(false);

  const loading = productLoading || profileLoading;

  async function handleDelete() {
    if (!product) return;
    deleteProduct.mutate(product.id, {
      onSuccess: () => router.push("/products"),
    });
  }

  function handleDuplicate() {
    if (!product) return;
    duplicateProduct.mutate(product.id, {
      onSuccess: (newProduct) => router.push(`/products/${newProduct.id}`),
    });
  }

  async function downloadPdf() {
    if (!product) return;
    setDownloadingPdf(true);
    try {
      const res = await fetch(`/api/products/${product.id}/pdf`);
      if (!res.ok) {
        throw new Error("PDF download failed");
      }
      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `passport-${product.slug}.pdf`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    } catch (err) {
      console.error("PDF download failed:", err);
    } finally {
      setDownloadingPdf(false);
    }
  }

  function copyLink() {
    if (!product || !profile) return;
    const brandSlug = profile.brand_name.toLowerCase().replace(/\s+/g, "-");
    const url = `${window.location.origin}/p/${brandSlug}/${product.slug}`;
    navigator.clipboard.writeText(url);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  if (loading) {
    return (
      <div className="space-y-4">
        <Skeleton className="h-8 w-48" />
        <Skeleton className="h-64" />
      </div>
    );
  }

  if (!product) {
    return <p className="text-slate">Product not found.</p>;
  }

  const complianceDetails = product.compliance_details ?? [];
  const brandSlug = profile?.brand_name?.toLowerCase().replace(/\s+/g, "-") ?? "";
  const passportUrl = `/p/${brandSlug}/${product.slug}`;

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <Link href="/products" className="text-slate hover:text-ink transition-colors">
          <ArrowLeft className="h-5 w-5" />
        </Link>
        <h1 className="font-serif text-2xl text-ink flex-1">{product.name}</h1>
        <Badge
          variant={
            product.compliance_status === "compliant"
              ? "compliant"
              : product.compliance_status === "partial"
                ? "warning"
                : product.compliance_status === "non_compliant"
                  ? "non_compliant"
                  : "draft"
          }
        >
          {product.compliance_status.replace("_", " ")}
        </Badge>
      </div>

      {/* Action bar */}
      <div className="flex flex-wrap gap-2">
        <Link href={`/products/${product.id}/edit`}>
          <Button size="sm">
            <Pencil className="h-4 w-4" />
            Edit
          </Button>
        </Link>
        <Link href={passportUrl} target="_blank">
          <Button variant="secondary" size="sm">
            <ExternalLink className="h-4 w-4" />
            View Passport
          </Button>
        </Link>
        <Button variant="secondary" size="sm" onClick={copyLink}>
          <Copy className="h-4 w-4" />
          {copied ? "Copied!" : "Copy Link"}
        </Button>
        <Link href={`/api/products/${product.id}/qr?format=png`} target="_blank">
          <Button variant="secondary" size="sm">
            <QrCode className="h-4 w-4" />
            QR Code
          </Button>
        </Link>
        <Button
          variant="secondary"
          size="sm"
          onClick={downloadPdf}
          loading={downloadingPdf}
          disabled={downloadingPdf}
        >
          <FileDown className="h-4 w-4" />
          {downloadingPdf ? "Generating..." : "Export PDF"}
        </Button>
        <Button
          variant="secondary"
          size="sm"
          onClick={handleDuplicate}
          loading={duplicateProduct.isPending}
          disabled={duplicateProduct.isPending}
        >
          <CopyPlus className="h-4 w-4" />
          {duplicateProduct.isPending ? "Duplicating..." : "Duplicate"}
        </Button>
        <EmbedCodeGenerator productId={product.id} productName={product.name} />
        <div className="flex-1" />
        <Button variant="danger" size="sm" onClick={() => setDeleteModal(true)}>
          <Trash2 className="h-4 w-4" />
          Delete
        </Button>
      </div>

      {/* Product details */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-4">
          <Card>
            <h3 className="font-medium text-ink mb-3">Product Details</h3>
            <dl className="space-y-3">
              <DetailRow label="Category" value={product.category} />
              <DetailRow label="SKU" value={product.sku} />
              <DetailRow
                label="Manufacturing"
                value={
                  [
                    COUNTRIES.find((c) => c.code === product.manufacturing_country)?.name,
                    product.manufacturing_city,
                  ]
                    .filter(Boolean)
                    .join(", ") || null
                }
              />
              <DetailRow
                label="Weight"
                value={product.weight_grams ? `${product.weight_grams}g` : null}
              />
              <DetailRow
                label="Certifications"
                value={product.certifications.length ? product.certifications.join(", ") : null}
              />
            </dl>
          </Card>

          <Card>
            <h3 className="font-medium text-ink mb-3">Materials</h3>
            {product.materials.length > 0 ? (
              <div className="space-y-2">
                {product.materials.map((m, i) => (
                  <div key={i} className="flex items-center justify-between py-2 border-b border-cloud last:border-0">
                    <span className="text-sm text-charcoal">{m.name}</span>
                    <div className="flex items-center gap-3">
                      <span className="text-xs text-slate">
                        {COUNTRIES.find((c) => c.code === m.origin_country)?.name}
                      </span>
                      <span className="font-mono text-sm text-ink">{m.percentage}%</span>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-sm text-slate">No materials listed.</p>
            )}
          </Card>

          {product.origin_story && (
            <Card>
              <h3 className="font-medium text-ink mb-3">Origin Story</h3>
              <p className="text-sm text-charcoal whitespace-pre-line">{product.origin_story}</p>
            </Card>
          )}
        </div>

        {/* Compliance sidebar */}
        <div className="space-y-4">
          <Card>
            <h3 className="font-medium text-ink mb-3">Compliance Check</h3>
            <div className="space-y-2">
              {complianceDetails.map((d, i) => (
                <div key={i} className="flex items-center gap-2 text-sm">
                  {d.status === "compliant" ? (
                    <CheckCircle2 className="h-4 w-4 text-success shrink-0" />
                  ) : d.status === "warning" ? (
                    <AlertTriangle className="h-4 w-4 text-warning shrink-0" />
                  ) : (
                    <XCircle className="h-4 w-4 text-error shrink-0" />
                  )}
                  <span className="text-charcoal">{d.message}</span>
                </div>
              ))}
            </div>
          </Card>

          <Card>
            <h3 className="font-medium text-ink mb-2">Status</h3>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-slate">Publication</span>
                <Badge variant={product.status === "published" ? "compliant" : "draft"}>
                  {product.status}
                </Badge>
              </div>
              <div className="flex justify-between">
                <span className="text-slate">Created</span>
                <span className="text-charcoal">
                  {new Date(product.created_at).toLocaleDateString()}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate">Updated</span>
                <span className="text-charcoal">
                  {new Date(product.updated_at).toLocaleDateString()}
                </span>
              </div>
            </div>
          </Card>
        </div>
      </div>

      {/* Delete modal */}
      <Modal open={deleteModal} onClose={() => setDeleteModal(false)} title="Delete Product" size="sm">
        <p className="text-sm text-charcoal mb-6">
          Are you sure you want to delete &ldquo;{product.name}&rdquo;? This will permanently remove the
          passport page and QR code. This cannot be undone.
        </p>
        <div className="flex justify-end gap-2">
          <Button variant="ghost" onClick={() => setDeleteModal(false)}>
            Cancel
          </Button>
          <Button variant="danger" onClick={handleDelete}>
            Delete Product
          </Button>
        </div>
      </Modal>
    </div>
  );
}

function DetailRow({ label, value }: { label: string; value?: string | null }) {
  return (
    <div className="flex justify-between">
      <dt className="text-sm text-slate">{label}</dt>
      <dd className="text-sm text-ink font-medium text-right capitalize">
        {value || "—"}
      </dd>
    </div>
  );
}
