"use client";

import { Menu, Bell } from "lucide-react";
import Logo from "@/components/icons/Logo";

interface HeaderProps {
  onMenuToggle?: () => void;
}

function Header({ onMenuToggle }: HeaderProps) {
  return (
    <header className="flex h-16 items-center justify-between border-b border-surface-border bg-surface-card px-4 lg:px-6">
      <div className="flex items-center gap-3">
        <button
          onClick={onMenuToggle}
          className="rounded-lg p-2 text-text-muted transition-colors hover:bg-surface-elevated hover:text-text-primary lg:hidden"
          aria-label="Toggle menu"
        >
          <Menu size={20} />
        </button>
        <div className="lg:hidden">
          <Logo size="sm" />
        </div>
      </div>

      <div className="flex items-center gap-2">
        <button
          className="rounded-lg p-2 text-text-muted transition-colors hover:bg-surface-elevated hover:text-text-primary"
          aria-label="Notifications"
        >
          <Bell size={20} />
        </button>
      </div>
    </header>
  );
}

export default Header;
