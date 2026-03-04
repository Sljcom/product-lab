export const FREE_INVOICE_LIMIT = 5;

export const PLAN_FEATURES = {
  free: {
    name: "Free",
    price: 0,
    invoicesPerMonth: FREE_INVOICE_LIMIT,
    features: [
      "5 invoices per month",
      "Unlimited clients",
      "Professional PDF invoices",
      "Payment status tracking",
      "Revenue dashboard",
    ],
  },
  pro: {
    name: "Pro",
    monthlyPrice: 3.99,
    annualPrice: 39.99,
    lifetimePrice: 34.99,
    invoicesPerMonth: Infinity,
    features: [
      "Unlimited invoices",
      "Automated payment reminders",
      "Recurring invoices",
      "CSV & PDF bulk export",
      "Remove InvoiceZen badge",
      "Custom branding",
      "Priority support",
    ],
  },
} as const;

export const INVOICE_STATUSES = [
  { value: "draft", label: "Draft" },
  { value: "sent", label: "Sent" },
  { value: "paid", label: "Paid" },
  { value: "overdue", label: "Overdue" },
  { value: "void", label: "Void" },
] as const;

export const CURRENCIES = [
  { value: "USD", label: "USD ($)", symbol: "$" },
  { value: "EUR", label: "EUR (\u20AC)", symbol: "\u20AC" },
  { value: "GBP", label: "GBP (\u00A3)", symbol: "\u00A3" },
  { value: "CAD", label: "CAD ($)", symbol: "$" },
  { value: "AUD", label: "AUD ($)", symbol: "$" },
] as const;

export const PAYMENT_TERMS_OPTIONS = [
  { value: "Due on receipt", label: "Due on receipt" },
  { value: "Net 15", label: "Net 15" },
  { value: "Net 30", label: "Net 30" },
  { value: "Net 45", label: "Net 45" },
  { value: "Net 60", label: "Net 60" },
] as const;
