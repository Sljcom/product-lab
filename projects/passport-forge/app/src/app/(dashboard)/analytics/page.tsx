"use client";

import { useMemo } from "react";
import { useProfile } from "@/hooks/useProfile";
import { useProducts } from "@/hooks/useProducts";
import { useScans } from "@/hooks/useScans";
import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";
import Skeleton from "@/components/ui/Skeleton";
import {
  BarChart3,
  Eye,
  Globe,
  TrendingUp,
  Package,
  Lock,
} from "lucide-react";
import Link from "next/link";
import Button from "@/components/ui/Button";

interface DailyScan {
  date: string;
  count: number;
}

interface CountryBreakdown {
  country: string;
  count: number;
}

interface TopProduct {
  id: string;
  name: string;
  scans: number;
}

export default function AnalyticsPage() {
  const { data: profile, isLoading: profileLoading } = useProfile();
  const { data: products = [], isLoading: productsLoading } = useProducts();

  const productIds = useMemo(
    () => products.map((p) => p.id),
    [products],
  );
  const { data: scans = [], isLoading: scansLoading } = useScans(productIds);

  const loading = profileLoading || productsLoading || scansLoading;

  if (loading) {
    return (
      <div className="space-y-6">
        <Skeleton className="h-8 w-48" />
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {[1, 2, 3].map((i) => (
            <Skeleton key={i} className="h-24" />
          ))}
        </div>
        <Skeleton className="h-64" />
      </div>
    );
  }

  if (!profile) return null;

  // Gate: Pro+ only
  if (profile.plan === "free") {
    return (
      <div className="space-y-6">
        <h1 className="font-serif text-2xl text-ink">Analytics</h1>
        <Card className="text-center py-16">
          <div className="h-16 w-16 rounded-full bg-mist flex items-center justify-center mx-auto mb-4">
            <Lock className="h-8 w-8 text-slate" />
          </div>
          <h2 className="font-serif text-xl text-ink mb-2">
            Upgrade to Pro to view analytics
          </h2>
          <p className="text-sm text-slate mb-6 max-w-md mx-auto">
            See how often your product passports are scanned, where your
            customers are located, and which products get the most attention.
          </p>
          <Link href="/billing">
            <Button variant="accent">
              Upgrade to Pro
            </Button>
          </Link>
        </Card>
      </div>
    );
  }

  // Compute stats
  const totalScans = scans.length;
  const avgPerProduct =
    products.length > 0 ? Math.round(totalScans / products.length) : 0;

  // Daily breakdown (last 30 days)
  const dailyMap = new Map<string, number>();
  for (let i = 29; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    dailyMap.set(d.toLocaleDateString("en-CA"), 0);
  }
  for (const scan of scans) {
    const day = new Date(scan.scanned_at).toLocaleDateString("en-CA");
    dailyMap.set(day, (dailyMap.get(day) ?? 0) + 1);
  }
  const dailyScans: DailyScan[] = Array.from(dailyMap.entries()).map(
    ([date, count]) => ({ date, count }),
  );
  const maxDaily = Math.max(...dailyScans.map((d) => d.count), 1);

  // Country breakdown
  const countryMap = new Map<string, number>();
  for (const scan of scans) {
    const country = scan.country ?? "Unknown";
    countryMap.set(country, (countryMap.get(country) ?? 0) + 1);
  }
  const countries: CountryBreakdown[] = Array.from(countryMap.entries())
    .map(([country, count]) => ({ country, count }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 10);

  // Top products
  const productScanMap = new Map<string, number>();
  for (const scan of scans) {
    productScanMap.set(
      scan.product_id,
      (productScanMap.get(scan.product_id) ?? 0) + 1,
    );
  }
  const topProducts: TopProduct[] = products
    .map((p) => ({
      id: p.id,
      name: p.name,
      scans: productScanMap.get(p.id) ?? 0,
    }))
    .sort((a, b) => b.scans - a.scans)
    .slice(0, 10);

  // Unique countries
  const uniqueCountries = countryMap.size;

  return (
    <div className="space-y-6">
      <h1 className="font-serif text-2xl text-ink">Analytics</h1>
      <p className="text-sm text-slate">Last 30 days</p>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Card>
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-card bg-forge-teal-light flex items-center justify-center">
              <Eye className="h-5 w-5 text-forge-teal" />
            </div>
            <div>
              <p className="text-2xl font-semibold text-ink">{totalScans}</p>
              <p className="text-xs text-slate">Total Scans</p>
            </div>
          </div>
        </Card>
        <Card>
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-card bg-craft-gold-light flex items-center justify-center">
              <TrendingUp className="h-5 w-5 text-craft-gold" />
            </div>
            <div>
              <p className="text-2xl font-semibold text-ink">{avgPerProduct}</p>
              <p className="text-xs text-slate">Avg per Product</p>
            </div>
          </div>
        </Card>
        <Card>
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-card bg-info-light flex items-center justify-center">
              <Globe className="h-5 w-5 text-info" />
            </div>
            <div>
              <p className="text-2xl font-semibold text-ink">
                {uniqueCountries}
              </p>
              <p className="text-xs text-slate">Countries</p>
            </div>
          </div>
        </Card>
      </div>

      {totalScans === 0 ? (
        <Card className="text-center py-12">
          <div className="h-16 w-16 rounded-full bg-mist flex items-center justify-center mx-auto mb-4">
            <BarChart3 className="h-8 w-8 text-slate" />
          </div>
          <h2 className="font-medium text-ink mb-2">No scans yet</h2>
          <p className="text-sm text-slate max-w-sm mx-auto">
            Publish a product passport and share its QR code to start tracking
            scans.
          </p>
        </Card>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {/* Daily scan chart (simple bar chart) */}
          <Card>
            <h3 className="font-medium text-ink mb-4 flex items-center gap-2">
              <BarChart3 className="h-4 w-4 text-forge-teal" />
              Daily Scans
            </h3>
            <div className="flex items-end gap-px h-32">
              {dailyScans.map((day) => (
                <div
                  key={day.date}
                  className="flex-1 group relative"
                  title={`${day.date}: ${day.count} scans`}
                >
                  <div
                    className="w-full bg-forge-teal/20 hover:bg-forge-teal/40 transition-colors rounded-t-sm"
                    style={{
                      height: `${(day.count / maxDaily) * 100}%`,
                      minHeight: day.count > 0 ? "4px" : "1px",
                    }}
                  />
                </div>
              ))}
            </div>
            <div className="flex justify-between mt-2 text-xs text-slate">
              <span>{dailyScans[0]?.date ?? ""}</span>
              <span>{dailyScans[dailyScans.length - 1]?.date ?? ""}</span>
            </div>
          </Card>

          {/* Country breakdown */}
          <Card>
            <h3 className="font-medium text-ink mb-4 flex items-center gap-2">
              <Globe className="h-4 w-4 text-forge-teal" />
              Top Countries
            </h3>
            {countries.length === 0 ? (
              <p className="text-sm text-slate">No location data yet.</p>
            ) : (
              <div className="space-y-2">
                {countries.map((c) => (
                  <div key={c.country} className="flex items-center gap-3">
                    <span className="text-sm text-charcoal w-24 truncate">
                      {c.country}
                    </span>
                    <div className="flex-1 h-2 bg-mist rounded-pill overflow-hidden">
                      <div
                        className="h-full bg-forge-teal rounded-pill"
                        style={{
                          width: `${(c.count / totalScans) * 100}%`,
                        }}
                      />
                    </div>
                    <span className="text-xs text-slate w-8 text-right">
                      {c.count}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </Card>

          {/* Top products */}
          <Card className="lg:col-span-2">
            <h3 className="font-medium text-ink mb-4 flex items-center gap-2">
              <Package className="h-4 w-4 text-forge-teal" />
              Top Products by Scans
            </h3>
            <div className="divide-y divide-cloud">
              {topProducts.map((product, index) => (
                <Link
                  key={product.id}
                  href={`/products/${product.id}`}
                  className="flex items-center gap-3 py-3 hover:bg-mist -mx-2 px-2 rounded-button transition-colors"
                >
                  <span className="text-xs text-slate w-6 text-center font-medium">
                    {index + 1}
                  </span>
                  <span className="flex-1 text-sm text-ink truncate">
                    {product.name}
                  </span>
                  <Badge variant="info">{product.scans} scans</Badge>
                </Link>
              ))}
            </div>
          </Card>
        </div>
      )}
    </div>
  );
}
