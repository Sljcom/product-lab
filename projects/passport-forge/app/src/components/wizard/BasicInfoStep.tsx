"use client";

import Input from "@/components/ui/Input";
import Textarea from "@/components/ui/Textarea";
import FileUpload from "@/components/ui/FileUpload";

interface BasicInfoStepProps {
  name: string;
  description: string;
  sku: string;
  photos: File[];
  onNameChange: (v: string) => void;
  onDescriptionChange: (v: string) => void;
  onSkuChange: (v: string) => void;
  onPhotosChange: (files: File[]) => void;
}

function BasicInfoStep({
  name,
  description,
  sku,
  photos,
  onNameChange,
  onDescriptionChange,
  onSkuChange,
  onPhotosChange,
}: BasicInfoStepProps) {
  return (
    <div className="space-y-5">
      <h2 className="font-serif text-xl text-ink mb-2">Basic Information</h2>
      <p className="text-sm text-slate mb-4">
        Tell us about your product. The description and photos will appear on
        the public passport page.
      </p>

      <Input
        label="Product name"
        placeholder="e.g., Organic Cotton T-Shirt"
        value={name}
        onChange={(e) => onNameChange(e.target.value)}
      />

      <Textarea
        label="Product description"
        placeholder="Describe your product — this appears on the passport page and helps tell your story."
        value={description}
        onChange={(e) => onDescriptionChange(e.target.value)}
        hint="Optional but recommended. Up to 2,000 characters."
      />

      <Input
        label="SKU / Reference"
        placeholder="e.g., OCT-001"
        value={sku}
        onChange={(e) => onSkuChange(e.target.value)}
        hint="Optional. Your internal product reference."
      />

      <FileUpload
        label="Product photos"
        files={photos}
        onChange={onPhotosChange}
        maxFiles={5}
      />
    </div>
  );
}

export default BasicInfoStep;
