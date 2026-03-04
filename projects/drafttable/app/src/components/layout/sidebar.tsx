import { Link, useLocation, useParams } from "react-router-dom";
import clsx from "clsx";
import {
  LayoutDashboard,
  Users,
  Swords,
  Gem,
  ScrollText,
  BookOpen,
  Settings,
  X,
} from "lucide-react";
import { useAppStore } from "@/stores/app-store";
import { GenerationCounter } from "@/components/generation/generation-counter";

interface NavItem {
  label: string;
  to: string;
  icon: React.ReactNode;
}

interface NavSectionProps {
  title?: string;
  items: NavItem[];
  currentPath: string;
  onNavigate: () => void;
}

function NavSection({ title, items, currentPath, onNavigate }: NavSectionProps) {
  return (
    <div className="space-y-1">
      {title && (
        <p className="px-3 pb-1 pt-4 text-xs font-semibold uppercase tracking-wider text-surface-400">
          {title}
        </p>
      )}
      {items.map((item) => {
        const isActive =
          currentPath === item.to || currentPath.startsWith(item.to + "/");

        return (
          <Link
            key={item.to}
            to={item.to}
            onClick={onNavigate}
            className={clsx(
              "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
              isActive
                ? "bg-brand-50 text-brand-700"
                : "text-surface-600 hover:bg-surface-100 hover:text-surface-900"
            )}
          >
            <span
              className={clsx(
                "shrink-0",
                isActive ? "text-brand-600" : "text-surface-400"
              )}
            >
              {item.icon}
            </span>
            {item.label}
          </Link>
        );
      })}
    </div>
  );
}

function Sidebar() {
  const { pathname } = useLocation();
  const { id: paramCampaignId } = useParams<{ id: string }>();
  const { activeCampaignId, currentCampaign, sidebarOpen, setSidebarOpen } =
    useAppStore();

  const campaignId = paramCampaignId ?? activeCampaignId;

  function handleNavigate() {
    setSidebarOpen(false);
  }

  const mainItems: NavItem[] = [
    {
      label: "Dashboard",
      to: "/dashboard",
      icon: <LayoutDashboard className="size-5" />,
    },
  ];

  const generateItems: NavItem[] = campaignId
    ? [
        {
          label: "NPC",
          to: `/campaigns/${campaignId}/generate/npc`,
          icon: <Users className="size-5" />,
        },
        {
          label: "Encounter",
          to: `/campaigns/${campaignId}/generate/encounter`,
          icon: <Swords className="size-5" />,
        },
        {
          label: "Loot",
          to: `/campaigns/${campaignId}/generate/loot`,
          icon: <Gem className="size-5" />,
        },
        {
          label: "Session Recap",
          to: `/campaigns/${campaignId}/generate/recap`,
          icon: <ScrollText className="size-5" />,
        },
      ]
    : [];

  const libraryItems: NavItem[] = [
    {
      label: "Library",
      to: "/library",
      icon: <BookOpen className="size-5" />,
    },
  ];

  const campaignSettingsItems: NavItem[] = campaignId
    ? [
        {
          label: "Campaign Settings",
          to: `/campaigns/${campaignId}/settings`,
          icon: <Settings className="size-5" />,
        },
      ]
    : [];

  return (
    <>
      {/* Mobile overlay backdrop */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar panel */}
      <aside
        className={clsx(
          "fixed inset-y-0 left-0 z-50 flex w-64 flex-col border-r border-surface-200 bg-white transition-transform duration-200 ease-in-out",
          "lg:z-30 lg:translate-x-0",
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        )}
      >
        {/* Logo area */}
        <div className="flex h-14 items-center justify-between border-b border-surface-200 px-4">
          <Link
            to="/dashboard"
            onClick={handleNavigate}
            className="flex items-center gap-2"
          >
            <Swords className="size-6 text-brand-600" />
            <span className="text-lg font-bold text-surface-900">
              DraftTable
            </span>
          </Link>
          <button
            type="button"
            onClick={() => setSidebarOpen(false)}
            className="rounded-lg p-1.5 text-surface-500 transition-colors hover:bg-surface-100 lg:hidden"
          >
            <X className="size-5" />
          </button>
        </div>

        {/* Campaign name */}
        {currentCampaign && (
          <div className="border-b border-surface-200 px-4 py-3">
            <p className="text-xs font-medium uppercase tracking-wider text-surface-400">
              Campaign
            </p>
            <p className="mt-0.5 truncate text-sm font-semibold text-surface-900">
              {currentCampaign.name}
            </p>
          </div>
        )}

        {/* Navigation */}
        <nav className="flex-1 space-y-1 overflow-y-auto px-2 py-3">
          <NavSection
            items={mainItems}
            currentPath={pathname}
            onNavigate={handleNavigate}
          />

          {generateItems.length > 0 && (
            <NavSection
              title="Generate"
              items={generateItems}
              currentPath={pathname}
              onNavigate={handleNavigate}
            />
          )}

          <NavSection
            items={libraryItems}
            currentPath={pathname}
            onNavigate={handleNavigate}
          />

          {campaignSettingsItems.length > 0 && (
            <NavSection
              items={campaignSettingsItems}
              currentPath={pathname}
              onNavigate={handleNavigate}
            />
          )}
        </nav>

        {/* Generation counter at bottom */}
        <div className="border-t border-surface-200 p-4">
          <GenerationCounter />
        </div>
      </aside>
    </>
  );
}

export { Sidebar };
