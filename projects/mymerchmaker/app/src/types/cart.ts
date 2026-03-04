export interface CartItem {
  id: string;
  product_id: string;
  variant_id: number;
  design_id: string;
  product_title: string;
  variant_title: string;
  quantity: number;
  unit_price: number; // in cents
  mockup_url: string;
  design_url: string;
}

export interface Cart {
  items: CartItem[];
}
