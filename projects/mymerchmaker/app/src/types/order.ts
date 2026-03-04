export type OrderStatus = "pending" | "paid" | "submitted" | "printing" | "shipped" | "delivered";

export interface Order {
  id: string;
  user_id: string | null;
  status: OrderStatus;
  shipping_name: string;
  shipping_address: ShippingAddress;
  is_gift: boolean;
  gift_message: string | null;
  subtotal: number;
  shipping_cost: number;
  total: number;
  created_at: string;
  updated_at: string;
  items: OrderItem[];
}

export interface OrderItem {
  id: string;
  product_title: string;
  variant_id: string;
  quantity: number;
  unit_price: number;
  mockup_url: string | null;
}

export interface ShippingAddress {
  line1: string;
  line2?: string;
  city: string;
  state: string;
  zip: string;
  country: string;
}

export const ORDER_STATUS_LABELS: Record<OrderStatus, string> = {
  pending: "Pending",
  paid: "Payment Received",
  submitted: "Sent to Printer",
  printing: "Being Printed",
  shipped: "Shipped",
  delivered: "Delivered",
};
