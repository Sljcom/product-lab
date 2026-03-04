import {
  Utensils, Car, Home, Gamepad2, ShoppingBag, Heart,
  Receipt, PiggyBank, Wallet, Briefcase, GraduationCap,
  Plane, Gift, Music, Dumbbell, Coffee, Smartphone, Wifi,
  type LucideIcon,
} from "lucide-react";

const ICON_MAP: Record<string, LucideIcon> = {
  Utensils,
  Car,
  Home,
  Gamepad2,
  ShoppingBag,
  Heart,
  Receipt,
  PiggyBank,
  Wallet,
  Briefcase,
  GraduationCap,
  Plane,
  Gift,
  Music,
  Dumbbell,
  Coffee,
  Smartphone,
  Wifi,
};

export function getCategoryIcon(name: string): LucideIcon {
  return ICON_MAP[name] ?? Wallet;
}

export const AVAILABLE_ICONS = Object.keys(ICON_MAP);
