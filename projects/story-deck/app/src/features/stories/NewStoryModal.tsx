import { useRef, useEffect } from "react";
import { X } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import Textarea from "@/components/ui/Textarea";

const newStorySchema = z.object({
  title: z
    .string()
    .min(2, "Title must be at least 2 characters")
    .max(80, "Title must be under 80 characters"),
  openingContent: z
    .string()
    .min(20, "Opening scene should be at least 20 characters")
    .max(600, "Opening scene must be under 600 characters"),
  choiceALabel: z
    .string()
    .min(3, "Choice label must be at least 3 characters")
    .max(80, "Choice label must be under 80 characters"),
  choiceBLabel: z
    .string()
    .min(3, "Choice label must be at least 3 characters")
    .max(80, "Choice label must be under 80 characters"),
});

type NewStoryForm = z.infer<typeof newStorySchema>;

interface NewStoryModalProps {
  onClose: () => void;
  onCreate: (data: NewStoryForm) => Promise<void>;
  isCreating: boolean;
}

function NewStoryModal({ onClose, onCreate, isCreating }: NewStoryModalProps) {
  const backdropRef = useRef<HTMLDivElement>(null);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<NewStoryForm>({
    resolver: zodResolver(newStorySchema),
    defaultValues: {
      title: "",
      openingContent: "",
      choiceALabel: "",
      choiceBLabel: "",
    },
  });

  const openingContent = watch("openingContent");

  // Close on backdrop click
  const handleBackdropClick = (e: React.MouseEvent) => {
    if (e.target === backdropRef.current) onClose();
  };

  // Close on Escape
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [onClose]);

  const onSubmit = async (data: NewStoryForm) => {
    await onCreate(data);
  };

  return (
    <div
      ref={backdropRef}
      onClick={handleBackdropClick}
      className="fixed inset-0 z-50 flex items-center justify-center bg-inkwell/40 backdrop-blur-sm p-4"
    >
      <div className="w-full max-w-lg rounded-2xl border border-aged bg-cream shadow-elevated overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between px-6 pt-6 pb-4 border-b border-aged">
          <h2
            className="text-xl font-bold text-inkwell"
            style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
          >
            Start a new story
          </h2>
          <button
            onClick={onClose}
            className="rounded-lg p-2 text-sepia hover:bg-aged hover:text-inkwell transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={(e) => void handleSubmit(onSubmit)(e)} className="p-6 flex flex-col gap-5">
          <Input
            label="Story title"
            placeholder="e.g. The Dragon in Dad's Garden"
            {...register("title")}
            error={errors.title?.message}
          />

          <Textarea
            label="Opening scene"
            placeholder="Set the scene — where are we? Who is here? What's happening? End with a moment of choice..."
            rows={5}
            showCount
            maxLength={600}
            value={openingContent}
            {...register("openingContent")}
            error={errors.openingContent?.message}
          />

          <div className="space-y-3">
            <p className="text-sm font-medium text-sepia font-sans">
              First choices (what happens next?)
            </p>
            <Input
              placeholder="Option A — e.g. Open the mysterious door"
              {...register("choiceALabel")}
              error={errors.choiceALabel?.message}
            />
            <Input
              placeholder="Option B — e.g. Run upstairs and tell Mom"
              {...register("choiceBLabel")}
              error={errors.choiceBLabel?.message}
            />
          </div>

          <div className="flex gap-3 pt-2">
            <Button
              type="button"
              variant="secondary"
              size="md"
              onClick={onClose}
              className="flex-1"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              variant="primary"
              size="md"
              isLoading={isCreating}
              className="flex-1"
            >
              Create story
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default NewStoryModal;
