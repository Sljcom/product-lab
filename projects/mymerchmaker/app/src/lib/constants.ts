export const APP_NAME = "MyMerchMaker";
export const APP_DESCRIPTION = "Turn your ideas into custom products with AI";

export const FREE_SHIPPING_THRESHOLD = 5000; // $50.00 in cents

export const AI_LIMITS = {
  freeGenerationsPerDay: 5,
  freeStyleTransfersPerDay: 3,
  premiumGenerationsPerDay: 100,
} as const;

export const ROUTES = {
  home: "/",
  products: "/products",
  category: (slug: string) => `/products/${slug}`,
  product: (productId: string) => `/product/${productId}`,
  create: (productId: string) => `/create/${productId}`,
  cart: "/cart",
  checkout: "/checkout",
  checkoutSuccess: "/checkout/success",
  orders: "/orders",
  order: (id: string) => `/orders/${id}`,
  wishlist: "/wishlist",
  myDesigns: "/my-designs",
  auth: "/auth",
  settings: "/settings",
} as const;
