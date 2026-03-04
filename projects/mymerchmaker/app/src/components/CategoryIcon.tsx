import { Coffee, Shirt, Smartphone, ShoppingBag, Sticker, type LucideProps } from "lucide-react";
import type { ComponentType } from "react";

const ICON_MAP: Record<string, ComponentType<LucideProps>> = {
  coffee: Coffee,
  shirt: Shirt,
  hoodie: Shirt, // Lucide doesn't have a dedicated hoodie icon; Shirt is the closest
  smartphone: Smartphone,
  "shopping-bag": ShoppingBag,
  sticker: Sticker,
};

interface CategoryIconProps extends LucideProps {
  icon: string;
}

export function CategoryIcon({ icon, ...props }: CategoryIconProps) {
  const Icon = ICON_MAP[icon] ?? Coffee;
  return <Icon {...props} />;
}
