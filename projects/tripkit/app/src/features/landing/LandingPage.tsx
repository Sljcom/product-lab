import { Link } from "react-router-dom";
import { Map, Users, WifiOff, Vote, DollarSign } from "lucide-react";
import { Button } from "@/components/ui/Button";

export function LandingPage() {
  const features = [
    {
      icon: <Users className="h-6 w-6" />,
      title: "Plan Together",
      description: "Everyone contributes. No more one person doing all the work.",
    },
    {
      icon: <Vote className="h-6 w-6" />,
      title: "Vote on Activities",
      description: "Propose activities and let the group decide. Democracy for trips.",
    },
    {
      icon: <WifiOff className="h-6 w-6" />,
      title: "Works Offline",
      description: "Access your entire trip without internet. Perfect for travel abroad.",
    },
    {
      icon: <DollarSign className="h-6 w-6" />,
      title: "Split Expenses",
      description: "Track who paid what and settle up with minimum transactions.",
    },
  ];

  return (
    <div className="mx-auto max-w-4xl px-4 py-16">
      <div className="text-center">
        <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-100">
          <Map className="h-8 w-8 text-blue-600" />
        </div>
        <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl">
          Plan trips together
        </h1>
        <p className="mt-4 text-lg text-gray-600">
          The collaborative trip planner where groups brainstorm, vote, and organize — all in one place, even offline.
        </p>
        <div className="mt-8 flex items-center justify-center gap-3">
          <Link to="/signup">
            <Button size="lg">Get Started — Free</Button>
          </Link>
          <Link to="/signin">
            <Button variant="secondary" size="lg">Sign In</Button>
          </Link>
        </div>
      </div>

      <div className="mt-20 grid gap-8 sm:grid-cols-2">
        {features.map((feature) => (
          <div key={feature.title} className="rounded-xl border border-gray-200 bg-white p-6">
            <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
              {feature.icon}
            </div>
            <h3 className="text-lg font-semibold text-gray-900">{feature.title}</h3>
            <p className="mt-1 text-sm text-gray-600">{feature.description}</p>
          </div>
        ))}
      </div>

      <div className="mt-20 text-center text-sm text-gray-500">
        <p>No download required. Works on any device.</p>
        <Link to="/privacy" className="mt-2 inline-block text-blue-600 hover:underline">
          Privacy Policy
        </Link>
      </div>
    </div>
  );
}
