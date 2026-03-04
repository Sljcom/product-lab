"use client";

import { useState, useCallback } from "react";
import toast from "react-hot-toast";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { claimPotluckItem, unclaimPotluckItem } from "@/actions/potluck";
import { getGuestName } from "@/types/rsvps";
import { useRealtime } from "@/hooks/useRealtime";
import type { PotluckItem } from "@/types/database";

interface PotluckListProps {
  items: PotluckItem[];
  eventId: string;
}

export function PotluckList({ items: initialItems, eventId }: PotluckListProps) {
  const [items, setItems] = useState(initialItems);
  const [claimName, setClaimName] = useState(getGuestName(eventId) ?? "");

  const handleRealtimeChange = useCallback(() => {
    window.location.reload();
  }, []);

  useRealtime({
    table: "potluck_items",
    filter: `event_id=eq.${eventId}`,
    onUpdate: handleRealtimeChange,
  });

  async function handleClaim(itemId: string) {
    if (!claimName.trim()) {
      toast.error("Enter your name first");
      return;
    }

    const result = await claimPotluckItem({
      item_id: itemId,
      guest_name: claimName.trim(),
    });

    if (result.error) {
      toast.error("Failed to claim item");
      return;
    }

    setItems((prev) =>
      prev.map((item) =>
        item.id === itemId
          ? { ...item, claimed_by: claimName.trim(), claimed_at: new Date().toISOString() }
          : item
      )
    );
    toast.success("Item claimed!");
  }

  async function handleUnclaim(itemId: string) {
    const result = await unclaimPotluckItem({ item_id: itemId });

    if (result.error) {
      toast.error("Failed to unclaim item");
      return;
    }

    setItems((prev) =>
      prev.map((item) =>
        item.id === itemId
          ? { ...item, claimed_by: null, claimed_at: null }
          : item
      )
    );
    toast.success("Item unclaimed");
  }

  return (
    <Card className="mt-6">
      <h2 className="text-lg font-semibold text-gray-900">
        Who&apos;s Bringing What
      </h2>

      <div className="mt-2">
        <Input
          value={claimName}
          onChange={(e) => setClaimName(e.target.value)}
          placeholder="Your name (to claim items)"
          className="text-sm"
        />
      </div>

      <ul className="mt-4 divide-y divide-gray-100">
        {items.map((item) => (
          <li key={item.id} className="flex items-center justify-between py-3">
            <div>
              <p className="font-medium text-gray-900">{item.item_name}</p>
              {item.claimed_by && (
                <p className="text-sm text-green-600">
                  Claimed by {item.claimed_by}
                </p>
              )}
            </div>
            {item.claimed_by ? (
              item.claimed_by === claimName.trim() ? (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => handleUnclaim(item.id)}
                >
                  Unclaim
                </Button>
              ) : (
                <span className="text-xs text-gray-400">Taken</span>
              )
            ) : (
              <Button
                variant="secondary"
                size="sm"
                onClick={() => handleClaim(item.id)}
              >
                I&apos;ll Bring This
              </Button>
            )}
          </li>
        ))}
      </ul>
    </Card>
  );
}
