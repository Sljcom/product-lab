export interface Client {
  id: string;
  user_id: string;
  name: string;
  email: string;
  company: string | null;
  phone: string | null;
  notes: string | null;
  portal_token: string;
  archived: boolean;
  created_at: string;
  updated_at: string;
}

export interface ClientFormData {
  name: string;
  email: string;
  company?: string;
  phone?: string;
  notes?: string;
}
