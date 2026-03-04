import { Clock, CheckCircle } from "lucide-react";
import clsx from "clsx";
import { Button } from "@/components/ui/Button";
import { formatGold, formatDuration } from "@/lib/format";
import type { AdventurerOrder, ResourceInventory } from "@/engine/types";

interface OrderBoardProps {
  orders: AdventurerOrder[];
  inventory: ResourceInventory;
  onFulfill: (orderId: string) => void;
}

const PORTRAIT_COLORS: Record<string, string> = {
  warrior: "bg-forge-red/30 text-forge-red",
  mage: "bg-amethyst/30 text-amethyst",
  archer: "bg-copper-green/30 text-copper-green",
  knight: "bg-mithril/30 text-mithril",
  rogue: "bg-molten/30 text-molten",
};

export function OrderBoard({ orders, inventory, onFulfill }: OrderBoardProps) {
  return (
    <div className="pointer-events-auto flex w-56 flex-col gap-1 rounded-l-xl border-l border-ash/40 bg-shadow/85 p-2 backdrop-blur-md lg:w-60">
      <h3 className="px-2 font-heading text-xs font-semibold uppercase tracking-wider text-iron">
        Orders
      </h3>

      {orders.length === 0 ? (
        <div className="flex flex-col items-center gap-2 py-6 text-center">
          <EmptyOrdersIllustration />
          <p className="text-xs text-iron">Waiting for adventurers...</p>
        </div>
      ) : (
        <div className="flex flex-col gap-1.5">
          {orders.map((order) => (
            <OrderCard
              key={order.id}
              order={order}
              canFulfill={inventory.equipment[order.request.type] >= order.request.amount}
              onFulfill={() => onFulfill(order.id)}
            />
          ))}
        </div>
      )}
    </div>
  );
}

interface OrderCardProps {
  order: AdventurerOrder;
  canFulfill: boolean;
  onFulfill: () => void;
}

function OrderCard({ order, canFulfill, onFulfill }: OrderCardProps) {
  const now = Date.now();
  const remaining = Math.max(0, order.deadline - now);
  const totalDuration = order.deadline - order.createdAt;
  const timeRatio = remaining / totalDuration;
  const isUrgent = timeRatio < 0.25;

  return (
    <div className="rounded-lg border border-ash/30 bg-steel/50 p-2">
      {/* Adventurer header */}
      <div className="flex items-center gap-2">
        <div className={clsx(
          "flex size-7 items-center justify-center rounded-full text-[10px] font-bold",
          PORTRAIT_COLORS[order.adventurer.portrait] ?? "bg-ash text-smoke"
        )}>
          {order.adventurer.name[0]}
        </div>
        <div className="flex-1 min-w-0">
          <p className="truncate text-xs font-medium text-parchment">
            {order.adventurer.name}
          </p>
          <p className="text-[10px] text-iron">{order.adventurer.title}</p>
        </div>
      </div>

      {/* Request */}
      <div className="mt-1.5 flex items-center justify-between">
        <span className="text-xs text-smoke capitalize">
          {order.request.amount}x {order.request.type}
        </span>
        <span className="font-mono text-xs text-molten">
          {formatGold(order.reward)}g
        </span>
      </div>

      {/* Timer + Action */}
      <div className="mt-1.5 flex items-center justify-between gap-2">
        <span className={clsx(
          "flex items-center gap-1 text-[10px]",
          isUrgent ? "text-forge-red" : "text-iron"
        )}>
          <Clock className="size-3" />
          {formatDuration(remaining)}
        </span>

        {canFulfill ? (
          <Button size="sm" onClick={onFulfill} className="h-6 px-2 text-[10px]">
            <CheckCircle className="mr-1 size-3" />
            Deliver
          </Button>
        ) : (
          <span className="text-[10px] text-iron">Need items</span>
        )}
      </div>
    </div>
  );
}

function EmptyOrdersIllustration() {
  return (
    <svg viewBox="0 0 60 50" className="size-12 text-ash">
      {/* Board */}
      <rect x="10" y="5" width="40" height="40" rx="3" fill="currentColor" opacity="0.5" />
      <rect x="14" y="10" width="32" height="2" rx="1" fill="currentColor" opacity="0.3" />
      <rect x="14" y="16" width="28" height="2" rx="1" fill="currentColor" opacity="0.3" />
      <rect x="14" y="22" width="24" height="2" rx="1" fill="currentColor" opacity="0.3" />
      {/* Sleeping cat */}
      <ellipse cx="40" cy="42" rx="8" ry="4" fill="#3D3D56" />
      <circle cx="44" cy="40" r="3" fill="#3D3D56" />
      <path d="M42 38 L43 36 L44 38" fill="#3D3D56" />
      <path d="M44 38 L45 36 L46 38" fill="#3D3D56" />
    </svg>
  );
}
