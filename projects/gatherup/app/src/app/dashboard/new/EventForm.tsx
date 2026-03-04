"use client";

import { useState } from "react";
import toast from "react-hot-toast";
import { Card } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import { Textarea } from "@/components/ui/Textarea";
import { Button } from "@/components/ui/Button";
import { Checkbox } from "@/components/ui/Checkbox";
import { Select } from "@/components/ui/Select";
import { EVENT_THEMES, RECURRENCE_OPTIONS, type EventTheme } from "@/lib/constants";
import { createEvent } from "@/actions/events";
import clsx from "clsx";

export function EventForm() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [dateTime, setDateTime] = useState("");
  const [location, setLocation] = useState("");
  const [theme, setTheme] = useState<EventTheme>("casual");
  const [isRecurring, setIsRecurring] = useState(false);
  const [recurrenceRule, setRecurrenceRule] = useState<"weekly" | "biweekly" | "monthly" | "">("");
  const [dietaryEnabled, setDietaryEnabled] = useState(true);
  const [potluckItems, setPotluckItems] = useState<string[]>([]);
  const [newItem, setNewItem] = useState("");
  const [loading, setLoading] = useState(false);

  function addPotluckItem() {
    if (!newItem.trim()) return;
    setPotluckItems((prev) => [...prev, newItem.trim()]);
    setNewItem("");
  }

  function removePotluckItem(index: number) {
    setPotluckItems((prev) => prev.filter((_, i) => i !== index));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);

    try {
      await createEvent({
        title,
        description: description || undefined,
        date_time: new Date(dateTime).toISOString(),
        location: location || undefined,
        theme,
        is_recurring: isRecurring,
        recurrence_rule: isRecurring && recurrenceRule ? recurrenceRule : null,
        dietary_enabled: dietaryEnabled,
        potluck_items: potluckItems.length > 0 ? potluckItems : undefined,
      });
    } catch {
      toast.error("Failed to create event. Please try again.");
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      {/* Basics */}
      <Card>
        <h2 className="text-lg font-semibold text-gray-900">Event Details</h2>
        <div className="mt-4 space-y-4">
          <Input
            label="Event Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
            placeholder="e.g., Sarah's Birthday Dinner"
          />
          <Textarea
            label="Description (optional)"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="What's the plan? Any details guests should know?"
          />
          <Input
            label="Date & Time"
            type="datetime-local"
            value={dateTime}
            onChange={(e) => setDateTime(e.target.value)}
            required
          />
          <Input
            label="Location (optional)"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            placeholder="e.g., 123 Main St or Google Maps link"
          />
        </div>
      </Card>

      {/* Theme */}
      <Card>
        <h2 className="text-lg font-semibold text-gray-900">Theme</h2>
        <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {(Object.entries(EVENT_THEMES) as [EventTheme, (typeof EVENT_THEMES)[EventTheme]][]).map(
            ([key, value]) => (
              <button
                key={key}
                type="button"
                onClick={() => setTheme(key)}
                className={clsx(
                  "rounded-lg border-2 p-3 text-center transition-colors",
                  theme === key
                    ? "border-indigo-600 bg-indigo-50"
                    : "border-gray-200 hover:border-gray-300"
                )}
              >
                <span className="text-2xl">{value.emoji}</span>
                <p className="mt-1 text-xs font-medium text-gray-700">
                  {value.label}
                </p>
              </button>
            )
          )}
        </div>
      </Card>

      {/* Options */}
      <Card>
        <h2 className="text-lg font-semibold text-gray-900">Options</h2>
        <div className="mt-4 space-y-4">
          <Checkbox
            label="Ask guests about dietary preferences"
            checked={dietaryEnabled}
            onChange={(e) => setDietaryEnabled(e.target.checked)}
          />
          <div>
            <Checkbox
              label="Recurring event"
              checked={isRecurring}
              onChange={(e) => setIsRecurring(e.target.checked)}
            />
            {isRecurring && (
              <div className="mt-2 ml-6">
                <Select
                  options={RECURRENCE_OPTIONS.map((o) => ({
                    value: o.value,
                    label: o.label,
                  }))}
                  value={recurrenceRule}
                  onChange={(e) => setRecurrenceRule(e.target.value as "weekly" | "biweekly" | "monthly")}
                  placeholder="Select frequency"
                />
              </div>
            )}
          </div>
        </div>
      </Card>

      {/* Potluck Items */}
      <Card>
        <h2 className="text-lg font-semibold text-gray-900">
          Potluck / Supplies List (optional)
        </h2>
        <p className="mt-1 text-sm text-gray-500">
          Add items guests can claim to bring.
        </p>
        <div className="mt-4 space-y-3">
          <div className="flex gap-2">
            <Input
              value={newItem}
              onChange={(e) => setNewItem(e.target.value)}
              placeholder="e.g., Salad, Drinks, Dessert"
              className="flex-1"
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  addPotluckItem();
                }
              }}
            />
            <Button type="button" variant="secondary" onClick={addPotluckItem}>
              Add
            </Button>
          </div>
          {potluckItems.length > 0 && (
            <ul className="space-y-2">
              {potluckItems.map((item, idx) => (
                <li
                  key={idx}
                  className="flex items-center justify-between rounded-lg bg-gray-50 px-3 py-2 text-sm"
                >
                  <span>{item}</span>
                  <button
                    type="button"
                    onClick={() => removePotluckItem(idx)}
                    className="text-red-500 hover:text-red-700"
                  >
                    Remove
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </Card>

      <Button type="submit" size="lg" className="w-full" loading={loading}>
        Create Event
      </Button>
    </form>
  );
}
