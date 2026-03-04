"use client";

import { useMemo } from "react";
import { motion } from "framer-motion";
import { Package, Truck, PackageCheck, Clock } from "lucide-react";
import { useOrders } from "@/features/orders/useOrders";
import { OrderCard } from "@/features/orders/OrderCard";
import { Button } from "@/components/ui/Button";
import { EmptyOrdersIllustration } from "@/components/illustrations/EmptyOrdersIllustration";
import { OrderListSkeleton } from "@/components/skeletons/OrderListSkeleton";
import { formatPrice } from "@/lib/utils";
import Link from "next/link";
import { ROUTES } from "@/lib/constants";

const fadeUp = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0 },
};

const stagger = {
  visible: {
    transition: { staggerChildren: 0.06 },
  },
};

interface OrderStats {
  total: number;
  active: number;
  delivered: number;
  totalSpent: number;
}

export default function OrdersPage() {
  const { data: orders, isLoading, error } = useOrders();

  const stats: OrderStats = useMemo(() => {
    if (!orders) return { total: 0, active: 0, delivered: 0, totalSpent: 0 };
    return {
      total: orders.length,
      active: orders.filter(
        (o) => o.status !== "delivered" && o.status !== "pending"
      ).length,
      delivered: orders.filter((o) => o.status === "delivered").length,
      totalSpent: orders.reduce((sum, o) => sum + o.total, 0),
    };
  }, [orders]);

  if (isLoading) {
    return <OrderListSkeleton />;
  }

  if (error) {
    return (
      <motion.div
        className="mx-auto max-w-lg py-20 text-center"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        <EmptyOrdersIllustration className="mx-auto h-36 w-44" />
        <p className="mt-4 text-sm font-medium text-gray-700 dark:text-gray-300">Sign in to view your orders</p>
        <p className="mt-1 text-xs text-gray-400">
          Your order history and tracking information will appear here.
        </p>
        <Link href={ROUTES.auth}>
          <Button className="mt-6">Sign In</Button>
        </Link>
      </motion.div>
    );
  }

  if (!orders || orders.length === 0) {
    return (
      <motion.div
        className="mx-auto max-w-lg px-4 py-20 text-center sm:px-6"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        <EmptyOrdersIllustration className="mx-auto h-40 w-48" />
        <h1 className="mt-4 text-2xl font-bold text-gray-900 dark:text-gray-100">No orders yet</h1>
        <p className="mt-2 text-gray-500 dark:text-gray-400">
          Once you create and order a custom product, it will appear here.
        </p>
        <Link href={ROUTES.products}>
          <Button className="mt-6">Start Creating</Button>
        </Link>
      </motion.div>
    );
  }

  return (
    <motion.div
      className="mx-auto max-w-3xl px-4 py-8 sm:px-6 lg:px-8"
      initial="hidden"
      animate="visible"
      variants={stagger}
    >
      {/* Page header */}
      <motion.div variants={fadeUp} transition={{ duration: 0.4 }}>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">My Orders</h1>
        <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
          Track your orders and view purchase history
        </p>
      </motion.div>

      {/* Stats bar */}
      <motion.div
        variants={fadeUp}
        transition={{ duration: 0.4 }}
        className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4"
      >
        <div className="rounded-xl border border-gray-200 bg-gray-50/80 p-3 text-center dark:border-gray-700 dark:bg-gray-800/80">
          <Package className="mx-auto h-4.5 w-4.5 text-gray-400" />
          <p className="mt-1.5 text-lg font-bold text-gray-900 dark:text-gray-100">{stats.total}</p>
          <p className="text-[11px] text-gray-500 dark:text-gray-400">Total Orders</p>
        </div>
        <div className="rounded-xl border border-gray-200 bg-gray-50/80 p-3 text-center dark:border-gray-700 dark:bg-gray-800/80">
          <Clock className="mx-auto h-4.5 w-4.5 text-yellow-500" />
          <p className="mt-1.5 text-lg font-bold text-gray-900 dark:text-gray-100">{stats.active}</p>
          <p className="text-[11px] text-gray-500 dark:text-gray-400">In Progress</p>
        </div>
        <div className="rounded-xl border border-gray-200 bg-gray-50/80 p-3 text-center dark:border-gray-700 dark:bg-gray-800/80">
          <PackageCheck className="mx-auto h-4.5 w-4.5 text-green-500" />
          <p className="mt-1.5 text-lg font-bold text-gray-900 dark:text-gray-100">{stats.delivered}</p>
          <p className="text-[11px] text-gray-500 dark:text-gray-400">Delivered</p>
        </div>
        <div className="rounded-xl border border-gray-200 bg-gray-50/80 p-3 text-center dark:border-gray-700 dark:bg-gray-800/80">
          <Truck className="mx-auto h-4.5 w-4.5 text-brand-500" />
          <p className="mt-1.5 text-lg font-bold text-gray-900 dark:text-gray-100">{formatPrice(stats.totalSpent)}</p>
          <p className="text-[11px] text-gray-500 dark:text-gray-400">Total Spent</p>
        </div>
      </motion.div>

      {/* Order list */}
      <motion.div
        variants={fadeUp}
        transition={{ duration: 0.4 }}
        className="mt-6 flex flex-col gap-3"
      >
        {orders.map((order) => (
          <motion.div key={order.id} variants={fadeUp} transition={{ duration: 0.3 }}>
            <OrderCard order={order} />
          </motion.div>
        ))}
      </motion.div>
    </motion.div>
  );
}
