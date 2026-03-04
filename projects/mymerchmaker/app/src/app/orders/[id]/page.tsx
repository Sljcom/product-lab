"use client";

import { useParams } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ChevronRight,
  Calendar,
  Package,
  MapPin,
  Gift,
  CreditCard,
} from "lucide-react";
import { useOrder } from "@/features/orders/useOrders";
import { OrderStatusTimeline } from "@/features/orders/OrderStatus";
import { OrderDetailSkeleton } from "@/components/skeletons/OrderDetailSkeleton";
import { Badge } from "@/components/ui/Badge";
import { formatPrice } from "@/lib/utils";
import { ROUTES } from "@/lib/constants";
import { ORDER_STATUS_LABELS } from "@/types/order";

const fadeUp = {
  hidden: { opacity: 0, y: 12 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.35, delay: i * 0.08, ease: "easeOut" as const },
  }),
};

export default function OrderDetailPage() {
  const params = useParams();
  const orderId = params.id as string;
  const { data: order, isLoading, error } = useOrder(orderId);

  if (isLoading) {
    return <OrderDetailSkeleton />;
  }

  if (error || !order) {
    return (
      <div className="mx-auto max-w-lg py-20 text-center">
        <p className="text-sm text-red-600">Order not found.</p>
      </div>
    );
  }

  return (
    <motion.div
      className="mx-auto max-w-3xl px-4 py-8 sm:px-6 lg:px-8"
      initial="hidden"
      animate="visible"
    >
      {/* Breadcrumb */}
      <motion.nav
        className="mb-6 flex items-center gap-1 text-sm text-gray-500 dark:text-gray-400"
        variants={fadeUp}
        custom={0}
      >
        <Link href={ROUTES.orders} className="transition-colors hover:text-brand-600">
          My Orders
        </Link>
        <ChevronRight className="h-3.5 w-3.5 text-gray-400" />
        <span className="font-medium text-gray-900 dark:text-gray-100">Order Details</span>
      </motion.nav>

      {/* Header */}
      <motion.div
        className="flex items-start justify-between"
        variants={fadeUp}
        custom={1}
      >
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">Order Details</h1>
          <div className="mt-1.5 flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
            <Calendar className="h-3.5 w-3.5" />
            <span>
              Placed on{" "}
              {new Date(order.created_at).toLocaleDateString("en-US", {
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            </span>
          </div>
        </div>
        <Badge variant={order.status === "delivered" ? "success" : "info"}>
          {ORDER_STATUS_LABELS[order.status]}
        </Badge>
      </motion.div>

      {/* Status Timeline */}
      {order.status !== "pending" && (
        <motion.div
          className="mt-8 rounded-xl border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-700 dark:bg-gray-800"
          variants={fadeUp}
          custom={2}
        >
          <OrderStatusTimeline status={order.status} />
        </motion.div>
      )}

      {/* Items */}
      <motion.div
        className="mt-6 rounded-xl border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-700 dark:bg-gray-800"
        variants={fadeUp}
        custom={3}
      >
        <div className="flex items-center gap-2">
          <Package className="h-4.5 w-4.5 text-brand-500" />
          <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100">Items</h2>
        </div>
        <div className="mt-4 divide-y divide-gray-100 dark:divide-gray-700">
          {order.items.map((item, i) => (
            <motion.div
              key={item.id}
              className="flex items-center gap-4 py-3"
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3, delay: 0.4 + i * 0.06 }}
            >
              <div className="flex-1">
                <p className="text-sm font-medium text-gray-900 dark:text-gray-100">
                  {item.product_title}
                </p>
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  Qty: {item.quantity}
                  {item.unit_price > 0 && (
                    <span className="ml-2 text-gray-400">
                      {formatPrice(item.unit_price)} each
                    </span>
                  )}
                </p>
              </div>
              <p className="text-sm font-semibold text-gray-900 dark:text-gray-100">
                {formatPrice(item.unit_price * item.quantity)}
              </p>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Summary */}
      <motion.div
        className="mt-4 rounded-xl border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-700 dark:bg-gray-800"
        variants={fadeUp}
        custom={4}
      >
        <div className="flex items-center gap-2 pb-3">
          <CreditCard className="h-4.5 w-4.5 text-brand-500" />
          <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
            Payment Summary
          </h2>
        </div>
        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span className="text-gray-500 dark:text-gray-400">Subtotal</span>
            <span className="text-gray-700 dark:text-gray-300">{formatPrice(order.subtotal)}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-gray-500 dark:text-gray-400">Shipping</span>
            <span className="text-gray-700 dark:text-gray-300">
              {order.shipping_cost === 0
                ? "Free"
                : formatPrice(order.shipping_cost)}
            </span>
          </div>
          <div className="flex justify-between border-t border-gray-200 pt-3 text-base font-bold dark:border-gray-700">
            <span className="text-gray-900 dark:text-gray-100">Total</span>
            <span className="text-brand-600">{formatPrice(order.total)}</span>
          </div>
        </div>
      </motion.div>

      {/* Shipping */}
      <motion.div
        className="mt-4 rounded-xl border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-700 dark:bg-gray-800"
        variants={fadeUp}
        custom={5}
      >
        <div className="flex items-center gap-2">
          <MapPin className="h-4.5 w-4.5 text-brand-500" />
          <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100">Shipping To</h2>
        </div>
        <div className="mt-3 text-sm text-gray-600 dark:text-gray-400">
          <p className="font-medium text-gray-900 dark:text-gray-100">{order.shipping_name}</p>
          <p className="mt-0.5">{order.shipping_address.line1}</p>
          {order.shipping_address.line2 && (
            <p>{order.shipping_address.line2}</p>
          )}
          <p>
            {order.shipping_address.city}, {order.shipping_address.state}{" "}
            {order.shipping_address.zip}
          </p>
          <p>{order.shipping_address.country}</p>
        </div>
        {order.is_gift && order.gift_message && (
          <div className="mt-4 flex items-start gap-2.5 rounded-lg bg-accent-50 p-3">
            <Gift className="mt-0.5 h-4 w-4 shrink-0 text-accent-600" />
            <div>
              <p className="text-xs font-semibold text-accent-700">
                Gift Message
              </p>
              <p className="mt-0.5 text-sm text-accent-900">
                {order.gift_message}
              </p>
            </div>
          </div>
        )}
      </motion.div>
    </motion.div>
  );
}
