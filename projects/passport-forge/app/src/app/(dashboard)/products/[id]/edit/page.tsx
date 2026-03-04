"use client";

import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { useWizardStore } from "@/stores/wizard-store";
import { useProduct, useUpdateProduct } from "@/hooks/useProducts";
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
import Skeleton from "@/components/ui/Skeleton";

export default function EditProductPage() {
  const params = useParams();
  const router = useRouter();
  const productId = typeof params.id === "string" ? params.id : "";
  const { data: product, isLoading } = useProduct(productId);
  const updateProduct = useUpdateProduct();
  const store = useWizardStore();
  const [loaded, setLoaded] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Load product data into wizard store once
  useEffect(() => {
    if (product && !loaded) {
      store.loadProduct(product);
      setLoaded(true);
    }
  }, [product, loaded, store]);

  // Clean up wizard store when leaving the page
  useEffect(() => {
    return () => {
      store.reset();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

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

  async function handleUpdate() {
    if (!product) return;
    setError(null);

    try {
      const productData = buildProductData();
      const { status, details } = validateCompliance(productData);

      // If the name changed, update the slug
      const nameChanged = store.name !== product.name;
      const slug = nameChanged ? generateSlug(store.name) : undefined;

      await updateProduct.mutateAsync({
        id: product.id,
        data: {
          name: store.name,
          ...(slug ? { slug } : {}),
          description: store.description || null,
          category: store.category!,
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
          status: product.status,
        },
      });

      store.reset();
      router.push(`/products/${product.id}`);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to update product");
    }
  }

  async function handleUpdateAndPublish() {
    if (!product) return;
    setError(null);

    try {
      const productData = buildProductData();
      const { status, details } = validateCompliance(productData);

      const nameChanged = store.name !== product.name;
      const slug = nameChanged ? generateSlug(store.name) : undefined;

      await updateProduct.mutateAsync({
        id: product.id,
        data: {
          name: store.name,
          ...(slug ? { slug } : {}),
          description: store.description || null,
          category: store.category!,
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
          status: "published",
          published_at: product.published_at ?? new Date().toISOString(),
        },
      });

      store.reset();
      router.push(`/products/${product.id}`);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to update product");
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

  if (isLoading || !loaded) {
    return (
      <div className="space-y-4">
        <Skeleton className="h-8 w-64" />
        <Skeleton className="h-96" />
      </div>
    );
  }

  if (!product) {
    return <p className="text-slate">Product not found.</p>;
  }

  return (
    <div>
      <div className="flex items-center gap-3 mb-6">
        <Link
          href={`/products/${product.id}`}
          className="text-slate hover:text-ink transition-colors"
        >
          <ArrowLeft className="h-5 w-5" />
        </Link>
        <h1 className="font-serif text-2xl text-ink">Edit: {product.name}</h1>
      </div>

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
              {product.status === "draft" && (
                <Button
                  variant="secondary"
                  onClick={handleUpdate}
                  loading={updateProduct.isPending}
                >
                  Save Draft
                </Button>
              )}
              <Button
                onClick={product.status === "published" ? handleUpdate : handleUpdateAndPublish}
                loading={updateProduct.isPending}
              >
                {product.status === "published" ? "Save Changes" : "Save & Publish"}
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
