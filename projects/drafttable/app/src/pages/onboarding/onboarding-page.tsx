import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import clsx from "clsx";
import type { CampaignTone, GameSystem } from "@/types/campaign";
import {
  GAME_SYSTEMS,
  CAMPAIGN_TONES,
  ROUTES,
} from "@/lib/constants";
import { useCreateCampaign } from "@/hooks/use-campaigns";
import { useAppStore } from "@/stores/app-store";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Card } from "@/components/ui/card";

// --- Types ---

interface OnboardingFormData {
  name: string;
  gameSystem: GameSystem;
  partySize: number;
  partyLevel: number;
  classComposition: string;
  worldDescription: string;
  tone: CampaignTone;
  customTone: string;
}

// --- Step Indicator ---

const STEP_LABELS = [
  "Name",
  "System",
  "Party",
  "World",
  "Tone",
] as const;

interface StepIndicatorProps {
  currentStep: number;
  totalSteps: number;
}

function StepIndicator({ currentStep, totalSteps }: StepIndicatorProps) {
  return (
    <div className="flex items-center justify-center gap-0">
      {Array.from({ length: totalSteps }, (_, i) => {
        const stepNumber = i + 1;
        const isCompleted = stepNumber < currentStep;
        const isCurrent = stepNumber === currentStep;

        return (
          <div key={stepNumber} className="flex items-center">
            {/* Circle */}
            <div
              className={clsx(
                "flex size-8 items-center justify-center rounded-full text-xs font-semibold transition-colors",
                isCompleted && "bg-brand-600 text-white",
                isCurrent && "bg-brand-600 text-white ring-4 ring-brand-100",
                !isCompleted &&
                  !isCurrent &&
                  "bg-surface-100 text-surface-400"
              )}
            >
              {isCompleted ? (
                <Check className="size-4" />
              ) : (
                stepNumber
              )}
            </div>

            {/* Connecting Line */}
            {stepNumber < totalSteps && (
              <div
                className={clsx(
                  "h-0.5 w-6 sm:w-10",
                  stepNumber < currentStep ? "bg-brand-600" : "bg-surface-200"
                )}
              />
            )}
          </div>
        );
      })}
    </div>
  );
}

// --- Onboarding Page ---

