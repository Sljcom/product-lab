import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { createRoomSchema, type CreateRoomInput } from "@/schemas/roomSchema";
import { SCORING_FORMAT_LABELS, POINT_INCREMENT_OPTIONS, PLAYER_COLORS } from "@/lib/constants";
import Input from "@/components/ui/Input";
import Select from "@/components/ui/Select";
import Button from "@/components/ui/Button";
import clsx from "clsx";

interface RoomSetupFormProps {
  onSubmit: (data: CreateRoomInput) => void;
  isLoading: boolean;
}

function RoomSetupForm({ onSubmit, isLoading }: RoomSetupFormProps) {
  const [categories, setCategories] = useState<string[]>([]);
  const [categoryInput, setCategoryInput] = useState("");
  const [selectedColor, setSelectedColor] = useState(PLAYER_COLORS[0]!);

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm<CreateRoomInput>({
    resolver: zodResolver(createRoomSchema),
    defaultValues: {
      scoring_format: "points_up",
      point_increment: 1,
      categories: [],
      host_color: PLAYER_COLORS[0],
    },
  });

  const scoringFormat = watch("scoring_format");

  function addCategory() {
    const trimmed = categoryInput.trim();
    if (trimmed && categories.length < 10 && !categories.includes(trimmed)) {
      const updated = [...categories, trimmed];
      setCategories(updated);
      setValue("categories", updated);
      setCategoryInput("");
    }
  }

  function removeCategory(index: number) {
    const updated = categories.filter((_, i) => i !== index);
    setCategories(updated);
    setValue("categories", updated);
  }

  function handleColorSelect(color: string) {
    setSelectedColor(color);
    setValue("host_color", color);
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6" noValidate>
      <Input
        label="Game Name"
        placeholder="e.g., Catan, Poker Night, Uno"
        error={errors.name?.message}
        {...register("name")}
      />

      <Input
        label="Your Name"
        placeholder="Your display name"
        error={errors.host_name?.message}
        {...register("host_name")}
      />

      <div className="flex flex-col gap-1.5">
        <label className="text-sm font-medium text-slate-700">Your Color</label>
        <div className="flex flex-wrap gap-2">
          {PLAYER_COLORS.map((color) => (
            <button
              key={color}
              type="button"
              onClick={() => handleColorSelect(color)}
              className={clsx(
                "h-8 w-8 rounded-full transition-all",
                selectedColor === color
                  ? "ring-2 ring-offset-2 ring-indigo-500 scale-110"
                  : "hover:scale-105"
              )}
              style={{ backgroundColor: color }}
              aria-label={`Select color ${color}`}
            />
          ))}
        </div>
        {errors.host_color?.message && (
          <p className="text-sm text-red-500">{errors.host_color.message}</p>
        )}
      </div>

      <Select
        label="Scoring Format"
        options={Object.entries(SCORING_FORMAT_LABELS).map(([value, label]) => ({
          value,
          label,
        }))}
        error={errors.scoring_format?.message}
        {...register("scoring_format")}
      />

      {scoringFormat !== "categories" && (
        <Select
          label="Point Increment"
          options={POINT_INCREMENT_OPTIONS.map((v) => ({
            value: v.toString(),
            label: `${v} point${v > 1 ? "s" : ""}`,
          }))}
          error={errors.point_increment?.message}
          {...register("point_increment", { valueAsNumber: true })}
        />
      )}

      {scoringFormat === "categories" && (
        <div className="space-y-3">
          <label className="text-sm font-medium text-slate-700">
            Score Categories
          </label>
          <div className="flex gap-2">
            <Input
              placeholder="e.g., Cities, Greenery"
              value={categoryInput}
              onChange={(e) => setCategoryInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  addCategory();
                }
              }}
            />
            <Button type="button" variant="secondary" onClick={addCategory}>
              Add
            </Button>
          </div>
          {categories.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {categories.map((cat, i) => (
                <span
                  key={cat}
                  className="inline-flex items-center gap-1 rounded-full bg-indigo-100 px-3 py-1 text-sm text-indigo-700"
                >
                  {cat}
                  <button
                    type="button"
                    onClick={() => removeCategory(i)}
                    className="ml-1 text-indigo-400 hover:text-indigo-600"
                    aria-label={`Remove ${cat}`}
                  >
                    &times;
                  </button>
                </span>
              ))}
            </div>
          )}
        </div>
      )}

      <input type="hidden" {...register("host_color")} value={selectedColor} />

      <Button type="submit" fullWidth size="lg" disabled={isLoading}>
        {isLoading ? "Creating Room..." : "Create Room"}
      </Button>
    </form>
  );
}

export default RoomSetupForm;
