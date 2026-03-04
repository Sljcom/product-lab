"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useWizardStore } from "@/stores/wizard-store";
import { createClient } from "@/lib/supabase/client";
import { generateSlug } from "@/lib/slug";
import { validateCompliance } from "@/lib/validation/espr";
import type { Product } from "@/types/database";
import WizardLayout from "@/components/wizard/WizardLayout";
import CategoryStep from "@/components/wizard/CategoryStep";
import BasicInfoStep from "@/components/wizard/BasicInfoStep";
import MaterialsStep from "@/components/wizard/MaterialsStep";
import OriginStep from "@/components/wizard/OriginStep";
import CareStep from "@/components/wizard/CareStep";
import ReviewStep from "@/components/wizard/ReviewStep";
import Button from "@/components/ui/Button";

export default function NewProductPage() {
  const router = useRouter();
  const store = useWizardStore();
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  function buildProductData(): Partial<Product> {
    return {
      name: store.name,
      category: store.category ?? undefined,
      materials: store.materials,
      manufacturing_country: store.manufacturing_country || null,
      manufacturing_city: store.manufacturing_city || null,
      origin_story: store.origin_story || null,
      care_instructions: store.care_instructions,
      repair_guidance: store.repair_guidance || null,
      end_of_life: store.end_of_life || null,
      weight_grams: store.weight_grams,
      certifications: store.certifications,
      photos: store.photoUrls,
    };
  }

  async function handlePublish() {
    setSaving(true);
    setError(null);

    try {
      const supabase = createClient();
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) throw new Error("Not authenticated");

      // Upload photos
      const photoUrls: string[] = [];
      for (const file of store.photos) {
        const ext = file.name.split(".").pop();
        const path = `${user.id}/${Date.now()}-${Math.random().toString(36).slice(2)}.${ext}`;
        const { error: uploadError } = await supabase.storage
          .from("product-photos")
          .upload(path, file);

        if (!uploadError) {
          const { data: urlData } = supabase.storage.from("product-photos").getPublicUrl(path);
          photoUrls.push(urlData.publicUrl);
        }
      }

      const slug = generateSlug(store.name);
      const productData = buildProductData();
      const { status, details } = validateCompliance(productData);

      const { data, error: insertError } = await supabase
        .from("products")
        .insert({
          profile_id: user.id,
          name: store.name,
          slug,
          description: store.description || null,
          category: store.category!,
          sku: store.sku || null,
          photos: photoUrls,
          materials: store.materials,
          manufacturing_country: store.manufacturing_country || null,
          manufacturing_city: store.manufacturing_city || null,
          origin_story: store.origin_story || null,
          care_instructions: store.care_instructions,
          repair_guidance: store.repair_guidance || null,
          end_of_life: store.end_of_life || null,
          weight_grams: store.weight_grams,
          dimensions: store.dimensions,
          certifications: store.certifications,
          compliance_status: status,
          compliance_details: details,
          status: "published",
          published_at: new Date().toISOString(),
        })
        .select()
        .single();

      if (insertError) throw new Error(insertError.message);

      store.reset();
      router.push(`/products/${data.id}`);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to save product");
      setSaving(false);
    }
  }

  async function handleSaveDraft() {
    setSaving(true);
    setError(null);

    try {
      const supabase = createClient();
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) throw new Error("Not authenticated");

      const slug = generateSlug(store.name || "draft");
      const productData = buildProductData();
      const { status, details } = validateCompliance(productData);

      const { data, error: insertError } = await supabase
        .from("products")
        .insert({
          profile_id: user.id,
          name: store.name || "Untitled Product",
          slug,
          description: store.description || null,
          category: store.category ?? "other",
          sku: store.sku || null,
          photos: store.photoUrls,
          materials: store.materials,
          manufacturing_country: store.manufacturing_country || null,
          manufacturing_city: store.manufacturing_city || null,
          origin_story: store.origin_story || null,
          care_instructions: store.care_instructions,
          repair_guidance: store.repair_guidance || null,
          end_of_life: store.end_of_life || null,
          weight_grams: store.weight_grams,
          dimensions: store.dimensions,
          certifications: store.certifications,
          compliance_status: status,
          compliance_details: details,
          status: "draft",
          published_at: null,
        })
        .select()
        .single();

      if (insertError) throw new Error(insertError.message);

      store.reset();
      router.push(`/products/${data.id}`);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to save draft");
      setSaving(false);
    }
  }

  const canAdvance = () => {
    switch (store.step) {
      case 0: return store.category !== null;
      case 1: return store.name.length > 0;
      case 2: return store.materials.length > 0;
      case 3: return store.manufacturing_country.length > 0;
      case 4: return true;
      case 5: return true;
      default: return false;
    }
  };

  return (
    <div>
      <WizardLayout step={store.step}>
        {store.step === 0 && (
          <CategoryStep
            selected={store.category}
            onSelect={(cat) => store.setField("category", cat)}
          />
        )}
        {store.step === 1 && (
          <BasicInfoStep
            name={store.name}
            description={store.description}
            sku={store.sku}
            photos={store.photos}
            onNameChange={(v) => store.setField("name", v)}
            onDescriptionChange={(v) => store.setField("description", v)}
            onSkuChange={(v) => store.setField("sku", v)}
            onPhotosChange={(files) => store.setField("photos", files)}
          />
        )}
        {store.step === 2 && store.category && (
          <MaterialsStep
            category={store.category}
            materials={store.materials}
            onAdd={store.addMaterial}
            onRemove={store.removeMaterial}
            onUpdate={store.updateMaterial}
          />
        )}
        {store.step === 3 && (
          <OriginStep
            manufacturing_country={store.manufacturing_country}
            manufacturing_city={store.manufacturing_city}
            origin_story={store.origin_story}
            onCountryChange={(v) => store.setField("manufacturing_country", v)}
            onCityChange={(v) => store.setField("manufacturing_city", v)}
            onStoryChange={(v) => store.setField("origin_story", v)}
          />
        )}
        {store.step === 4 && (
          <CareStep
            care_instructions={store.care_instructions}
            repair_guidance={store.repair_guidance}
            end_of_life={store.end_of_life}
            weight_grams={store.weight_grams}
            certifications={store.certifications}
            onCareChange={(v) => store.setField("care_instructions", v)}
            onRepairChange={(v) => store.setField("repair_guidance", v)}
            onEndOfLifeChange={(v) => store.setField("end_of_life", v)}
            onWeightChange={(v) => store.setField("weight_grams", v)}
            onCertificationsChange={(v) => store.setField("certifications", v)}
          />
        )}
        {store.step === 5 && <ReviewStep productData={buildProductData()} />}
      </WizardLayout>

      {/* Navigation buttons */}
      <div className="max-w-2xl mx-auto mt-8 flex items-center justify-between">
        <div>
          {store.step > 0 && (
            <Button variant="ghost" onClick={store.prevStep}>
              Back
            </Button>
          )}
        </div>
        <div className="flex gap-3">
          {store.step === 5 ? (
            <>
              <Button variant="secondary" onClick={handleSaveDraft} loading={saving}>
                Save as Draft
              </Button>
              <Button onClick={handlePublish} loading={saving}>
                Publish Passport
              </Button>
            </>
          ) : (
            <Button onClick={store.nextStep} disabled={!canAdvance()}>
              Next
            </Button>
          )}
        </div>
      </div>

      {error && (
        <div className="max-w-2xl mx-auto mt-4 p-3 rounded-button bg-error-light text-error text-sm">
          {error}
        </div>
      )}
    </div>
  );
}
