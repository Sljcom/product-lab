import { useState, useEffect, useRef, useCallback } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import {
  Plus,
  Trash2,
  ArrowUp,
  ArrowDown,
  ImagePlus,
  X,
  Save,
  Loader2,
} from 'lucide-react';
import { z } from 'zod';
import clsx from 'clsx';
import type { Recipe, RecipeTag, Ingredient, InstructionStep } from '@/types/recipe';
import { useRecipes } from '@/hooks/useRecipes';
import { getRecipe } from '@/lib/db';
import { generateId } from '@/lib/utils';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';

// ---------------------------------------------------------------------------
// Zod schema
// ---------------------------------------------------------------------------

const ingredientSchema = z.object({
  id: z.string(),
  name: z.string().min(1, 'Ingredient name is required'),
  quantity: z.number().min(0),
  unit: z.string(),
  scalable: z.boolean(),
});

const instructionSchema = z.object({
  id: z.string(),
  stepNumber: z.number().int().positive(),
  text: z.string().min(1, 'Step text is required'),
});

const recipeFormSchema = z.object({
  title: z.string().min(1, 'Title is required'),
  description: z.string().optional().default(''),
  servings: z.number().int().positive('Servings must be at least 1'),
  prepMinutes: z.number().int().min(0).optional().default(0),
  cookMinutes: z.number().int().min(0).optional().default(0),
  ingredients: z
    .array(ingredientSchema)
    .min(1, 'Add at least one ingredient'),
  instructions: z.array(instructionSchema),
  tags: z.array(z.string()),
  coverPhotoUrl: z.string().optional(),
});

type FormErrors = Partial<Record<string, string>>;

// ---------------------------------------------------------------------------
// Constants
// ---------------------------------------------------------------------------

const UNIT_OPTIONS = [
  'cups',
  'tbsp',
  'tsp',
  'oz',
  'lb',
  'g',
  'kg',
  'ml',
  'L',
  'piece',
  'whole',
  'pinch',
  'to taste',
] as const;

const ALL_TAGS: RecipeTag[] = [
  'vegan',
  'vegetarian',
  'gluten-free',
  'dairy-free',
  'quick',
  'kid-friendly',
];

const TAG_LABELS: Record<RecipeTag, string> = {
  vegan: 'Vegan',
  vegetarian: 'Vegetarian',
  'gluten-free': 'Gluten-Free',
  'dairy-free': 'Dairy-Free',
  quick: 'Quick',
  'kid-friendly': 'Kid-Friendly',
};

const DRAFT_KEY = 'recipe-vault-form-draft';

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

function createEmptyIngredient(): Ingredient {
  return { id: generateId(), name: '', quantity: 0, unit: 'cups', scalable: true };
}

function createEmptyStep(stepNumber: number): InstructionStep {
  return { id: generateId(), stepNumber, text: '' };
}

// ---------------------------------------------------------------------------
// Component
// ---------------------------------------------------------------------------

interface RecipeFormProps {
  mode: 'add' | 'edit';
  existingRecipe?: Recipe;
}

