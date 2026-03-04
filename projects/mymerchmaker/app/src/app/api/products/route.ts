import { NextRequest, NextResponse } from "next/server";
import { getProducts } from "@/lib/printify";

export async function GET(request: NextRequest) {
  try {
    const category = request.nextUrl.searchParams.get("category");
    const products = await getProducts();

    // Printify returns all products — filter by tag/category if provided
    if (category) {
      const filtered = (products as { data: Array<{ tags?: string[]; title?: string }> }).data?.filter(
        (p: { tags?: string[]; title?: string }) =>
          p.tags?.some((t: string) => t.toLowerCase().includes(category.toLowerCase())) ||
          p.title?.toLowerCase().includes(category.toLowerCase())
      );
      return NextResponse.json(filtered ?? []);
    }

    return NextResponse.json((products as { data?: unknown[] }).data ?? products);
  } catch (error) {
    console.error("Products API error:", error);
    return NextResponse.json(
      { error: "Failed to fetch products" },
      { status: 500 }
    );
  }
}
