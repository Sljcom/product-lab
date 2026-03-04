"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import clsx from "clsx";
import {
  CreditCard,
  Send,
  Printer,
  Truck,
  PackageCheck,
  ChevronRight,
  Gift,
  ImageIcon,
} from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { formatPrice } from "@/lib/utils";
import { ROUTES } from "@/lib/constants";
import { ORDER_STATUS_LABELS, type Order, type OrderStatus } from "@/types/order";

interface OrderCardProps {
  order: Order;
}

const STATUS_ICONS: Record<OrderStatus, React.ElementType> = {
  pending: CreditCard,
  paid: CreditCard,
  submitted: Send,
  printing: Printer,
  shipped: Truck,
  delivered: PackageCheck,
};

function statusVariant(status: string) {
  switch (status) {
    case "delivered":
      return "success" as const;
    case "shipped":
      return "info" as const;
    case "printing":
    case "submitted":
      return "warning" as const;
    case "paid":
      return "default" as const;
    default:
      return "default" as const;
  }
}

function statusBorderColor(status: OrderStatus): string {
  switch (status) {
    case "delivered":
      return "border-l-green-500";
    case "shipped":
      return "border-l-blue-500";
    case "printing":
    case "submitted":
      return "border-l-yellow-500";
    case "paid":
      return "border-l-brand-500";
    default:
      return "border-l-gray-300";
  }
}

function formatOrderDate(dateStr: string): string {
  const date = new Date(dateStr);
  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

function formatOrderId(id: string): string {
  return `#${id.slice(0, 8).toUpperCase()}`;
}

export function OrderCard({ order }: OrderCardProps) {
  const StatusIcon = STATUS_ICONS[order.status];
  const thumbnails = order.items
    .map((item) => item.mockup_url)
    .filter(Boolean)
    .slice(0, 3);
  const remainingItems = order.items.length - thumbnails.length;

  return (
    <Link href={ROUTES.order(order.id)}>
      <motion.div
        className={clsx(
          "group relative overflow-hidden rounded-xl border border-gray-200 border-l-4 bg-white transition-all hover:shadow-lg dark:border-gray-700 dark:bg-gray-800",
          statusBorderColor(order.status)
        )}
        whileHover={{ y: -2 }}
        transition={{ duration: 0.15 }}
      >
        <div className="flex gap-4 p-4 sm:p-5">
          {/* Product thumbnails — desktop */}
          <div className="hidden shrink-0 sm:flex">
            <div className="flex -space-x-3">
              {thumbnails.length > 0 ? (
                thumbnails.map((url, i) => (
                  <div
                    key={i}
                    className="relative h-14 w-14 overflow-hidden rounded-lg border-2 border-white bg-gray-100 shadow-sm dark:border-gray-700 dark:bg-gray-700"
                    style={{ zIndex: thumbnails.length - i }}
                  >
                    <Image
                      src={url as string}
                      alt={order.items[i]?.product_title ?? "Product"}
                      fill
                      className="object-cover"
                      sizes="56px"
                    />
                  </div>
                ))
              ) : (
                <div className="flex h-14 w-14 items-center justify-center rounded-lg border border-gray-200 bg-gray-50 text-gray-300 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-600">
                  <ImageIcon className="h-6 w-6" />
                </div>
              )}
              {remainingItems > 0 && (
                <div className="flex h-14 w-14 items-center justify-center rounded-lg border-2 border-white bg-gray-100 text-xs font-semibold text-gray-500 shadow-sm dark:border-gray-700 dark:bg-gray-700 dark:text-gray-400">
                  +{remainingItems}
                </div>
              )}
            </div>
          </div>

          {/* Order details */}
          <div className="min-w-0 flex-1">
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <p className="truncate text-sm font-semibold text-gray-900 dark:text-gray-100">
                    {order.items.map((item) => item.product_title).join(", ")}
                  </p>
                  {order.is_gift && (
                    <Gift className="h-3.5 w-3.5 shrink-0 text-accent-500" />
                  )}
                </div>
                <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-gray-500 dark:text-gray-400">
                  <span className="font-mono text-gray-400 dark:text-gray-500">{formatOrderId(order.id)}</span>
                  <span>{formatOrderDate(order.created_at)}</span>
                  <span>
                    {order.items.length} {order.items.length === 1 ? "item" : "items"}
                  </span>
                  <span>{order.shipping_name}</span>
                </div>
              </div>

              <div className="flex shrink-0 flex-col items-end gap-1.5">
                <Badge variant={statusVariant(order.status)}>
                  <StatusIcon className="mr-1 h-3 w-3" />
                  {ORDER_STATUS_LABELS[order.status]}
                </Badge>
                <p className="text-sm font-bold text-gray-900 dark:text-gray-100">{formatPrice(order.total)}</p>
              </div>
            </div>

            {/* Mobile thumbnails row */}
            <div className="mt-3 flex items-center sm:hidden">
              <div className="flex -space-x-2">
                {thumbnails.slice(0, 3).map((url, i) => (
                  <div
                    key={i}
                    className="relative h-10 w-10 overflow-hidden rounded-lg border-2 border-white bg-gray-100 shadow-sm dark:border-gray-700 dark:bg-gray-700"
                    style={{ zIndex: thumbnails.length - i }}
                  >
                    <Image
                      src={url as string}
                      alt={order.items[i]?.product_title ?? "Product"}
                      fill
                      className="object-cover"
                      sizes="40px"
                    />
                  </div>
                ))}
                {thumbnails.length === 0 && (
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-gray-200 bg-gray-50 text-gray-300 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-600">
                    <ImageIcon className="h-4 w-4" />
                  </div>
                )}
                {remainingItems > 0 && (
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg border-2 border-white bg-gray-100 text-[10px] font-semibold text-gray-500 shadow-sm dark:border-gray-700 dark:bg-gray-700 dark:text-gray-400">
                    +{remainingItems}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Arrow */}
          <div className="hidden items-center sm:flex">
            <ChevronRight className="h-5 w-5 text-gray-300 transition-all group-hover:translate-x-0.5 group-hover:text-gray-500 dark:text-gray-600 dark:group-hover:text-gray-400" />
          </div>
        </div>
      </motion.div>
    </Link>
  );
}