export function RecipeForm({ mode, existingRecipe }: RecipeFormProps) {
  const navigate = useNavigate();
  const { id: routeId } = useParams<{ id: string }>();
  const { addRecipe, updateRecipe } = useRecipes();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const autoSaveTimer = useRef<ReturnType<typeof setInterval> | null>(null);

  // ---- State ----
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [servings, setServings] = useState(4);
  const [prepMinutes, setPrepMinutes] = useState(0);
  const [cookMinutes, setCookMinutes] = useState(0);
  const [ingredients, setIngredients] = useState<Ingredient[]>([
    createEmptyIngredient(),
  ]);
  const [instructions, setInstructions] = useState<InstructionStep[]>([
    createEmptyStep(1),
  ]);
  const [tags, setTags] = useState<RecipeTag[]>([]);
  const [coverPhotoUrl, setCoverPhotoUrl] = useState<string | undefined>(
    undefined,
  );
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSaving, setIsSaving] = useState(false);
  const [editRecipe, setEditRecipe] = useState<Recipe | undefined>(existingRecipe);
  const [isLoadingRecipe, setIsLoadingRecipe] = useState(mode === 'edit' && !existingRecipe);

  // ---- Fetch recipe from IndexedDB when in edit mode without prop ----
  useEffect(() => {
    if (mode === 'edit' && !existingRecipe && routeId) {
      setIsLoadingRecipe(true);
      getRecipe(routeId).then((recipe) => {
        if (recipe) {
          setEditRecipe(recipe);
        } else {
          setErrors({ form: 'Recipe not found.' });
        }
        setIsLoadingRecipe(false);
      }).catch(() => {
        setErrors({ form: 'Failed to load recipe.' });
        setIsLoadingRecipe(false);
      });
    }
  }, [mode, existingRecipe, routeId]);

  // ---- Populate from existing recipe or restore draft ----
  useEffect(() => {
    if (mode === 'edit' && editRecipe) {
      populateFrom(editRecipe);
    } else if (mode === 'add') {
      // Try to restore draft
      try {
        const raw = localStorage.getItem(DRAFT_KEY);
        if (raw) {
          const draft = JSON.parse(raw) as Record<string, unknown>;
          if (typeof draft.title === 'string') setTitle(draft.title);
          if (typeof draft.description === 'string') setDescription(draft.description);
          if (typeof draft.servings === 'number') setServings(draft.servings);
          if (typeof draft.prepMinutes === 'number') setPrepMinutes(draft.prepMinutes);
          if (typeof draft.cookMinutes === 'number') setCookMinutes(draft.cookMinutes);
          if (Array.isArray(draft.ingredients) && draft.ingredients.length > 0)
            setIngredients(draft.ingredients as Ingredient[]);
          if (Array.isArray(draft.instructions) && draft.instructions.length > 0)
            setInstructions(draft.instructions as InstructionStep[]);
          if (Array.isArray(draft.tags)) setTags(draft.tags as RecipeTag[]);
          if (typeof draft.coverPhotoUrl === 'string')
            setCoverPhotoUrl(draft.coverPhotoUrl);
        }
      } catch {
        // Ignore corrupt draft
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mode, editRecipe?.id]);

  function populateFrom(r: Recipe) {
    setTitle(r.title);
    setDescription(r.description ?? '');
    setServings(r.servings);
    setPrepMinutes(r.prepMinutes ?? 0);
    setCookMinutes(r.cookMinutes ?? 0);
    setIngredients(
      r.ingredients.length > 0 ? r.ingredients : [createEmptyIngredient()],
    );
    setInstructions(
      r.instructions.length > 0 ? r.instructions : [createEmptyStep(1)],
    );
    setTags(r.tags);
    setCoverPhotoUrl(r.coverPhotoUrl ?? undefined);
  }

  // ---- Auto-save draft every 30s (add mode only) ----
  useEffect(() => {
    if (mode !== 'add') return;

    autoSaveTimer.current = setInterval(() => {
      const draft = {
        title,
        description,
        servings,
        prepMinutes,
        cookMinutes,
        ingredients,
        instructions,
        tags,
        coverPhotoUrl,
      };
      localStorage.setItem(DRAFT_KEY, JSON.stringify(draft));
    }, 30_000);

    return () => {
      if (autoSaveTimer.current) clearInterval(autoSaveTimer.current);
    };
  }, [
    mode,
    title,
    description,
    servings,
    prepMinutes,
    cookMinutes,
    ingredients,
    instructions,
    tags,
    coverPhotoUrl,
  ]);

  // ---- Ingredient handlers ----
  const addIngredient = useCallback(() => {
    setIngredients((prev) => [...prev, createEmptyIngredient()]);
  }, []);

  const removeIngredient = useCallback((id: string) => {
    setIngredients((prev) => {
      if (prev.length <= 1) return prev;
      return prev.filter((ing) => ing.id !== id);
    });
  }, []);

  const updateIngredient = useCallback(
    (id: string, field: keyof Ingredient, value: string | number | boolean) => {
      setIngredients((prev) =>
        prev.map((ing) => (ing.id === id ? { ...ing, [field]: value } : ing)),
      );
    },
    [],
  );

  // ---- Instruction handlers ----
  const addStep = useCallback(() => {
    setInstructions((prev) => [
      ...prev,
      createEmptyStep(prev.length + 1),
    ]);
  }, []);

  const removeStep = useCallback((id: string) => {
    setInstructions((prev) => {
      if (prev.length <= 1) return prev;
      return prev
        .filter((s) => s.id !== id)
        .map((s, i) => ({ ...s, stepNumber: i + 1 }));
    });
  }, []);

  const updateStepText = useCallback((id: string, text: string) => {
    setInstructions((prev) =>
      prev.map((s) => (s.id === id ? { ...s, text } : s)),
    );
  }, []);

  const moveStep = useCallback((id: string, direction: 'up' | 'down') => {
    setInstructions((prev) => {
      const idx = prev.findIndex((s) => s.id === id);
      if (idx < 0) return prev;
      const newIdx = direction === 'up' ? idx - 1 : idx + 1;
      if (newIdx < 0 || newIdx >= prev.length) return prev;
      const copy = [...prev];
      const a = copy[idx];
      const b = copy[newIdx];
      if (!a || !b) return prev;
      copy[idx] = b;
      copy[newIdx] = a;
      return copy.map((s, i) => ({ ...s, stepNumber: i + 1 }));
    });
  }, []);

  // ---- Tag toggle ----
  const toggleTag = useCallback((tag: RecipeTag) => {
    setTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag],
    );
  }, []);

  // ---- Cover photo ----
  const handleFileChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onloadend = () => {
        if (typeof reader.result === 'string') {
          setCoverPhotoUrl(reader.result);
        }
      };
      reader.readAsDataURL(file);
    },
    [],
  );

  const removeCoverPhoto = useCallback(() => {
    setCoverPhotoUrl(undefined);
    if (fileInputRef.current) fileInputRef.current.value = '';
  }, []);

  // ---- Validate + Submit ----
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrors({});

    // Strip empty ingredients/instructions
    const cleanIngredients = ingredients.filter((ing) => ing.name.trim() !== '');
    const cleanInstructions = instructions.filter((s) => s.text.trim() !== '');

    const data = {
      title: title.trim(),
      description: description.trim(),
      servings,
      prepMinutes,
      cookMinutes,
      ingredients: cleanIngredients,
      instructions: cleanInstructions.map((s, i) => ({
        ...s,
        stepNumber: i + 1,
      })),
      tags,
      coverPhotoUrl,
    };

    const result = recipeFormSchema.safeParse(data);
    if (!result.success) {
      const fieldErrors: FormErrors = {};
      for (const issue of result.error.issues) {
        const key = issue.path[0]?.toString() ?? 'form';
        if (!fieldErrors[key]) {
          fieldErrors[key] = issue.message;
        }
      }
      setErrors(fieldErrors);
      return;
    }

    setIsSaving(true);
    try {
      if (mode === 'add') {
        const created = await addRecipe({
          ...result.data,
          description: result.data.description ?? '',
          prepMinutes: result.data.prepMinutes ?? 0,
          cookMinutes: result.data.cookMinutes ?? 0,
          tags: result.data.tags as RecipeTag[],
          isPublic: false,
          coverPhotoUrl: result.data.coverPhotoUrl,
        });
        // Clear draft on successful save
        localStorage.removeItem(DRAFT_KEY);
        navigate(`/recipes/${created.id}`, { replace: true });
      } else if (editRecipe) {
        await updateRecipe(editRecipe.id, {
          ...result.data,
          description: result.data.description ?? '',
          prepMinutes: result.data.prepMinutes ?? 0,
          cookMinutes: result.data.cookMinutes ?? 0,
          tags: result.data.tags as RecipeTag[],
          coverPhotoUrl: result.data.coverPhotoUrl,
        });
        navigate(`/recipes/${editRecipe.id}`, { replace: true });
      }
    } catch {
      setErrors({ form: 'Failed to save recipe. Please try again.' });
    } finally {
      setIsSaving(false);
    }
  };

  if (isLoadingRecipe) {
    return (
      <div className="max-w-3xl mx-auto py-12 text-center">
        <Loader2 size={32} className="animate-spin text-brand-accent mx-auto mb-4" />
        <p className="text-brand-text-secondary font-sans">Loading recipe...</p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="max-w-3xl mx-auto space-y-8"
      noValidate
    >
      <h1 className="font-serif font-semibold text-3xl text-brand-text">
        {mode === 'add' ? 'New Recipe' : 'Edit Recipe'}
      </h1>

      {errors.form && (
        <p className="text-sm text-red-600 font-sans bg-red-50 border border-red-200 rounded-lg px-4 py-3">
          {errors.form}
        </p>
      )}

      {/* ---------------------------------------------------------------- */}
      {/* Section 1: Basic Info                                            */}
      {/* ---------------------------------------------------------------- */}
      <section className="space-y-4">
        <h2 className="font-serif font-semibold text-lg text-brand-text">
          Basic Info
        </h2>

        <Input
          label="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="e.g. Grandma's Chocolate Chip Cookies"
          error={errors.title}
          required
        />

        <div className="w-full">
          <label
            htmlFor="description"
            className="block text-sm font-medium font-sans text-brand-text mb-1.5"
          >
            Description
          </label>
          <textarea
            id="description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="A short description of this recipe..."
            rows={3}
            className={clsx(
              'w-full px-3 py-2 bg-brand-surface border border-brand-border rounded-lg',
              'font-sans text-sm text-brand-text placeholder:text-brand-text-muted',
              'focus:outline-none focus:ring-2 focus:ring-brand-accent focus:border-transparent',
              'transition-all duration-200 hover:border-brand-text-muted resize-none',
            )}
          />
        </div>

        <div className="grid grid-cols-3 gap-4">
          <Input
            label="Servings"
            type="number"
            min={1}
            max={100}
            value={servings}
            onChange={(e) => setServings(Math.max(1, parseInt(e.target.value) || 1))}
            error={errors.servings}
          />
          <Input
            label="Prep (min)"
            type="number"
            min={0}
            value={prepMinutes}
            onChange={(e) =>
              setPrepMinutes(Math.max(0, parseInt(e.target.value) || 0))
            }
          />
          <Input
            label="Cook (min)"
            type="number"
            min={0}
            value={cookMinutes}
            onChange={(e) =>
              setCookMinutes(Math.max(0, parseInt(e.target.value) || 0))
            }
          />
        </div>
      </section>

      {/* ---------------------------------------------------------------- */}
      {/* Section 2: Ingredients                                           */}
      {/* ---------------------------------------------------------------- */}
      <section className="space-y-4">
        <h2 className="font-serif font-semibold text-lg text-brand-text">
          Ingredients
        </h2>
        {errors.ingredients && (
          <p className="text-xs text-red-600 font-sans">{errors.ingredients}</p>
        )}

        <div className="space-y-2">
          {ingredients.map((ing) => (
            <div key={ing.id} className="flex items-start gap-2">
              {/* Quantity */}
              <input
                type="number"
                min={0}
                step="any"
                value={ing.quantity || ''}
                onChange={(e) =>
                  updateIngredient(
                    ing.id,
                    'quantity',
                    parseFloat(e.target.value) || 0,
                  )
                }
                placeholder="Qty"
                className={clsx(
                  'w-20 px-2 py-2 bg-brand-surface border border-brand-border rounded-lg',
                  'font-sans text-sm text-brand-text placeholder:text-brand-text-muted',
                  'focus:outline-none focus:ring-2 focus:ring-brand-accent focus:border-transparent',
                  'transition-all duration-200',
                )}
                aria-label={`Quantity for ingredient ${ing.name || 'unnamed'}`}
              />

              {/* Unit */}
              <select
                value={ing.unit}
                onChange={(e) => updateIngredient(ing.id, 'unit', e.target.value)}
                className={clsx(
                  'w-24 px-2 py-2 bg-brand-surface border border-brand-border rounded-lg',
                  'font-sans text-sm text-brand-text',
                  'focus:outline-none focus:ring-2 focus:ring-brand-accent focus:border-transparent',
                  'transition-all duration-200 cursor-pointer',
                )}
                aria-label={`Unit for ingredient ${ing.name || 'unnamed'}`}
              >
                {UNIT_OPTIONS.map((unit) => (
                  <option key={unit} value={unit}>
                    {unit}
                  </option>
                ))}
              </select>

              {/* Name */}
              <input
                type="text"
                value={ing.name}
                onChange={(e) =>
                  updateIngredient(ing.id, 'name', e.target.value)
                }
                placeholder="Ingredient name"
                className={clsx(
                  'flex-1 min-w-0 px-3 py-2 bg-brand-surface border border-brand-border rounded-lg',
                  'font-sans text-sm text-brand-text placeholder:text-brand-text-muted',
                  'focus:outline-none focus:ring-2 focus:ring-brand-accent focus:border-transparent',
                  'transition-all duration-200',
                )}
                aria-label="Ingredient name"
              />

              {/* Scalable toggle */}
              <label
                className="flex items-center gap-1.5 py-2 cursor-pointer select-none shrink-0"
                title="Scalable with servings"
              >
                <input
                  type="checkbox"
                  checked={ing.scalable}
                  onChange={(e) =>
                    updateIngredient(ing.id, 'scalable', e.target.checked)
                  }
                  className="w-4 h-4 rounded border-brand-border text-brand-accent focus:ring-brand-accent"
                />
                <span className="text-xs font-sans text-brand-text-secondary hidden sm:inline">
                  Scale
                </span>
              </label>

              {/* Remove */}
              <button
                type="button"
                onClick={() => removeIngredient(ing.id)}
                className={clsx(
                  'p-2 rounded-lg text-brand-text-muted hover:text-red-600 hover:bg-red-50',
                  'transition-colors duration-150',
                  ingredients.length <= 1 && 'opacity-30 pointer-events-none',
                )}
                aria-label="Remove ingredient"
              >
                <Trash2 size={16} />
              </button>
            </div>
          ))}
        </div>

        <Button type="button" variant="ghost" size="sm" onClick={addIngredient}>
          <Plus size={16} aria-hidden="true" />
          Add Ingredient
        </Button>
      </section>

      {/* ---------------------------------------------------------------- */}
      {/* Section 3: Instructions                                          */}
      {/* ---------------------------------------------------------------- */}
      <section className="space-y-4">
        <h2 className="font-serif font-semibold text-lg text-brand-text">
          Instructions
        </h2>

        <div className="space-y-3">
          {instructions.map((step, idx) => (
            <div key={step.id} className="flex items-start gap-3">
              {/* Step number badge */}
              <span
                className={clsx(
                  'flex-shrink-0 flex items-center justify-center',
                  'w-7 h-7 mt-2 rounded-full bg-brand-elevated',
                  'font-sans font-semibold text-sm text-brand-text-secondary',
                )}
              >
                {step.stepNumber}
              </span>

              {/* Text area */}
              <textarea
                value={step.text}
                onChange={(e) => updateStepText(step.id, e.target.value)}
                placeholder={`Step ${step.stepNumber}...`}
                rows={2}
                className={clsx(
                  'flex-1 min-w-0 px-3 py-2 bg-brand-surface border border-brand-border rounded-lg',
                  'font-sans text-sm text-brand-text placeholder:text-brand-text-muted',
                  'focus:outline-none focus:ring-2 focus:ring-brand-accent focus:border-transparent',
                  'transition-all duration-200 resize-none',
                )}
                aria-label={`Step ${step.stepNumber} instructions`}
              />

              {/* Reorder + remove */}
              <div className="flex flex-col gap-0.5 shrink-0">
                <button
                  type="button"
                  onClick={() => moveStep(step.id, 'up')}
                  disabled={idx === 0}
                  className={clsx(
                    'p-1 rounded text-brand-text-muted hover:text-brand-text hover:bg-brand-elevated transition-colors',
                    idx === 0 && 'opacity-30 pointer-events-none',
                  )}
                  aria-label={`Move step ${step.stepNumber} up`}
                >
                  <ArrowUp size={14} />
                </button>
                <button
                  type="button"
                  onClick={() => moveStep(step.id, 'down')}
                  disabled={idx === instructions.length - 1}
                  className={clsx(
                    'p-1 rounded text-brand-text-muted hover:text-brand-text hover:bg-brand-elevated transition-colors',
                    idx === instructions.length - 1 &&
                      'opacity-30 pointer-events-none',
                  )}
                  aria-label={`Move step ${step.stepNumber} down`}
                >
                  <ArrowDown size={14} />
                </button>
                <button
                  type="button"
                  onClick={() => removeStep(step.id)}
                  className={clsx(
                    'p-1 rounded text-brand-text-muted hover:text-red-600 hover:bg-red-50 transition-colors',
                    instructions.length <= 1 && 'opacity-30 pointer-events-none',
                  )}
                  aria-label="Remove step"
                >
                  <Trash2 size={14} />
                </button>
              </div>
            </div>
          ))}
        </div>

        <Button type="button" variant="ghost" size="sm" onClick={addStep}>
          <Plus size={16} aria-hidden="true" />
          Add Step
        </Button>
      </section>

      {/* ---------------------------------------------------------------- */}
      {/* Section 4: Tags                                                  */}
      {/* ---------------------------------------------------------------- */}
      <section className="space-y-3">
        <h2 className="font-serif font-semibold text-lg text-brand-text">
          Tags
        </h2>
        <div className="flex flex-wrap gap-2">
          {ALL_TAGS.map((tag) => {
            const isActive = tags.includes(tag);
            return (
              <button
                key={tag}
                type="button"
                onClick={() => toggleTag(tag)}
                className={clsx(
                  'px-3 py-1.5 rounded-full text-xs font-sans font-medium transition-all duration-200',
                  'focus:outline-none focus:ring-2 focus:ring-brand-accent focus:ring-offset-1',
                  isActive
                    ? 'bg-brand-accent text-white shadow-sm'
                    : 'bg-brand-surface text-brand-text-secondary border border-brand-border hover:border-brand-text-muted',
                )}
                aria-pressed={isActive}
              >
                {TAG_LABELS[tag]}
              </button>
            );
          })}
        </div>
      </section>

      {/* ---------------------------------------------------------------- */}
      {/* Section 5: Cover Photo                                           */}
      {/* ---------------------------------------------------------------- */}
      <section className="space-y-3">
        <h2 className="font-serif font-semibold text-lg text-brand-text">
          Cover Photo
        </h2>

        {coverPhotoUrl ? (
          <div className="relative w-full max-w-sm">
            <img
              src={coverPhotoUrl}
              alt="Cover preview"
              className="w-full aspect-video object-cover rounded-lg border border-brand-border"
            />
            <button
              type="button"
              onClick={removeCoverPhoto}
              className={clsx(
                'absolute top-2 right-2 p-1.5 rounded-full',
                'bg-black/50 text-white hover:bg-black/70 transition-colors',
              )}
              aria-label="Remove cover photo"
            >
              <X size={14} />
            </button>
          </div>
        ) : (
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className={clsx(
              'flex flex-col items-center justify-center gap-2',
              'w-full max-w-sm aspect-video rounded-lg border-2 border-dashed border-brand-border',
              'text-brand-text-muted hover:border-brand-accent hover:text-brand-accent',
              'transition-colors duration-200 cursor-pointer',
            )}
          >
            <ImagePlus size={24} aria-hidden="true" />
            <span className="text-sm font-sans">Upload a photo</span>
          </button>
        )}

        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          onChange={handleFileChange}
          className="sr-only"
          aria-label="Upload cover photo"
        />
      </section>

      {/* ---------------------------------------------------------------- */}
      {/* Submit                                                           */}
      {/* ---------------------------------------------------------------- */}
      <div className="flex items-center gap-3 pt-4 border-t border-brand-border">
        <Button type="submit" variant="primary" size="lg" disabled={isSaving}>
          {isSaving ? (
            <Loader2 size={18} className="animate-spin" aria-hidden="true" />
          ) : (
            <Save size={18} aria-hidden="true" />
          )}
          {isSaving
            ? 'Saving...'
            : mode === 'add'
              ? 'Save Recipe'
              : 'Update Recipe'}
        </Button>
        <Button
          type="button"
          variant="ghost"
          size="lg"
          onClick={() => navigate(-1)}
        >
          Cancel
        </Button>
      </div>
    </form>
  );
}
