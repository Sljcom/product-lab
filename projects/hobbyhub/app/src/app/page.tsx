import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";

const HOBBY_EXAMPLES = [
  { emoji: "🏓", name: "Pickleball" },
  { emoji: "📚", name: "Book Clubs" },
  { emoji: "🏃", name: "Running" },
  { emoji: "🎲", name: "Board Games" },
  { emoji: "🌱", name: "Gardening" },
  { emoji: "📷", name: "Photography" },
  { emoji: "🚴", name: "Cycling" },
  { emoji: "🧶", name: "Knitting" },
  { emoji: "🎸", name: "Music" },
  { emoji: "🧘", name: "Yoga" },
];

const FEATURES = [
  {
    title: "Recurring Events",
    description:
      "Set up weekly, biweekly, or monthly events once — they repeat automatically with individual RSVPs.",
    icon: "📅",
  },
  {
    title: "Easy RSVPs",
    description:
      "Members tap Going, Maybe, or Can't Make It. See who's coming at a glance. Waitlist when full.",
    icon: "✅",
  },
  {
    title: "Shareable Links",
    description:
      "Every group gets a clean link. Text it to your group chat — members join in seconds.",
    icon: "🔗",
  },
  {
    title: "Member Management",
    description:
      "See all your members, promote co-organizers, and keep your community organized.",
    icon: "👥",
  },
  {
    title: "SEO-Ready Pages",
    description:
      "Your group page shows up in Google. New members find you when searching for local hobbies.",
    icon: "🔍",
  },
  {
    title: "Free. Really.",
    description:
      "No paywall for organizers. No hidden fees. Create unlimited groups and events.",
    icon: "💰",
  },
];

export default function HomePage() {
  return (
    <div>
      {/* Hero */}
      <section className="bg-gradient-to-b from-blue-50 to-white px-4 py-20 text-center sm:py-28">
        <div className="mx-auto max-w-3xl">
          <Badge variant="info">Free for organizers</Badge>
          <h1 className="mt-4 text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl lg:text-6xl">
            Organize your hobby group
            <span className="text-blue-600"> for free</span>
          </h1>
          <p className="mx-auto mt-6 max-w-xl text-lg text-gray-600">
            Create recurring events, manage RSVPs, and grow your community. Built
            for pickleball leagues, book clubs, running groups, and every hobby in
            between.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link href="/groups/new">
              <Button size="lg">Create a Group — It&apos;s Free</Button>
            </Link>
            <Link href="/groups">
              <Button variant="outline" size="lg">
                Browse Groups
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Hobby Tags */}
      <section className="border-b border-gray-100 px-4 py-8">
        <div className="mx-auto flex max-w-4xl flex-wrap items-center justify-center gap-3">
          {HOBBY_EXAMPLES.map((hobby) => (
            <span
              key={hobby.name}
              className="rounded-full bg-gray-100 px-4 py-2 text-sm font-medium text-gray-700"
            >
              {hobby.emoji} {hobby.name}
            </span>
          ))}
          <span className="rounded-full bg-gray-100 px-4 py-2 text-sm font-medium text-gray-500">
            + more
          </span>
        </div>
      </section>

      {/* Features */}
      <section className="px-4 py-20">
        <div className="mx-auto max-w-6xl">
          <div className="text-center">
            <h2 className="text-3xl font-bold text-gray-900">
              Everything your group needs
            </h2>
            <p className="mt-3 text-lg text-gray-600">
              No more texting + spreadsheets. No more paying Meetup $23/month.
            </p>
          </div>
          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {FEATURES.map((feature) => (
              <div key={feature.title} className="rounded-xl border border-gray-200 p-6">
                <span className="text-3xl">{feature.icon}</span>
                <h3 className="mt-3 text-lg font-semibold text-gray-900">
                  {feature.title}
                </h3>
                <p className="mt-2 text-sm text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-blue-600 px-4 py-16 text-center">
        <div className="mx-auto max-w-2xl">
          <h2 className="text-3xl font-bold text-white">
            Ready to organize your group?
          </h2>
          <p className="mt-3 text-lg text-blue-100">
            Takes less than 2 minutes. Free forever for organizers.
          </p>
          <div className="mt-8">
            <Link href="/groups/new">
              <Button
                size="lg"
                className="bg-white text-blue-600 hover:bg-blue-50"
              >
                Create Your Group
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
