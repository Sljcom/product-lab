import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, Edit, Trash2, Save, X } from "lucide-react";
import type { LootItem, LootType } from "@/types/generation";
import { useLootTable, useDeleteLoot } from "@/hooks/use-loot";
import { useAppStore } from "@/stores/app-store";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Modal } from "@/components/ui/modal";
import { Spinner } from "@/components/ui/spinner";

function lootTypeBadgeVariant(lootType: LootType) {
  const map = {
    hoard: "warning",
    individual: "info",
    shop: "success",
  } as const;
  return map[lootType];
}

function lootTypeLabel(lootType: LootType): string {
  const map: Record<LootType, string> = {
    hoard: "Treasure Hoard",
    individual: "Individual Drop",
    shop: "Shop Inventory",
  };
  return map[lootType];
}

function rarityBadgeVariant(rarity: string) {
  const lower = rarity.toLowerCase();
  if (lower === "common") return "default" as const;
  if (lower === "uncommon") return "success" as const;
  if (lower === "rare") return "info" as const;
  if (lower === "very rare") return "purple" as const;
  if (lower === "legendary") return "warning" as const;
  return "default" as const;
}

function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}

interface EditableItem {
  name: string;
  description: string;
  value: string;
  rarity: string;
  mechanical_effect: string;
}

function LootDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const showToast = useAppStore((s) => s.showToast);
  const { data: lootTable, isLoading } = useLootTable(id ?? "");
  const deleteLoot = useDeleteLoot();

  const [isEditing, setIsEditing] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [editItems, setEditItems] = useState<EditableItem[]>([]);

  if (isLoading) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center">
        <Spinner size="lg" />
      </div>
    );
  }

  if (!lootTable) {
    return (
      <div className="flex min-h-[50vh] flex-col items-center justify-center gap-3">
        <p className="text-surface-500">Loot table not found.</p>
        <Button variant="ghost" onClick={() => navigate("/library")}>
          Back to Library
        </Button>
      </div>
    );
  }

  function handleStartEdit() {
    if (!lootTable) return;
    setEditItems(
      lootTable.items.map((item) => ({
        name: item.name,
        description: item.description,
        value: item.value,
        rarity: item.rarity,
        mechanical_effect: item.mechanical_effect,
      }))
    );
    setIsEditing(true);
  }

  function handleCancelEdit() {
    setIsEditing(false);
  }

  function handleSave() {
    setIsEditing(false);
    showToast("Loot table updated!", "success");
  }

  function handleDelete() {
    if (!lootTable) return;
    deleteLoot.mutate(
      { lootId: lootTable.id, campaignId: lootTable.campaign_id },
      {
        onSuccess: () => {
          showToast("Loot table deleted.", "info");
          navigate("/library");
        },
      }
    );
  }

  function updateItem(
    index: number,
    field: keyof EditableItem,
    value: string
  ) {
    setEditItems((prev) =>
      prev.map((item, i) =>
        i === index ? { ...item, [field]: value } : item
      )
    );
  }

  return (
    <div className="mx-auto max-w-3xl">
      <div className="mb-6 flex items-center justify-between">
        <button
          type="button"
          onClick={() => navigate("/library")}
          className="flex items-center gap-1.5 text-sm font-medium text-surface-500 transition-colors hover:text-surface-700"
        >
          <ArrowLeft className="size-4" />
          Back to Library
        </button>
        <div className="flex items-center gap-2">
          {isEditing ? (
            <>
              <Button variant="ghost" size="sm" onClick={handleCancelEdit}>
                <X className="size-4" />
                Cancel
              </Button>
              <Button size="sm" onClick={handleSave}>
                <Save className="size-4" />
                Save Changes
              </Button>
            </>
          ) : (
            <>
              <Button
                variant="secondary"
                size="sm"
                onClick={handleStartEdit}
              >
                <Edit className="size-4" />
                Edit
              </Button>
              <Button
                variant="danger"
                size="sm"
                onClick={() => setShowDeleteModal(true)}
              >
                <Trash2 className="size-4" />
                Delete
              </Button>
            </>
          )}
        </div>
      </div>

      <Card>
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-surface-900">
            {lootTypeLabel(lootTable.loot_type)}
          </h1>
          <div className="mt-2 flex flex-wrap items-center gap-2">
            <Badge
              variant={lootTypeBadgeVariant(lootTable.loot_type)}
              size="md"
            >
              {lootTable.loot_type}
            </Badge>
            {lootTable.party_level != null && (
              <span className="text-sm text-surface-500">
                Party Level {lootTable.party_level}
              </span>
            )}
            <span className="text-xs text-surface-400">
              · Created {formatDate(lootTable.created_at)}
            </span>
          </div>
        </div>

        <div className="mb-5 border-t border-surface-100 pt-5">
          <h2 className="mb-3 text-sm font-semibold uppercase tracking-wide text-surface-500">
            Items ({lootTable.items.length})
          </h2>

          {isEditing ? (
            <div className="flex flex-col gap-4">
              {editItems.map((item, idx) => (
                <div
                  key={idx}
                  className="rounded-lg border border-surface-200 bg-surface-50 p-3"
                >
                  <div className="grid gap-2 sm:grid-cols-2">
                    <Input
                      label="Name"
                      value={item.name}
                      onChange={(e) =>
                        updateItem(idx, "name", e.target.value)
                      }
                    />
                    <Input
                      label="Value"
                      value={item.value}
                      onChange={(e) =>
                        updateItem(idx, "value", e.target.value)
                      }
                    />
                    <Input
                      label="Rarity"
                      value={item.rarity}
                      onChange={(e) =>
                        updateItem(idx, "rarity", e.target.value)
                      }
                    />
                    <Input
                      label="Mechanical Effect"
                      value={item.mechanical_effect}
                      onChange={(e) =>
                        updateItem(idx, "mechanical_effect", e.target.value)
                      }
                    />
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-surface-200">
                    <th className="pb-2 pr-4 font-semibold text-surface-700">
                      Item
                    </th>
                    <th className="pb-2 pr-4 font-semibold text-surface-700">
                      Rarity
                    </th>
                    <th className="pb-2 pr-4 font-semibold text-surface-700">
                      Value
                    </th>
                    <th className="pb-2 font-semibold text-surface-700">
                      Effect
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-surface-100">
                  {lootTable.items.map((item, idx) => (
                    <LootItemRow key={idx} item={item} />
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {lootTable.total_value && (
          <div className="flex items-center justify-between rounded-lg border border-surface-200 bg-surface-50 px-4 py-3">
            <span className="text-sm font-semibold text-surface-700">
              Total Value
            </span>
            <span className="text-lg font-bold text-amber-700">
              {lootTable.total_value}
            </span>
          </div>
        )}
      </Card>

      <Modal
        isOpen={showDeleteModal}
        onClose={() => setShowDeleteModal(false)}
        title="Delete Loot Table"
        size="sm"
      >
        <p className="mb-4 text-sm text-surface-600">
          Are you sure you want to delete this loot table? This action cannot be
          undone.
        </p>
        <div className="flex justify-end gap-2">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setShowDeleteModal(false)}
          >
            Cancel
          </Button>
          <Button
            variant="danger"
            size="sm"
            onClick={handleDelete}
            disabled={deleteLoot.isPending}
          >
            <Trash2 className="size-4" />
            Delete
          </Button>
        </div>
      </Modal>
    </div>
  );
}

interface LootItemRowProps {
  item: LootItem;
}

function LootItemRow({ item }: LootItemRowProps) {
  return (
    <tr>
      <td className="py-2.5 pr-4">
        <div>
          <p className="font-medium text-surface-900">{item.name}</p>
          <p className="mt-0.5 text-xs text-surface-500">{item.description}</p>
        </div>
      </td>
      <td className="py-2.5 pr-4">
        <Badge variant={rarityBadgeVariant(item.rarity)}>{item.rarity}</Badge>
      </td>
      <td className="whitespace-nowrap py-2.5 pr-4 text-surface-700">
        {item.value}
      </td>
      <td className="py-2.5 text-surface-600">{item.mechanical_effect}</td>
    </tr>
  );
}

export default LootDetailPage;
