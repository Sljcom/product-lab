import { z } from "zod";

// Income source schema
export const incomeSourceSchema = z.object({
  name: z.string().min(1, "Source name is required").max(50, "Max 50 characters"),
  source_type: z.enum(["rideshare", "delivery", "freelance", "marketplace", "other"]),
});

// Income entry schema
export const incomeEntrySchema = z.object({
  source_id: z.string().uuid("Invalid source"),
  amount: z
    .number({ error: "Amount must be a number" })
    .positive("Amount must be greater than 0")
    .max(100000, "Amount seems too large — double check"),
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Invalid date format"),
  note: z.string().max(200, "Max 200 characters").optional(),
});

// Expense entry schema
export const expenseEntrySchema = z.object({
  category: z.enum(["vehicle", "phone", "supplies", "equipment", "platform_fee", "home_office", "other"]),
  amount: z
    .number({ error: "Amount must be a number" })
    .positive("Amount must be greater than 0")
    .max(50000, "Amount seems too large — double check"),
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Invalid date format"),
  note: z.string().max(200, "Max 200 characters").optional(),
});

// Mileage entry schema
export const mileageEntrySchema = z.object({
  miles: z
    .number({ error: "Miles must be a number" })
    .positive("Miles must be greater than 0")
    .max(2000, "Miles per trip seems very high — double check"),
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Invalid date format"),
  purpose: z.string().min(1, "Purpose is required").max(100, "Max 100 characters"),
});

// Tax profile schema
export const taxProfileSchema = z.object({
  filing_status: z.enum(["single", "mfj", "hoh"]),
  w2_income_estimate: z
    .number({ error: "Must be a number" })
    .min(0, "Must be 0 or more")
    .max(1000000, "Value seems too large"),
  state: z.string().length(2, "Use 2-letter state code (e.g., CA)").toUpperCase(),
});

// Auth schemas
export const loginSchema = z.object({
  email: z.string().email("Valid email required"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

export const signupSchema = z.object({
  email: z.string().email("Valid email required"),
  password: z
    .string()
    .min(8, "Password must be at least 8 characters")
    .regex(/[A-Z]/, "Include at least one uppercase letter")
    .regex(/[0-9]/, "Include at least one number"),
  confirmPassword: z.string(),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords don't match",
  path: ["confirmPassword"],
});

export const resetPasswordSchema = z.object({
  email: z.string().email("Valid email required"),
});

export const newPasswordSchema = z.object({
  password: z
    .string()
    .min(8, "Password must be at least 8 characters")
    .regex(/[A-Z]/, "Include at least one uppercase letter")
    .regex(/[0-9]/, "Include at least one number"),
  confirmPassword: z.string(),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords don't match",
  path: ["confirmPassword"],
});

// Account update schema
export const accountUpdateSchema = z.object({
  email: z.string().email("Valid email required").optional(),
  password: z.string().min(8, "Password must be at least 8 characters").optional(),
});
