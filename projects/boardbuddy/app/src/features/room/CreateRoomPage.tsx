import { useNavigate } from "react-router-dom";
import { useRoom } from "@/hooks/useRoom";
import { useRoomStore } from "@/stores/useRoomStore";
import PageContainer from "@/components/layout/PageContainer";
import RoomSetupForm from "./RoomSetupForm";
import type { CreateRoomInput } from "@/schemas/roomSchema";

function CreateRoomPage() {
  const navigate = useNavigate();
  const { createRoom } = useRoom();
  const { isLoading, error } = useRoomStore();

  async function handleCreate(data: CreateRoomInput) {
    const room = await createRoom(data);
    if (room) {
      navigate(`/room/${room.code}/lobby`);
    }
  }

  return (
    <PageContainer narrow>
      <h1 className="mb-2 text-2xl font-bold text-slate-900">
        Create a Game Room
      </h1>
      <p className="mb-8 text-slate-500">
        Set up your game and invite players to join
      </p>

      {error && (
        <div className="mb-4 rounded-xl bg-red-50 p-3 text-sm text-red-600">
          {error}
        </div>
      )}

      <RoomSetupForm onSubmit={handleCreate} isLoading={isLoading} />
    </PageContainer>
  );
}

export default CreateRoomPage;
