import type { Product, ProductCategory, ComplianceDetail, ComplianceStatus } from "@/types/database";

interface ValidationRule {
  field: string;
  label: string;
  required: ProductCategory[];
  recommended: ProductCategory[];
  check: (product: Partial<Product>) => boolean;
}

const RULES: ValidationRule[] = [
  {
    field: "name",
    label: "Product name",
    required: ["textile", "footwear", "leather", "ceramics", "jewelry", "accessories", "other"],
    recommended: [],
    check: (p) => Boolean(p.name && p.name.length > 0),
  },
  {
    field: "category",
    label: "Product category",
    required: ["textile", "footwear", "leather", "ceramics", "jewelry", "accessories", "other"],
    recommended: [],
    check: (p) => Boolean(p.category),
  },
  {
    field: "materials",
    label: "Material composition",
    required: ["textile", "footwear", "leather"],
    recommended: ["ceramics", "jewelry", "accessories", "other"],
    check: (p) => Boolean(p.materials && p.materials.length > 0),
  },
  {
    field: "manufacturing_country",
    label: "Country of manufacture",
    required: ["textile", "footwear", "leather", "ceramics", "jewelry", "accessories", "other"],
    recommended: [],
    check: (p) => Boolean(p.manufacturing_country),
  },
  {
    field: "care_instructions",
    label: "Care and maintenance instructions",
    required: ["textile", "footwear"],
    recommended: ["leather", "ceramics", "jewelry", "accessories"],
    check: (p) =>
      Boolean(
        p.care_instructions &&
          (p.care_instructions.preset.length > 0 || p.care_instructions.custom.length > 0),
      ),
  },
  {
    field: "end_of_life",
    label: "End-of-life / recyclability information",
    required: [],
    recommended: ["textile", "footwear", "leather", "ceramics", "jewelry", "accessories", "other"],
    check: (p) => Boolean(p.end_of_life && p.end_of_life.length > 0),
  },
  {
    field: "photos",
    label: "Product photos",
    required: [],
    recommended: ["textile", "footwear", "leather", "ceramics", "jewelry", "accessories", "other"],
    check: (p) => Boolean(p.photos && p.photos.length > 0),
  },
  {
    field: "repair_guidance",
    label: "Repair and maintenance guidance",
    required: [],
    recommended: ["textile", "footwear", "leather"],
    check: (p) => Boolean(p.repair_guidance && p.repair_guidance.length > 0),
  },
  {
    field: "weight_grams",
    label: "Product weight",
    required: [],
    recommended: ["textile", "footwear", "leather"],
    check: (p) => Boolean(p.weight_grams && p.weight_grams > 0),
  },
];

export function validateCompliance(product: Partial<Product>): {
  status: ComplianceStatus;
  details: ComplianceDetail[];
} {
  const category = product.category ?? "other";
  const details: ComplianceDetail[] = [];
  let hasMissing = false;
  let hasWarning = false;

  for (const rule of RULES) {
    const isRequired = rule.required.includes(category);
    const isRecommended = rule.recommended.includes(category);
    const passes = rule.check(product);

    if (isRequired && !passes) {
      hasMissing = true;
      details.push({
        field: rule.field,
        status: "missing",
        message: `${rule.label} is required for ${category} products`,
      });
    } else if (isRecommended && !passes) {
      hasWarning = true;
      details.push({
        field: rule.field,
        status: "warning",
        message: `${rule.label} is recommended for ${category} products`,
      });
    } else if (isRequired || isRecommended) {
      details.push({
        field: rule.field,
        status: "compliant",
        message: `${rule.label} provided`,
      });
    }
  }

  let status: ComplianceStatus;
  if (!product.name && !product.category) {
    status = "draft";
  } else if (hasMissing) {
    status = "non_compliant";
  } else if (hasWarning) {
    status = "partial";
  } else {
    status = "compliant";
  }

  return { status, details };
}
