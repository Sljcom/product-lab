"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createCircle } from "@/app/actions/circle";
import { CIRCLE_CATEGORIES } from "@/lib/constants";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import Textarea from "@/components/ui/Textarea";
import Card from "@/components/ui/Card";
import { cn } from "@/lib/utils";
import { ArrowLeft, ArrowRight, Copy, Check } from "lucide-react";

type Step = 1 | 2 | 3 | 4;

export default function OnboardPage() {
  const [step, setStep] = useState<Step>(1);
  const [name, setName] = useState("");
  const [category, setCategory] = useState("general");
  const [description, setDescription] = useState("");
  const [slug, setSlug] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);
  const router = useRouter();

  async function handleCreate() {
    setLoading(true);
    setError("");

    const formData = new FormData();
    formData.set("name", name);
    formData.set("category", category);
    formData.set("description", description);

    const result = await createCircle(formData);
    setLoading(false);

    if (result.error) {
      setError(result.error);
      return;
    }

    if (result.slug) {
      setSlug(result.slug);
      setStep(4);
    }
  }

  function handleCopyLink() {
    const link = `${window.location.origin}/c/${slug}`;
    navigator.clipboard.writeText(link);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <div className="mx-auto max-w-lg px-4 py-12">
      {/* Progress */}
      <div className="mb-8 flex items-center justify-center gap-2">
        {[1, 2, 3, 4].map((s) => (
          <div
            key={s}
            className={cn(
              "h-2 w-12 rounded-full transition-colors",
              s <= step ? "bg-amber-600" : "bg-gray-200"
            )}
          />
        ))}
      </div>

      <Card>
        {error && (
          <div className="mb-4 rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">{error}</div>
        )}

        {step === 1 && (
          <div>
            <h1 className="mb-1 text-2xl font-bold text-gray-900">Name your circle</h1>
            <p className="mb-6 text-sm text-gray-500">What do you call your group?</p>
            <Input
              id="name"
              placeholder="e.g. Saturday Book Club, Elm Street Runners"
              value={name}
              onChange={(e) => setName(e.target.value)}
              maxLength={100}
              autoFocus
            />
            <p className="mt-1 text-right text-xs text-gray-400">{name.length}/100</p>
            <div className="mt-6 flex justify-end">
              <Button onClick={() => setStep(2)} disabled={!name.trim()}>
                Next
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
          </div>
        )}

        {step === 2 && (
          <div>
            <h1 className="mb-1 text-2xl font-bold text-gray-900">Choose a template</h1>
            <p className="mb-6 text-sm text-gray-500">
              We&apos;ll set up topics and a welcome post for you
            </p>
            <div className="grid grid-cols-2 gap-3">
              {CIRCLE_CATEGORIES.map((cat) => (
                <button
                  key={cat.value}
                  onClick={() => setCategory(cat.value)}
                  className={cn(
                    "rounded-xl border-2 p-4 text-left transition-colors",
                    category === cat.value
                      ? "border-amber-600 bg-amber-50"
                      : "border-gray-200 hover:border-gray-300"
                  )}
                >
                  <span className="text-2xl">{cat.emoji}</span>
                  <p className="mt-1 text-sm font-medium text-gray-900">{cat.label}</p>
                </button>
              ))}
            </div>
            <div className="mt-6 flex justify-between">
              <Button variant="ghost" onClick={() => setStep(1)}>
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back
              </Button>
              <Button onClick={() => setStep(3)}>
                Next
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
          </div>
        )}

        {step === 3 && (
          <div>
            <h1 className="mb-1 text-2xl font-bold text-gray-900">Add a description</h1>
            <p className="mb-6 text-sm text-gray-500">Help members know what this circle is about</p>
            <Textarea
              id="description"
              placeholder="A short description of your group..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={4}
              maxLength={500}
            />
            <p className="mt-1 text-right text-xs text-gray-400">{description.length}/500</p>
            <div className="mt-6 flex justify-between">
              <Button variant="ghost" onClick={() => setStep(2)}>
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back
              </Button>
              <Button onClick={handleCreate} loading={loading}>
                Create Circle
              </Button>
            </div>
          </div>
        )}

        {step === 4 && (
          <div className="text-center">
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-green-100">
              <Check className="h-7 w-7 text-green-600" />
            </div>
            <h1 className="mb-1 text-2xl font-bold text-gray-900">Your circle is ready!</h1>
            <p className="mb-6 text-sm text-gray-500">
              Share this link to invite your group
            </p>
            <div className="mb-6 flex items-center gap-2 rounded-lg bg-gray-50 p-3">
              <code className="flex-1 truncate text-sm text-gray-700">
                {typeof window !== "undefined" ? window.location.origin : ""}/c/{slug}
              </code>
              <Button size="sm" variant="secondary" onClick={handleCopyLink}>
                {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
              </Button>
            </div>
            <Button className="w-full" onClick={() => router.push(`/c/${slug}`)}>
              Go to Your Circle
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>
        )}
      </Card>
    </div>
  );
}
