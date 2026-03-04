import { Outlet } from "react-router-dom";
import NavBar from "./NavBar";
import MiniPlayer from "./MiniPlayer";
import { useMixerStore } from "@/stores/useMixerStore";

function AppLayout() {
  const { activeSounds } = useMixerStore();
  const hasMiniPlayer = Object.keys(activeSounds).length > 0;

  return (
    <div className="flex min-h-screen flex-col bg-shelf-950">
      <NavBar />
      <main className={`flex-1 ${hasMiniPlayer ? "pb-14" : ""}`}>
        <Outlet />
      </main>
      <MiniPlayer />
    </div>
  );
}

export default AppLayout;