export function OnboardingPage() {
  const navigate = useNavigate();
  const createCampaign = useCreateCampaign();
  const setCurrentCampaign = useAppStore((s) => s.setCurrentCampaign);
  const showToast = useAppStore((s) => s.showToast);
  const totalSteps = 5;

  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState<OnboardingFormData>({
    name: "",
    gameSystem: "dnd5e",
    partySize: 4,
    partyLevel: 1,
    classComposition: "",
    worldDescription: "",
    tone: "high_fantasy",
    customTone: "",
  });

  function updateField<K extends keyof OnboardingFormData>(
    field: K,
    value: OnboardingFormData[K]
  ) {
    setFormData((prev) => ({ ...prev, [field]: value }));
  }

  function goNext() {
    if (step < totalSteps) {
      setStep((s) => s + 1);
    }
  }

  function goBack() {
    if (step > 1) {
      setStep((s) => s - 1);
    }
  }

  function canProceed(): boolean {
    switch (step) {
      case 1:
        return formData.name.trim().length > 0;
      case 2:
        return formData.gameSystem.length > 0;
      case 3:
        return formData.partySize >= 1 && formData.partyLevel >= 1;
      case 4:
        return true; // World description is optional
      case 5:
        return formData.tone !== "custom" || formData.customTone.trim().length > 0;
      default:
        return false;
    }
  }

  function handleSubmit() {
    createCampaign.mutate(
      {
        name: formData.name.trim(),
        game_system: formData.gameSystem,
        party_size: formData.partySize,
        party_level: formData.partyLevel,
        party_classes: formData.classComposition
          .split(",")
          .map((c) => c.trim())
          .filter(Boolean),
        setting_description: formData.worldDescription.trim() || "",
        tone: formData.tone,
        custom_tone:
          formData.tone === "custom" ? formData.customTone.trim() : "",
      },
      {
        onSuccess: (campaign) => {
          setCurrentCampaign(campaign);
          showToast("Campaign created!", "success");
          navigate(ROUTES.dashboard);
        },
        onError: (err) => {
          const message =
            err instanceof Error ? err.message : "Failed to create campaign";
          showToast(message, "error");
        },
      }
    );
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-surface-50 px-4 py-8">
      <div className="w-full max-w-lg">
        {/* Header */}
        <div className="mb-8 flex flex-col items-center gap-4">
          <h1 className="text-2xl font-bold text-surface-900">
            Create Your Campaign
          </h1>
          <StepIndicator currentStep={step} totalSteps={totalSteps} />
          <p className="text-sm text-surface-500">
            Step {step} of {totalSteps} — {STEP_LABELS[step - 1]}
          </p>
        </div>

        {/* Step Content */}
        <Card className="mb-6">
          {/* Step 1: Campaign Name */}
          {step === 1 && (
            <div className="flex flex-col gap-4">
              <div className="flex flex-col gap-1">
                <h2 className="text-lg font-semibold text-surface-900">
                  What's your campaign called?
                </h2>
                <p className="text-sm text-surface-500">
                  Pick a name that captures the spirit of your adventure.
                </p>
              </div>
              <Input
                label="Campaign Name"
                value={formData.name}
                onChange={(e) => updateField("name", e.target.value)}
                placeholder="The Forgotten Citadel"
                required
                autoFocus
              />
            </div>
          )}

          {/* Step 2: Game System */}
          {step === 2 && (
            <div className="flex flex-col gap-4">
              <div className="flex flex-col gap-1">
                <h2 className="text-lg font-semibold text-surface-900">
                  Which game system?
                </h2>
                <p className="text-sm text-surface-500">
                  This helps DraftTable generate system-appropriate content like
                  stat blocks, difficulty levels, and loot tables.
                </p>
              </div>
              <Select
                label="Game System"
                options={GAME_SYSTEMS}
                value={formData.gameSystem}
                onChange={(e) =>
                  updateField("gameSystem", e.target.value as GameSystem)
                }
                required
              />
            </div>
          )}

          {/* Step 3: Party Details */}
          {step === 3 && (
            <div className="flex flex-col gap-4">
              <div className="flex flex-col gap-1">
                <h2 className="text-lg font-semibold text-surface-900">
                  Tell us about the party
                </h2>
                <p className="text-sm text-surface-500">
                  Party details help generate balanced encounters and
                  level-appropriate loot.
                </p>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <Input
                  label="Party Size"
                  type="number"
                  value={formData.partySize}
                  onChange={(e) =>
                    updateField(
                      "partySize",
                      Math.max(1, Math.min(10, Number(e.target.value)))
                    )
                  }
                  min={1}
                  max={10}
                  required
                />
                <Input
                  label="Average Level"
                  type="number"
                  value={formData.partyLevel}
                  onChange={(e) =>
                    updateField(
                      "partyLevel",
                      Math.max(1, Math.min(20, Number(e.target.value)))
                    )
                  }
                  min={1}
                  max={20}
                  required
                />
              </div>
              <Input
                label="Class Composition"
                value={formData.classComposition}
                onChange={(e) =>
                  updateField("classComposition", e.target.value)
                }
                placeholder="Fighter, Wizard, Rogue, Cleric"
                helperText="Comma-separated list of classes in the party (optional)"
              />
            </div>
          )}

          {/* Step 4: World Description */}
          {step === 4 && (
            <div className="flex flex-col gap-4">
              <div className="flex flex-col gap-1">
                <h2 className="text-lg font-semibold text-surface-900">
                  Describe your world
                </h2>
                <p className="text-sm text-surface-500">
                  A brief description helps the AI generate content that fits
                  your setting. This is optional — you can always add it later.
                </p>
              </div>
              <Textarea
                label="World Description (optional)"
                value={formData.worldDescription}
                onChange={(e) =>
                  updateField("worldDescription", e.target.value)
                }
                placeholder="A sprawling continent recovering from an ancient magical war, where forgotten ruins hide powerful artifacts and rival factions vie for control of the remaining sources of magic..."
                rows={5}
                maxLength={1000}
              />
            </div>
          )}

          {/* Step 5: Campaign Tone */}
          {step === 5 && (
            <div className="flex flex-col gap-4">
              <div className="flex flex-col gap-1">
                <h2 className="text-lg font-semibold text-surface-900">
                  What's the tone?
                </h2>
                <p className="text-sm text-surface-500">
                  The tone shapes how NPCs speak, how encounters feel, and the
                  overall mood of generated content.
                </p>
              </div>
              <Select
                label="Campaign Tone"
                options={CAMPAIGN_TONES}
                value={formData.tone}
                onChange={(e) =>
                  updateField("tone", e.target.value as CampaignTone)
                }
                required
              />
              {formData.tone === "custom" && (
                <Textarea
                  label="Custom Tone Description"
                  value={formData.customTone}
                  onChange={(e) =>
                    updateField("customTone", e.target.value)
                  }
                  placeholder="A blend of noir mystery and cosmic horror, where magic is rare and dangerous..."
                  rows={3}
                  required
                />
              )}
            </div>
          )}
        </Card>

        {/* Navigation Buttons */}
        <div className="flex gap-3">
          {step > 1 && (
            <Button
              variant="secondary"
              onClick={goBack}
              className="flex-1"
            >
              <ArrowLeft className="size-4" />
              Back
            </Button>
          )}

          {step < totalSteps ? (
            <Button
              onClick={goNext}
              disabled={!canProceed()}
              className="flex-1"
            >
              Next
              <ArrowRight className="size-4" />
            </Button>
          ) : (
            <Button
              onClick={handleSubmit}
              disabled={!canProceed() || createCampaign.isPending}
              className="flex-1"
            >
              <Check className="size-4" />
              {createCampaign.isPending
                ? "Creating..."
                : "Create Campaign"}
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
