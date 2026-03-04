"use client";

import { useState } from "react";
import toast from "react-hot-toast";
import { Card } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { addPotluckItem, deletePotluckItem } from "@/actions/potluck";
import type { PotluckItem } from "@/types/database";

interface PotluckManagerProps {
  items: PotluckItem[];
  eventId: string;
}

export function PotluckManager({ items: initialItems, eventId }: PotluckManagerProps) {
  const [items, setItems] = useState(initialItems);
  const [newItem, setNewItem] = useState("");

  async function handleAdd() {
    if (!newItem.trim()) return;

    const result = await addPotluckItem({
      event_id: eventId,
      item_name: newItem.trim(),
    });

    if (result.error) {
      toast.error("Failed to add item");
      return;
    }

    setItems((prev) => [
      ...prev,
      {
        id: crypto.randomUUID(),
        event_id: eventId,
        item_name: newItem.trim(),
        claimed_by: null,
        claimed_at: null,
        created_at: new Date().toISOString(),
      },
    ]);
    setNewItem("");
    toast.success("Item added");
  }

  async function handleDelete(itemId: string) {
    const result = await deletePotluckItem(itemId);
    if (result.error) {
      toast.error("Failed to delete item");
      return;
    }
    setItems((prev) => prev.filter((i) => i.id !== itemId));
    toast.success("Item removed");
  }

  return (
    <Card className="mt-6">
      <h2 className="text-lg font-semibold text-gray-900">Potluck / Supplies</h2>

      <div className="mt-3 flex gap-2">
        <Input
          value={newItem}
          onChange={(e) => setNewItem(e.target.value)}
          placeholder="Add an item..."
          className="flex-1"
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              e.preventDefault();
              handleAdd();
            }
          }}
        />
        <Button variant="secondary" onClick={handleAdd}>
          Add
        </Button>
      </div>

      {items.length > 0 ? (
        <ul className="mt-4 divide-y divide-gray-100">
          {items.map((item) => (
            <li key={item.id} className="flex items-center justify-between py-3">
              <div>
                <p className="text-sm font-medium text-gray-900">
                  {item.item_name}
                </p>
                {item.claimed_by ? (
                  <p className="text-xs text-green-600">
                    Claimed by {item.claimed_by}
                  </p>
                ) : (
                  <p className="text-xs text-gray-400">Unclaimed</p>
                )}
              </div>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => handleDelete(item.id)}
              >
                Remove
              </Button>
            </li>
          ))}
        </ul>
      ) : (
        <p className="mt-3 text-sm text-gray-500">
          No items yet. Add things guests can claim to bring.
        </p>
      )}
    </Card>
  );
}
