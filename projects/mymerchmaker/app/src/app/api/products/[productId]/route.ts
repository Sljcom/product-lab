import { NextRequest, NextResponse } from "next/server";
import { getProduct } from "@/lib/printify";

interface RouteParams {
  params: Promise<{ productId: string }>;
}

export async function GET(_request: NextRequest, { params }: RouteParams) {
  try {
    const { productId } = await params;
    const product = await getProduct(productId);
    return NextResponse.json(product);
  } catch (error) {
    console.error("Product API error:", error);
    return NextResponse.json(
      { error: "Failed to fetch product" },
      { status: 500 }
    );
  }
}
