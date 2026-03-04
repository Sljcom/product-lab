const PRINTIFY_BASE = "https://api.printify.com/v1";

async function printifyFetch(path: string, options?: RequestInit) {
  const res = await fetch(`${PRINTIFY_BASE}${path}`, {
    ...options,
    headers: {
      Authorization: `Bearer ${process.env.PRINTIFY_API_TOKEN}`,
      "Content-Type": "application/json",
      ...options?.headers,
    },
  });

  if (!res.ok) {
    const text = await res.text();
    throw new Error(`Printify API error ${res.status}: ${text}`);
  }

  return res.json();
}

export async function getProducts() {
  const shopId = process.env.PRINTIFY_SHOP_ID;
  return printifyFetch(`/shops/${shopId}/products.json`);
}

export async function getProduct(productId: string) {
  const shopId = process.env.PRINTIFY_SHOP_ID;
  return printifyFetch(`/shops/${shopId}/products/${productId}.json`);
}

export async function createOrder(orderData: Record<string, unknown>) {
  const shopId = process.env.PRINTIFY_SHOP_ID;
  return printifyFetch(`/shops/${shopId}/orders.json`, {
    method: "POST",
    body: JSON.stringify(orderData),
  });
}
