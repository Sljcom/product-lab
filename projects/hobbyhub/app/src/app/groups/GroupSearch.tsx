"use client";

import { useCallback } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { Button } from "@/components/ui/Button";
import { GROUP_CATEGORIES } from "@/lib/constants";

const categoryOptions = [
  { value: "", label: "All Categories" },
  ...GROUP_CATEGORIES.map((cat) => ({ value: cat, label: cat })),
];

export function GroupSearch() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const currentQuery = searchParams.get("q") ?? "";
  const currentCategory = searchParams.get("category") ?? "";

  const updateParams = useCallback(
    (updates: Record<string, string>) => {
      const params = new URLSearchParams(searchParams.toString());

      for (const [key, value] of Object.entries(updates)) {
        if (value) {
          params.set(key, value);
        } else {
          params.delete(key);
        }
      }

      // Reset to page 1 when filters change
      params.delete("page");

      router.push(`/groups?${params.toString()}`);
    },
    [router, searchParams]
  );

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const q = formData.get("q") as string;
    updateParams({ q });
  }

  function handleCategoryChange(e: React.ChangeEvent<HTMLSelectElement>) {
    updateParams({ category: e.target.value });
  }

  function handleClear() {
    router.push("/groups");
  }

  const hasFilters = currentQuery || currentCategory;

  return (
    <div className="space-y-4">
      <form onSubmit={handleSubmit} className="flex gap-3">
        <div className="flex-1">
          <Input
            name="q"
            defaultValue={currentQuery}
            placeholder="Search groups by name or location..."
            aria-label="Search groups"
          />
        </div>
        <Button type="submit">Search</Button>
      </form>

      <div className="flex flex-wrap items-center gap-3">
        <div className="w-56">
          <Select
            options={categoryOptions}
            value={currentCategory}
            onChange={handleCategoryChange}
            aria-label="Filter by category"
          />
        </div>

        {hasFilters && (
          <Button variant="ghost" size="sm" onClick={handleClear}>
            Clear filters
          </Button>
        )}
      </div>
    </div>
  );
}
