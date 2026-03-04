import { CreateChallengeForm } from "@/features/challenges/create-challenge-form";

export default function CreateChallengePage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
          Create a Challenge
        </h1>
        <p className="mt-1 text-gray-500 dark:text-gray-400">
          Start a challenge and invite friends to join
        </p>
      </div>
      <CreateChallengeForm />
    </div>
  );
}
