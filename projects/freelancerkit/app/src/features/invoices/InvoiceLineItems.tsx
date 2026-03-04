import { Plus, Trash2 } from "lucide-react";
import type { InvoiceItemFormData } from "@/types/invoice";
import Input from "@/components/ui/Input";
import Button from "@/components/ui/Button";
import { formatCurrency } from "@/lib/utils";

interface InvoiceLineItemsProps {
  items: InvoiceItemFormData[];
  onChange: (items: InvoiceItemFormData[]) => void;
}

function InvoiceLineItems({ items, onChange }: InvoiceLineItemsProps) {
  function addItem() {
    onChange([...items, { description: "", quantity: 1, rate: 0 }]);
  }

  function removeItem(index: number) {
    onChange(items.filter((_, i) => i !== index));
  }

  function updateItem(index: number, field: keyof InvoiceItemFormData, value: string | number) {
    const updated = items.map((item, i) =>
      i === index ? { ...item, [field]: value } : item,
    );
    onChange(updated);
  }

  return (
    <div className="space-y-3">
      <div className="grid grid-cols-12 gap-2 text-xs font-medium uppercase text-gray-500">
        <div className="col-span-5">Description</div>
        <div className="col-span-2">Qty</div>
        <div className="col-span-2">Rate</div>
        <div className="col-span-2 text-right">Amount</div>
        <div className="col-span-1" />
      </div>

      {items.map((item, index) => (
        <div key={index} className="grid grid-cols-12 items-start gap-2">
          <div className="col-span-5">
            <Input
              value={item.description}
              onChange={(e) => updateItem(index, "description", e.target.value)}
              placeholder="Item description"
            />
          </div>
          <div className="col-span-2">
            <Input
              type="number"
              min="0.01"
              step="0.01"
              value={item.quantity}
              onChange={(e) =>
                updateItem(index, "quantity", parseFloat(e.target.value) || 0)
              }
            />
          </div>
          <div className="col-span-2">
            <Input
              type="number"
              min="0"
              step="0.01"
              value={item.rate}
              onChange={(e) =>
                updateItem(index, "rate", parseFloat(e.target.value) || 0)
              }
            />
          </div>
          <div className="col-span-2 flex h-10 items-center justify-end text-sm font-medium text-gray-900">
            {formatCurrency(item.quantity * item.rate)}
          </div>
          <div className="col-span-1 flex h-10 items-center justify-center">
            {items.length > 1 && (
              <button
                type="button"
                onClick={() => removeItem(index)}
                className="text-gray-400 hover:text-red-500"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>
      ))}

      <Button type="button" variant="ghost" size="sm" onClick={addItem}>
        <Plus className="mr-1 h-4 w-4" />
        Add Line Item
      </Button>
    </div>
  );
}

export default InvoiceLineItems;
