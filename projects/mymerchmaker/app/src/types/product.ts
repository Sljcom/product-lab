export interface PrintifyProduct {
  id: string;
  title: string;
  description: string;
  images: Array<{ src: string; position: string }>;
  variants: PrintifyVariant[];
  print_areas: PrintArea[];
}

export interface PrintifyVariant {
  id: number;
  title: string;
  price: number; // in cents
  is_enabled: boolean;
  options: Record<string, string>; // e.g. { size: "M", color: "Black" }
}

export interface PrintArea {
  variant_ids: number[];
  placeholders: Array<{
    position: string;
    width: number;
    height: number;
  }>;
}

export interface ProductCategory {
  id: string;
  name: string;
  icon: string;
  description: string;
  slug: string;
}

export const PRODUCT_CATEGORIES: ProductCategory[] = [
  { id: "mugs", name: "Mugs", icon: "coffee", description: "Custom coffee mugs & drinkware", slug: "mugs" },
  { id: "tshirts", name: "T-Shirts", icon: "shirt", description: "Custom printed t-shirts", slug: "t-shirts" },
  { id: "hoodies", name: "Hoodies", icon: "hoodie", description: "Custom printed hoodies", slug: "hoodies" },
  { id: "phone-cases", name: "Phone Cases", icon: "smartphone", description: "Custom phone cases", slug: "phone-cases" },
  { id: "tote-bags", name: "Tote Bags", icon: "shopping-bag", description: "Custom tote bags", slug: "tote-bags" },
  { id: "stickers", name: "Stickers", icon: "sticker", description: "Custom sticker sheets", slug: "stickers" },
];
