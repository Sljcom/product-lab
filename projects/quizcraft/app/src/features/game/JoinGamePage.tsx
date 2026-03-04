import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { useGame } from "./useGame";
import PageLayout from "@/components/layout/PageLayout";
import Card from "@/components/ui/Card";
import Input from "@/components/ui/Input";
import Button from "@/components/ui/Button";

interface JoinFormData {
  code: string;
  displayName: string;
}

function JoinGamePage() {
  const { code: urlCode } = useParams<{ code: string }>();
  const navigate = useNavigate();
  const { joinGame } = useGame();
  const [error, setError] = useState<string | null>(null);
  const [joining, setJoining] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<JoinFormData>({
    defaultValues: {
      code: urlCode ?? "",
      displayName: "",
    },
  });

  async function onSubmit(data: JoinFormData) {
    setJoining(true);
    setError(null);
    try {
      const game = await joinGame(data.code, data.displayName);
      navigate(`/game/${game.id}/lobby`);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to join game");
      setJoining(false);
    }
  }

  return (
    <PageLayout>
      <div className="flex min-h-[80vh] items-center justify-center px-4">
        <Card variant="elevated" className="w-full max-w-md">
          <h1 className="mb-2 text-center text-2xl font-bold text-gray-900">
            Join a Game
          </h1>
          <p className="mb-6 text-center text-gray-500">
            Enter the game code and pick a display name
          </p>

          {error && (
            <div className="mb-4 rounded-lg bg-red-50 p-3 text-sm text-red-700">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
            <Input
              label="Game Code"
              placeholder="Enter 6-character code"
              maxLength={6}
              error={errors.code?.message}
              className="text-center font-mono text-2xl tracking-widest uppercase"
              {...register("code", {
                required: "Game code is required",
                minLength: { value: 6, message: "Code must be 6 characters" },
                maxLength: { value: 6, message: "Code must be 6 characters" },
              })}
            />
            <Input
              label="Display Name"
              placeholder="Your name"
              maxLength={30}
              error={errors.displayName?.message}
              {...register("displayName", {
                required: "Display name is required",
                maxLength: { value: 30, message: "Max 30 characters" },
              })}
            />
            <Button type="submit" loading={joining} className="mt-2 w-full">
              Join Game
            </Button>
          </form>
        </Card>
      </div>
    </PageLayout>
  );
}

export default JoinGamePage;
