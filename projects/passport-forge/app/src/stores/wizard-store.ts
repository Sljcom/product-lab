import { create } from "zustand";
import type { Product, ProductCategory, MaterialEntry, CareInstructions, Dimensions } from "@/types/database";

interface WizardState {
  step: number;
  category: ProductCategory | null;
  name: string;
  description: string;
  sku: string;
  photos: File[];
  photoUrls: string[];
  materials: MaterialEntry[];
  manufacturing_country: string;
  manufacturing_city: string;
  origin_story: string;
  care_instructions: CareInstructions;
  repair_guidance: string;
  end_of_life: string;
  weight_grams: number | null;
  dimensions: Dimensions | null;
  certifications: string[];

  setStep: (step: number) => void;
  nextStep: () => void;
  prevStep: () => void;
  setField: <K extends keyof WizardState>(key: K, value: WizardState[K]) => void;
  addMaterial: (material: MaterialEntry) => void;
  removeMaterial: (index: number) => void;
  updateMaterial: (index: number, material: MaterialEntry) => void;
  loadProduct: (product: Product) => void;
  reset: () => void;
}

const initialState = {
  step: 0,
  category: null as ProductCategory | null,
  name: "",
  description: "",
  sku: "",
  photos: [] as File[],
  photoUrls: [] as string[],
  materials: [] as MaterialEntry[],
  manufacturing_country: "",
  manufacturing_city: "",
  origin_story: "",
  care_instructions: { preset: [], custom: "" } as CareInstructions,
  repair_guidance: "",
  end_of_life: "",
  weight_grams: null as number | null,
  dimensions: null as Dimensions | null,
  certifications: [] as string[],
};

export const useWizardStore = create<WizardState>((set) => ({
  ...initialState,

  setStep: (step) => set({ step }),
  nextStep: () => set((s) => ({ step: s.step + 1 })),
  prevStep: () => set((s) => ({ step: Math.max(0, s.step - 1) })),
  setField: (key, value) => set({ [key]: value }),

  addMaterial: (material) =>
    set((s) => ({ materials: [...s.materials, material] })),

  removeMaterial: (index) =>
    set((s) => ({ materials: s.materials.filter((_, i) => i !== index) })),

  updateMaterial: (index, material) =>
    set((s) => ({
      materials: s.materials.map((m, i) => (i === index ? material : m)),
    })),

  loadProduct: (product) =>
    set({
      step: 0,
      category: product.category,
      name: product.name,
      description: product.description ?? "",
      sku: product.sku ?? "",
      photos: [],
      photoUrls: product.photos,
      materials: product.materials,
      manufacturing_country: product.manufacturing_country ?? "",
      manufacturing_city: product.manufacturing_city ?? "",
      origin_story: product.origin_story ?? "",
      care_instructions: product.care_instructions ?? { preset: [], custom: "" },
      repair_guidance: product.repair_guidance ?? "",
      end_of_life: product.end_of_life ?? "",
      weight_grams: product.weight_grams,
      dimensions: product.dimensions,
      certifications: product.certifications,
    }),

  reset: () => set(initialState),
}));
