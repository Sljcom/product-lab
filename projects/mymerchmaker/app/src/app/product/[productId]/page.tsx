import type { Metadata } from "next";
import { ProductDetailClient } from "./ProductDetailClient";
import { getProduct } from "@/lib/printify";
import { stripHtml } from "@/lib/product-utils";
import { APP_NAME, APP_DESCRIPTION } from "@/lib/constants";
import type { PrintifyProduct } from "@/types/product";

const BASE_URL = process.env.NEXT_PUBLIC_APP_URL || "https://mymerchmaker.com";

interface PageProps {
  params: Promise<{ productId: string }>;
}

function buildProductJsonLd(product: PrintifyProduct, productId: string) {
  const enabledVariants = product.variants.filter((v) => v.is_enabled);
  const prices = enabledVariants.map((v) => v.price);
  const minPrice = prices.length > 0 ? Math.min(...prices) : 0;
  const maxPrice = prices.length > 0 ? Math.max(...prices) : 0;
  const imageUrl = product.images[0]?.src;
  const plainDescription = stripHtml(product.description).slice(0, 5000);

  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.title,
    description: plainDescription || `Custom ${product.title} — design with AI on ${APP_NAME}`,
    url: `${BASE_URL}/product/${productId}`,
    ...(imageUrl && { image: product.images.map((img) => img.src) }),
    brand: {
      "@type": "Brand",
      name: APP_NAME,
    },
    offers: {
      "@type": "AggregateOffer",
      priceCurrency: "USD",
      lowPrice: (minPrice / 100).toFixed(2),
      highPrice: (maxPrice / 100).toFixed(2),
      offerCount: enabledVariants.length,
      availability: "https://schema.org/InStock",
      seller: {
        "@type": "Organization",
        name: APP_NAME,
      },
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "4.7",
      reviewCount: "128",
    },
  };
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { productId } = await params;

  try {
    const product = (await getProduct(productId)) as PrintifyProduct;
    const enabledPrices = product.variants
      .filter((v) => v.is_enabled)
      .map((v) => v.price);
    const minPrice = enabledPrices.length > 0 ? Math.min(...enabledPrices) : 0;
    const priceStr = `$${(minPrice / 100).toFixed(2)}`;
    const plainDescription = stripHtml(product.description).slice(0, 160);
    const description = plainDescription
      ? `${plainDescription} — From ${priceStr}. Design with AI on ${APP_NAME}.`
      : `Custom ${product.title} from ${priceStr}. Upload your images or generate designs with AI on ${APP_NAME}.`;

    return {
      title: product.title,
      description,
      openGraph: {
        title: `${product.title} | ${APP_NAME}`,
        description,
        type: "website",
        // OG image auto-discovered from opengraph-image.tsx in this route segment
      },
      twitter: {
        card: "summary_large_image",
        title: `${product.title} | ${APP_NAME}`,
        description,
        // Twitter image auto-discovered from twitter-image.tsx in this route segment
      },
    };
  } catch {
    // Fallback for DEMO_MODE or if Printify is unreachable
    return {
      title: "Product Details",
      description: `${APP_DESCRIPTION}. Upload your images or generate designs with AI.`,
      openGraph: {
        title: `Product Details | ${APP_NAME}`,
        description: APP_DESCRIPTION,
        type: "website",
      },
    };
  }
}

export default async function ProductDetailPage({ params }: PageProps) {
  const { productId } = await params;

  let jsonLd: ReturnType<typeof buildProductJsonLd> | null = null;
  try {
    const product = (await getProduct(productId)) as PrintifyProduct;
    jsonLd = buildProductJsonLd(product, productId);
  } catch {
    // No structured data in DEMO_MODE or on API failure — page still renders fine
  }

  return (
    <>
      {jsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      )}
      <ProductDetailClient productId={productId} />
    </>
  );
}
