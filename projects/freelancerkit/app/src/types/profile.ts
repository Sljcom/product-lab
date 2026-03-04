export interface Profile {
  id: string;
  business_name: string | null;
  logo_url: string | null;
  default_currency: string;
  default_payment_terms: number;
  invoice_prefix: string;
  invoice_next_number: number;
  reminder_enabled: boolean;
  reminder_days: number[];
  created_at: string;
  updated_at: string;
}

export interface ProfileFormData {
  business_name?: string;
  logo_url?: string;
  default_currency: string;
  default_payment_terms: number;
  invoice_prefix: string;
  invoice_next_number: number;
  reminder_enabled: boolean;
  reminder_days: number[];
}

export interface Settings {
  profile: Profile;
}
