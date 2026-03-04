import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRoom } from "@/hooks/useRoom";
import { useRoomStore } from "@/stores/useRoomStore";
import { joinRoomSchema, type JoinRoomInput } from "@/schemas/playerSchema";
import { PLAYER_COLORS } from "@/lib/constants";
import PageContainer from "@/components/layout/PageContainer";
import Input from "@/components/ui/Input";
import Button from "@/components/ui/Button";
import clsx from "clsx";

function JoinRoomPage() {
  const { code: paramCode } = useParams<{ code: string }>();
  const navigate = useNavigate();
  const { joinRoom } = useRoom();
  const { isLoading, error } = useRoomStore();
  const [roomCode, setRoomCode] = useState(paramCode ?? "");
  const [selectedColor, setSelectedColor] = useState(PLAYER_COLORS[0]!);

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<JoinRoomInput>({
    resolver: zodResolver(joinRoomSchema),
    defaultValues: {
      color: PLAYER_COLORS[0],
    },
  });

  function handleColorSelect(color: string) {
    setSelectedColor(color);
    setValue("color", color);
  }

  async function onSubmit(data: JoinRoomInput) {
    const code = roomCode.trim().toUpperCase();
    if (!code) return;

    const room = await joinRoom(code, data.display_name, data.color);
    if (room) {
      if (room.status === "lobby") {
        navigate(`/room/${room.code}/lobby`);
      } else {
        navigate(`/room/${room.code}`);
      }
    }
  }

  return (
    <PageContainer narrow>
      <h1 className="mb-2 text-2xl font-bold text-slate-900">Join a Room</h1>
      <p className="mb-8 text-slate-500">
        Enter the room code and pick your name
      </p>

      {error && (
        <div className="mb-4 rounded-xl bg-red-50 p-3 text-sm text-red-600">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6" noValidate>
        <div className="flex flex-col gap-1.5">
          <label className="text-sm font-medium text-slate-700">
            Room Code
          </label>
          <input
            type="text"
            value={roomCode}
            onChange={(e) => setRoomCode(e.target.value.toUpperCase())}
            placeholder="e.g., CATAN-7821"
            className="rounded-xl border-2 border-slate-200 bg-white px-4 py-2.5 text-base font-mono tracking-wider text-slate-900 uppercase placeholder:text-slate-400 transition-colors focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
          />
        </div>

        <Input
          label="Your Name"
          placeholder="Your display name"
          error={errors.display_name?.message}
          {...register("display_name")}
        />

        <div className="flex flex-col gap-1.5">
          <label className="text-sm font-medium text-slate-700">
            Your Color
          </label>
          <div className="flex flex-wrap gap-2">
            {PLAYER_COLORS.map((color) => (
              <button
                key={color}
                type="button"
                onClick={() => handleColorSelect(color)}
                className={clsx(
                  "h-8 w-8 rounded-full transition-all",
                  selectedColor === color
                    ? "ring-2 ring-offset-2 ring-indigo-500 scale-110"
                    : "hover:scale-105"
                )}
                style={{ backgroundColor: color }}
                aria-label={`Select color ${color}`}
              />
            ))}
          </div>
        </div>

        <input type="hidden" {...register("color")} value={selectedColor} />

        <Button type="submit" fullWidth size="lg" disabled={isLoading || !roomCode.trim()}>
          {isLoading ? "Joining..." : "Join Game"}
        </Button>
      </form>
    </PageContainer>
  );
}

export default JoinRoomPage;
