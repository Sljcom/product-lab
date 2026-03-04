import { Link } from "react-router-dom";
import { useAuth } from "@/features/auth/useAuth";
import PageLayout from "@/components/layout/PageLayout";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import Input from "@/components/ui/Input";
import { APP_NAME } from "@/lib/constants";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

function LandingPage() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [joinCode, setJoinCode] = useState("");

  const steps = [
    { icon: "🎯", title: "Pick a Topic", desc: "Enter any topic — AI generates the questions instantly" },
    { icon: "📲", title: "Share a Link", desc: "Players join with one click — no app, no account needed" },
    { icon: "🏆", title: "Play & Compete", desc: "Real-time trivia with live leaderboards and team scoring" },
  ];

  return (
    <PageLayout>
      <section className="relative overflow-hidden bg-gradient-to-b from-violet-50 to-white px-4 py-20 text-center">
        <div className="mx-auto max-w-3xl">
          <h1 className="mb-6 text-5xl font-extrabold tracking-tight text-gray-900 sm:text-6xl">
            Create live trivia{" "}
            <span className="bg-gradient-to-r from-violet-600 to-purple-600 bg-clip-text text-transparent">
              in seconds
            </span>
          </h1>
          <p className="mb-10 text-xl text-gray-600">
            AI-powered quiz generation. No accounts needed for players.
            Free to use. Works on any device.
          </p>
          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link to={user ? "/create" : "/signup"}>
              <Button size="lg">Create a Quiz — It&apos;s Free</Button>
            </Link>
            <div className="flex items-center gap-2">
              <Input
                placeholder="Game Code"
                maxLength={6}
                value={joinCode}
                onChange={(e) => setJoinCode(e.target.value.toUpperCase())}
                className="w-36 text-center font-mono text-lg tracking-widest uppercase"
              />
              <Button
                variant="secondary"
                size="lg"
                onClick={() => {
                  if (joinCode.length === 6) navigate(`/join/${joinCode}`);
                }}
                disabled={joinCode.length !== 6}
              >
                Join
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section className="px-4 py-20">
        <div className="mx-auto max-w-5xl">
          <h2 className="mb-12 text-center text-3xl font-bold text-gray-900">
            How It Works
          </h2>
          <div className="grid gap-8 md:grid-cols-3">
            {steps.map((step, i) => (
              <Card key={i} variant="elevated" className="text-center">
                <div className="mb-4 text-5xl">{step.icon}</div>
                <h3 className="mb-2 text-xl font-bold text-gray-900">
                  {step.title}
                </h3>
                <p className="text-gray-500">{step.desc}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-gray-50 px-4 py-20">
        <div className="mx-auto max-w-4xl">
          <h2 className="mb-12 text-center text-3xl font-bold text-gray-900">
            Why {APP_NAME}?
          </h2>
          <div className="grid gap-6 md:grid-cols-2">
            {[
              { title: "AI Question Generation", desc: "Enter a topic, get a full quiz in seconds. Edit any question or regenerate." },
              { title: "No App Download", desc: "Works in any browser. Players join via link — no signup required." },
              { title: "Free for Casual Use", desc: "Host unlimited games with up to 5 saved decks. Pro unlocks more." },
              { title: "Adult-Friendly Design", desc: "Clean, modern UI designed for all ages — not just classrooms." },
              { title: "Team & Individual Modes", desc: "Perfect for pub quizzes, corporate events, and friend groups." },
              { title: "Works on Any Device", desc: "Responsive design works on phones, tablets, and desktops." },
            ].map((feature, i) => (
              <div key={i} className="flex gap-4 rounded-xl bg-white p-5 shadow-sm">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-violet-100 text-violet-600 font-bold">
                  {i + 1}
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">{feature.title}</h3>
                  <p className="text-sm text-gray-500">{feature.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 py-20 text-center">
        <div className="mx-auto max-w-2xl">
          <h2 className="mb-4 text-3xl font-bold text-gray-900">
            Ready to Quiz?
          </h2>
          <p className="mb-8 text-lg text-gray-500">
            Create your first AI-powered trivia game in under a minute.
          </p>
          <Link to={user ? "/create" : "/signup"}>
            <Button size="lg">Get Started Free</Button>
          </Link>
        </div>
      </section>
    </PageLayout>
  );
}

export default LandingPage;
