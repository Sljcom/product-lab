import { z } from "zod";

export const materialEntrySchema = z.object({
  name: z.string().min(1, "Material name is required"),
  percentage: z.number().min(0).max(100),
  origin_country: z.string().min(1, "Country is required"),
  supplier: z.string().optional(),
  certification: z.string().optional(),
});

export const careInstructionsSchema = z.object({
  preset: z.array(z.string()),
  custom: z.string(),
});

export const dimensionsSchema = z.object({
  length: z.number().positive().optional(),
  width: z.number().positive().optional(),
  height: z.number().positive().optional(),
  unit: z.enum(["cm", "in"]),
});

export const productCreateSchema = z.object({
  name: z.string().min(1, "Product name is required").max(200),
  description: z.string().max(2000).optional(),
  category: z.enum([
    "textile", "footwear", "leather", "ceramics", "jewelry", "accessories", "other",
  ]),
  sku: z.string().max(100).optional(),
  photos: z.array(z.string()).max(5),
  materials: z.array(materialEntrySchema).min(1, "At least one material is required"),
  manufacturing_country: z.string().min(1, "Manufacturing country is required"),
  manufacturing_city: z.string().max(100).optional(),
  origin_story: z.string().max(5000).optional(),
  care_instructions: careInstructionsSchema.optional(),
  repair_guidance: z.string().max(2000).optional(),
  end_of_life: z.string().max(2000).optional(),
  weight_grams: z.number().int().positive().optional(),
  dimensions: dimensionsSchema.optional(),
  certifications: z.array(z.string()),
});

export const productUpdateSchema = productCreateSchema.partial().extend({
  slug: z.string().optional(),
  status: z.enum(["draft", "published"]).optional(),
  compliance_status: z.enum(["draft", "non_compliant", "partial", "compliant"]).optional(),
  compliance_details: z.array(z.object({
    field: z.string(),
    status: z.enum(["compliant", "warning", "missing"]),
    message: z.string(),
  })).optional(),
  published_at: z.string().nullable().optional(),
});

export type ProductUpdateInput = z.infer<typeof productUpdateSchema>;

export const brandSetupSchema = z.object({
  brand_name: z.string().min(1, "Brand name is required").max(100),
  brand_description: z.string().max(500).optional(),
  brand_website: z
    .string()
    .url("Must be a valid URL")
    .refine((url) => url.startsWith("https://"), {
      message: "URL must use HTTPS (e.g. https://yourbrand.com)",
    })
    .optional()
    .or(z.literal("")),
  default_country: z.string().optional(),
});

export const signUpSchema = z.object({
  email: z.string().email("Invalid email address"),
  password: z.string().min(8, "Password must be at least 8 characters"),
  full_name: z.string().min(1, "Name is required").max(100),
});

export const signInSchema = z.object({
  email: z.string().email("Invalid email address"),
  password: z.string().min(1, "Password is required"),
});

export type ProductCreateInput = z.infer<typeof productCreateSchema>;
export type BrandSetupInput = z.infer<typeof brandSetupSchema>;
export type SignUpInput = z.infer<typeof signUpSchema>;
export type SignInInput = z.infer<typeof signInSchema>;
