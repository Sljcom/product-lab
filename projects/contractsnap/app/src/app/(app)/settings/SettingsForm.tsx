"use client";

import { useState } from "react";
import {
  User,
  Building2,
  CreditCard,
  Shield,
  Download,
  Trash2,
  Save,
  ImagePlus,
  AlertTriangle,
} from "lucide-react";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";

type Tab = "profile" | "account" | "subscription" | "privacy";

const tabs: { id: Tab; label: string; icon: React.ElementType }[] = [
  { id: "profile", label: "Business Profile", icon: Building2 },
  { id: "account", label: "Account", icon: User },
  { id: "subscription", label: "Subscription", icon: CreditCard },
  { id: "privacy", label: "Data & Privacy", icon: Shield },
];

function SettingsForm() {
  const [activeTab, setActiveTab] = useState<Tab>("profile");
  const [profile, setProfile] = useState({
    business_name: "Marcus Johnson Plumbing",
    full_name: "Marcus Johnson",
    email: "marcus@example.com",
    phone: "(813) 555-0199",
    street: "123 Main St",
    city: "Tampa",
    state: "FL",
    zip: "33601",
  });

  return (
    <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
      {/* Sidebar tabs */}
      <div className="lg:col-span-1">
        <nav className="space-y-1">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                activeTab === tab.id
                  ? "bg-teal-50 text-teal-700"
                  : "text-slate-600 hover:bg-slate-50"
              }`}
            >
              <tab.icon className="h-5 w-5" />
              {tab.label}
            </button>
          ))}
        </nav>
      </div>

      {/* Content */}
      <div className="lg:col-span-3">
        {activeTab === "profile" && (
          <Card>
            <h2 className="text-lg font-semibold text-slate-900 mb-6">
              Business Profile
            </h2>
            <p className="text-sm text-slate-500 mb-6">
              This information appears on every contract you create.
            </p>
            <div className="space-y-4">
              {/* Logo upload */}
              <div className="space-y-1.5">
                <label className="block text-sm font-medium text-slate-700">
                  Business Logo
                </label>
                <div className="flex items-center gap-4">
                  <div className="w-20 h-20 rounded-xl border-2 border-dashed border-slate-300 flex items-center justify-center bg-slate-50 hover:border-teal-300 transition-colors cursor-pointer">
                    <ImagePlus className="h-6 w-6 text-slate-400" />
                  </div>
                  <div>
                    <p className="text-sm text-slate-600">
                      Upload a logo for your contracts
                    </p>
                    <p className="text-xs text-slate-400 mt-1">
                      PNG, JPG, or SVG. Max 2MB.
                    </p>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Input
                  label="Business Name"
                  value={profile.business_name}
                  onChange={(e) =>
                    setProfile((p) => ({ ...p, business_name: e.target.value }))
                  }
                  required
                />
                <Input
                  label="Your Name"
                  value={profile.full_name}
                  onChange={(e) =>
                    setProfile((p) => ({ ...p, full_name: e.target.value }))
                  }
                  required
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Input
                  label="Email"
                  type="email"
                  value={profile.email}
                  onChange={(e) =>
                    setProfile((p) => ({ ...p, email: e.target.value }))
                  }
                />
                <Input
                  label="Phone"
                  type="tel"
                  value={profile.phone}
                  onChange={(e) =>
                    setProfile((p) => ({ ...p, phone: e.target.value }))
                  }
                />
              </div>

              <h3 className="text-sm font-semibold text-slate-700 pt-2">
                Address
              </h3>
              <Input
                label="Street"
                value={profile.street}
                onChange={(e) =>
                  setProfile((p) => ({ ...p, street: e.target.value }))
                }
              />
              <div className="grid grid-cols-3 gap-4">
                <Input
                  label="City"
                  value={profile.city}
                  onChange={(e) =>
                    setProfile((p) => ({ ...p, city: e.target.value }))
                  }
                />
                <Input
                  label="State"
                  value={profile.state}
                  onChange={(e) =>
                    setProfile((p) => ({ ...p, state: e.target.value }))
                  }
                />
                <Input
                  label="ZIP"
                  value={profile.zip}
                  onChange={(e) =>
                    setProfile((p) => ({ ...p, zip: e.target.value }))
                  }
                />
              </div>

              <div className="pt-4 flex justify-end">
                <Button>
                  <Save className="h-4 w-4" />
                  Save Changes
                </Button>
              </div>
            </div>
          </Card>
        )}

        {activeTab === "account" && (
          <div className="space-y-6">
            <Card>
              <h2 className="text-lg font-semibold text-slate-900 mb-4">
                Account
              </h2>
              <div className="space-y-4">
                <Input
                  label="Email Address"
                  type="email"
                  value="marcus@example.com"
                  readOnly
                  hint="Contact support to change your email"
                />
                <div className="pt-2">
                  <Button variant="secondary">Change Password</Button>
                </div>
              </div>
            </Card>
          </div>
        )}

        {activeTab === "subscription" && (
          <div className="space-y-6">
            <Card>
              <h2 className="text-lg font-semibold text-slate-900 mb-4">
                Current Plan
              </h2>
              <div className="flex items-center gap-3 mb-4">
                <h3 className="text-xl font-bold text-slate-900">Free</h3>
                <Badge color="teal">Current Plan</Badge>
              </div>
              <p className="text-sm text-slate-500 mb-4">
                3 contracts per month. All core features included.
              </p>
              <div className="bg-slate-50 rounded-lg p-4 mb-6">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-slate-600">
                    Contracts this month
                  </span>
                  <span className="text-sm font-semibold text-slate-900">
                    1 / 3
                  </span>
                </div>
                <div className="w-full bg-slate-200 rounded-full h-2">
                  <div
                    className="bg-teal-500 rounded-full h-2 transition-all"
                    style={{ width: "33%" }}
                  />
                </div>
              </div>
              <Button variant="upgrade">Upgrade to Pro — $4.99/mo</Button>
            </Card>
          </div>
        )}

        {activeTab === "privacy" && (
          <div className="space-y-6">
            <Card>
              <h2 className="text-lg font-semibold text-slate-900 mb-4">
                Export Your Data
              </h2>
              <p className="text-sm text-slate-500 mb-4">
                Download all your data including contracts, client information,
                and profile details as a JSON file.
              </p>
              <Button variant="secondary">
                <Download className="h-4 w-4" />
                Export Data (JSON)
              </Button>
            </Card>

            <Card>
              <h2 className="text-lg font-semibold text-rose-700 mb-4 flex items-center gap-2">
                <AlertTriangle className="h-5 w-5" />
                Delete Account
              </h2>
              <p className="text-sm text-slate-500 mb-4">
                Permanently delete your account and all associated data. This
                action cannot be undone. Signed contracts will be retained for
                legal compliance.
              </p>
              <Button variant="danger">
                <Trash2 className="h-4 w-4" />
                Delete My Account
              </Button>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
}

export default SettingsForm;
