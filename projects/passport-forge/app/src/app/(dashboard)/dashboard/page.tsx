"use client";

import Link from "next/link";
import { Plus, Package, CheckCircle2, AlertTriangle, XCircle } from "lucide-react";
import { useProducts } from "@/hooks/useProducts";
import { useProfile } from "@/hooks/useProfile";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import Badge from "@/components/ui/Badge";
import Skeleton from "@/components/ui/Skeleton";
import EmptyDashboard from "@/components/illustrations/EmptyDashboard";
import ComplianceProgress from "@/components/ComplianceProgress";

export default function DashboardPage() {
  const { data: products = [], isLoading: productsLoading } = useProducts();
  const { data: profile, isLoading: profileLoading } = useProfile();

  const loading = productsLoading || profileLoading;

  const compliantCount = products.filter((p) => p.compliance_status === "compliant").length;
  const draftCount = products.filter((p) => p.status === "draft").length;
  const publishedCount = products.filter((p) => p.status === "published").length;

  if (loading) {
    return (
      <div className="space-y-6">
        <Skeleton className="h-8 w-64" />
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {[1, 2, 3].map((i) => (
            <Skeleton key={i} className="h-24" />
          ))}
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <Skeleton key={i} className="h-48" />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="font-serif text-2xl text-ink">
          {profile?.brand_name ? `Welcome, ${profile.brand_name}` : "Dashboard"}
        </h1>
        <Link href="/products/new">
          <Button>
            <Plus className="h-4 w-4" />
            New Passport
          </Button>
        </Link>
      </div>

      {products.length === 0 ? (
        <Card className="text-center py-16">
          <EmptyDashboard className="w-64 h-auto mx-auto mb-6" />
          <h2 className="font-serif text-xl text-ink mb-2">
            Create your first product passport
          </h2>
          <p className="text-sm text-slate mb-6 max-w-md mx-auto">
            Get EU-compliant in minutes. Our guided wizard will walk you through
            adding your product details, materials, and origin story.
          </p>
          <Link href="/products/new">
            <Button size="lg">
              <Plus className="h-4 w-4" />
              Create Your First Passport
            </Button>
          </Link>
        </Card>
      ) : (
        <>
          {/* Stats cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <Card>
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-card bg-forge-teal-light flex items-center justify-center">
                  <Package className="h-5 w-5 text-forge-teal" />
                </div>
                <div>
                  <p className="text-2xl font-semibold text-ink">{products.length}</p>
                  <p className="text-xs text-slate">Total Products</p>
                </div>
              </div>
            </Card>
            <Card>
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-card bg-success-light flex items-center justify-center">
                  <CheckCircle2 className="h-5 w-5 text-success" />
                </div>
                <div>
                  <p className="text-2xl font-semibold text-ink">{compliantCount}</p>
                  <p className="text-xs text-slate">Compliant</p>
                </div>
              </div>
            </Card>
            <Card>
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-card bg-mist flex items-center justify-center">
                  <Package className="h-5 w-5 text-slate" />
                </div>
                <div>
                  <p className="text-2xl font-semibold text-ink">
                    {publishedCount} / {draftCount}
                  </p>
                  <p className="text-xs text-slate">Published / Drafts</p>
                </div>
              </div>
            </Card>
          </div>

          {/* Compliance progress */}
          <ComplianceProgress products={products} />

          {/* Product grid */}
          <div>
            <h2 className="text-sm font-semibold text-charcoal mb-3">Recent Products</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {products.slice(0, 6).map((product) => (
                <Link key={product.id} href={`/products/${product.id}`}>
                  <Card hover>
                    <div className="flex items-start justify-between mb-3">
                      <h3 className="font-medium text-ink truncate">{product.name}</h3>
                      <ComplianceBadge status={product.compliance_status} />
                    </div>
                    <p className="text-xs text-slate capitalize mb-2">{product.category}</p>
                    <div className="flex items-center gap-2">
                      <Badge variant={product.status === "published" ? "compliant" : "draft"}>
                        {product.status}
                      </Badge>
                    </div>
                  </Card>
                </Link>
              ))}
            </div>
          </div>

          {products.length > 6 && (
            <div className="text-center">
              <Link href="/products">
                <Button variant="ghost">View all products</Button>
              </Link>
            </div>
          )}
        </>
      )}
    </div>
  );
}

function ComplianceBadge({ status }: { status: string }) {
  switch (status) {
    case "compliant":
      return (
        <span className="flex items-center gap-1 text-xs text-success">
          <CheckCircle2 className="h-3.5 w-3.5" /> Compliant
        </span>
      );
    case "partial":
      return (
        <span className="flex items-center gap-1 text-xs text-warning">
          <AlertTriangle className="h-3.5 w-3.5" /> Partial
        </span>
      );
    case "non_compliant":
      return (
        <span className="flex items-center gap-1 text-xs text-error">
          <XCircle className="h-3.5 w-3.5" /> Non-compliant
        </span>
      );
    default:
      return <Badge variant="draft">Draft</Badge>;
  }
}
