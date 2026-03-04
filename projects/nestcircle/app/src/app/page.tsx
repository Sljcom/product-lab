import Link from "next/link";
import Footer from "@/components/layout/Footer";
import { MessageSquare, Calendar, FolderOpen, Users, ArrowRight, Shield, Zap } from "lucide-react";

export default function LandingPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-gradient-to-b from-amber-50 to-white px-4 py-20 md:py-28">
        <div className="mx-auto max-w-4xl text-center">
          <h1 className="mb-4 text-4xl font-bold tracking-tight text-gray-900 md:text-5xl lg:text-6xl">
            A simple, beautiful home
            <br />
            <span className="text-amber-700">for your group</span>
          </h1>
          <p className="mx-auto mb-8 max-w-2xl text-lg text-gray-600 md:text-xl">
            Discussions, events, and resources — all in one place.
            Free for groups under 50 members. No app download needed.
          </p>
          <div className="flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link
              href="/signup"
              className="inline-flex items-center rounded-lg bg-amber-600 px-6 py-3 text-base font-semibold text-white transition-colors hover:bg-amber-700"
            >
              Create Your Circle
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
            <Link
              href="/login"
              className="inline-flex items-center rounded-lg border border-gray-300 bg-white px-6 py-3 text-base font-semibold text-gray-700 transition-colors hover:bg-gray-50"
            >
              Join a Circle
            </Link>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="px-4 py-16 md:py-20">
        <div className="mx-auto max-w-5xl">
          <h2 className="mb-4 text-center text-3xl font-bold text-gray-900">
            Everything your group needs
          </h2>
          <p className="mx-auto mb-12 max-w-2xl text-center text-gray-600">
            No confusing channels. No cluttered feeds. Just the essentials, beautifully designed.
          </p>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            <FeatureCard
              icon={<MessageSquare className="h-6 w-6" />}
              title="Discussions"
              description="Organized posts by topic. No endless scrolling — find what matters."
            />
            <FeatureCard
              icon={<Calendar className="h-6 w-6" />}
              title="Events"
              description="Plan meetups with RSVPs, calendar view, and automatic reminders."
            />
            <FeatureCard
              icon={<FolderOpen className="h-6 w-6" />}
              title="Resources"
              description="Shared files, links, and pinned content your group can always find."
            />
            <FeatureCard
              icon={<Users className="h-6 w-6" />}
              title="Members"
              description="See who's in the group, their interests, and when they joined."
            />
          </div>
        </div>
      </section>

      {/* Why NestCircle */}
      <section className="bg-gray-50 px-4 py-16 md:py-20">
        <div className="mx-auto max-w-5xl">
          <h2 className="mb-12 text-center text-3xl font-bold text-gray-900">
            Why groups choose NestCircle
          </h2>
          <div className="grid gap-6 md:grid-cols-3">
            <div className="rounded-xl bg-white p-6 shadow-sm">
              <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-amber-100 text-amber-700">
                <Zap className="h-5 w-5" />
              </div>
              <h3 className="mb-2 text-lg font-semibold text-gray-900">Set up in 2 minutes</h3>
              <p className="text-sm text-gray-600">
                Pick a template, name your circle, share the invite link. Your community is ready.
              </p>
            </div>
            <div className="rounded-xl bg-white p-6 shadow-sm">
              <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-green-100 text-green-700">
                <Shield className="h-5 w-5" />
              </div>
              <h3 className="mb-2 text-lg font-semibold text-gray-900">Private by default</h3>
              <p className="text-sm text-gray-600">
                Your circle is invite-only. No algorithms, no ads, no data harvesting. Your group, your space.
              </p>
            </div>
            <div className="rounded-xl bg-white p-6 shadow-sm">
              <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-blue-100 text-blue-700">
                <span className="text-lg font-bold">$0</span>
              </div>
              <h3 className="mb-2 text-lg font-semibold text-gray-900">Free for small groups</h3>
              <p className="text-sm text-gray-600">
                Up to 50 members, completely free. No credit card needed. No hidden limits.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Use Cases */}
      <section className="px-4 py-16 md:py-20">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="mb-4 text-3xl font-bold text-gray-900">Built for real groups</h2>
          <p className="mb-8 text-gray-600">
            Book clubs, running groups, craft circles, study groups, neighborhood communities, and more.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            {["Book Clubs", "Running Groups", "Craft Circles", "Study Groups", "Neighborhoods", "Parent Groups", "Volunteer Orgs", "Game Nights"].map((useCase) => (
              <span
                key={useCase}
                className="rounded-full bg-amber-50 px-4 py-2 text-sm font-medium text-amber-800"
              >
                {useCase}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-amber-600 px-4 py-16">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="mb-4 text-3xl font-bold text-white">
            Ready to bring your group together?
          </h2>
          <p className="mb-8 text-amber-100">
            Create your circle in minutes. Free for groups under 50 members.
          </p>
          <Link
            href="/signup"
            className="inline-flex items-center rounded-lg bg-white px-6 py-3 text-base font-semibold text-amber-700 transition-colors hover:bg-amber-50"
          >
            Get Started Free
            <ArrowRight className="ml-2 h-5 w-5" />
          </Link>
        </div>
      </section>

      <Footer />
    </>
  );
}

interface FeatureCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
}

function FeatureCard({ icon, title, description }: FeatureCardProps) {
  return (
    <div className="text-center">
      <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-amber-100 text-amber-700">
        {icon}
      </div>
      <h3 className="mb-1 font-semibold text-gray-900">{title}</h3>
      <p className="text-sm text-gray-600">{description}</p>
    </div>
  );
}
