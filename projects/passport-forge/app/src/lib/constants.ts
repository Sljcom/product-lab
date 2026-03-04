import type { ProductCategory } from "@/types/database";

export const PRODUCT_CATEGORIES: { value: ProductCategory; label: string; icon: string }[] = [
  { value: "textile", label: "Textiles & Clothing", icon: "Shirt" },
  { value: "footwear", label: "Footwear", icon: "Footprints" },
  { value: "leather", label: "Leather Goods", icon: "Briefcase" },
  { value: "ceramics", label: "Ceramics & Pottery", icon: "Coffee" },
  { value: "jewelry", label: "Jewelry", icon: "Gem" },
  { value: "accessories", label: "Accessories", icon: "Watch" },
  { value: "other", label: "Other", icon: "Package" },
];

export const COMMON_MATERIALS: Record<ProductCategory, string[]> = {
  textile: [
    "Cotton", "Organic Cotton", "Linen", "Silk", "Wool", "Merino Wool",
    "Cashmere", "Polyester", "Nylon", "Elastane", "Viscose", "Rayon",
    "Tencel", "Hemp", "Bamboo", "Recycled Polyester",
  ],
  footwear: [
    "Full Grain Leather", "Top Grain Leather", "Suede", "Nubuck",
    "Canvas", "Rubber", "EVA Foam", "Cork", "Recycled Rubber",
    "Synthetic Leather", "Cotton", "Wool",
  ],
  leather: [
    "Full Grain Leather", "Top Grain Leather", "Vegetable Tanned",
    "Chrome Tanned", "Suede", "Nubuck", "Patent Leather",
    "Bonded Leather", "Recycled Leather",
  ],
  ceramics: [
    "Stoneware Clay", "Earthenware Clay", "Porcelain", "Terracotta",
    "Bone China", "Kaolin", "Feldspar", "Quartz",
  ],
  jewelry: [
    "Sterling Silver", "Gold (14k)", "Gold (18k)", "Gold (24k)",
    "Rose Gold", "Platinum", "Brass", "Copper", "Stainless Steel",
    "Recycled Silver", "Recycled Gold", "Lab-Grown Diamond",
    "Natural Diamond", "Pearl", "Sapphire", "Ruby", "Emerald",
  ],
  accessories: [
    "Cotton", "Silk", "Wool", "Leather", "Polyester", "Nylon",
    "Metal", "Wood", "Bamboo", "Recycled Materials",
  ],
  other: [
    "Wood", "Metal", "Glass", "Plastic", "Recycled Materials",
    "Natural Fiber", "Synthetic Fiber",
  ],
};

export const CARE_PRESETS = [
  { id: "machine_wash_cold", label: "Machine wash cold" },
  { id: "machine_wash_warm", label: "Machine wash warm" },
  { id: "hand_wash", label: "Hand wash only" },
  { id: "dry_clean", label: "Dry clean only" },
  { id: "do_not_wash", label: "Do not wash" },
  { id: "tumble_dry_low", label: "Tumble dry low" },
  { id: "hang_dry", label: "Hang dry" },
  { id: "do_not_tumble_dry", label: "Do not tumble dry" },
  { id: "iron_low", label: "Iron low heat" },
  { id: "iron_medium", label: "Iron medium heat" },
  { id: "do_not_iron", label: "Do not iron" },
  { id: "do_not_bleach", label: "Do not bleach" },
];

export const CERTIFICATIONS = [
  "GOTS (Global Organic Textile Standard)",
  "OEKO-TEX Standard 100",
  "Fair Trade Certified",
  "B Corp Certified",
  "Cradle to Cradle",
  "EU Ecolabel",
  "Bluesign",
  "GRS (Global Recycled Standard)",
  "RWS (Responsible Wool Standard)",
  "FSC (Forest Stewardship Council)",
  "REACH Compliant",
  "ISO 14001",
];

export const PLAN_LIMITS: Record<string, { products: number; label: string }> = {
  free: { products: 10, label: "Free" },
  pro: { products: Infinity, label: "Pro" },
  studio: { products: Infinity, label: "Studio" },
};

export const COUNTRIES = [
  { code: "AT", name: "Austria" }, { code: "BE", name: "Belgium" },
  { code: "BG", name: "Bulgaria" }, { code: "CN", name: "China" },
  { code: "HR", name: "Croatia" }, { code: "CY", name: "Cyprus" },
  { code: "CZ", name: "Czech Republic" }, { code: "DK", name: "Denmark" },
  { code: "EE", name: "Estonia" }, { code: "FI", name: "Finland" },
  { code: "FR", name: "France" }, { code: "DE", name: "Germany" },
  { code: "GR", name: "Greece" }, { code: "HU", name: "Hungary" },
  { code: "IN", name: "India" }, { code: "ID", name: "Indonesia" },
  { code: "IE", name: "Ireland" }, { code: "IT", name: "Italy" },
  { code: "JP", name: "Japan" }, { code: "LV", name: "Latvia" },
  { code: "LT", name: "Lithuania" }, { code: "LU", name: "Luxembourg" },
  { code: "MT", name: "Malta" }, { code: "MX", name: "Mexico" },
  { code: "NL", name: "Netherlands" }, { code: "PL", name: "Poland" },
  { code: "PT", name: "Portugal" }, { code: "RO", name: "Romania" },
  { code: "SK", name: "Slovakia" }, { code: "SI", name: "Slovenia" },
  { code: "ES", name: "Spain" }, { code: "SE", name: "Sweden" },
  { code: "TR", name: "Turkey" }, { code: "GB", name: "United Kingdom" },
  { code: "US", name: "United States" }, { code: "VN", name: "Vietnam" },
  { code: "BD", name: "Bangladesh" }, { code: "PK", name: "Pakistan" },
  { code: "TH", name: "Thailand" }, { code: "KR", name: "South Korea" },
  { code: "TW", name: "Taiwan" }, { code: "BR", name: "Brazil" },
  { code: "ET", name: "Ethiopia" }, { code: "KE", name: "Kenya" },
  { code: "MA", name: "Morocco" }, { code: "TN", name: "Tunisia" },
  { code: "EG", name: "Egypt" }, { code: "PE", name: "Peru" },
  { code: "CO", name: "Colombia" }, { code: "AU", name: "Australia" },
  { code: "NZ", name: "New Zealand" }, { code: "ZA", name: "South Africa" },
].sort((a, b) => a.name.localeCompare(b.name));
