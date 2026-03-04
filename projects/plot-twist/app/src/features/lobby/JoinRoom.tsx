import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { LogIn } from "lucide-react";
import Button from "@/components/Button";
import Input from "@/components/Input";
import Card from "@/components/Card";
import { useGameStore } from "@/store/gameStore";

function JoinRoom() {
  const navigate = useNavigate();
  const joinRoom = useGameStore((s) => s.joinRoom);
  const setPlayerName = useGameStore((s) => s.setPlayerName);

  const [code, setCode] = useState("");
  const [name, setName] = useState("");

  const handleJoin = () => {
    if (!code.trim() || !name.trim()) return;
    setPlayerName(name.trim());
    joinRoom(code.trim().toUpperCase(), name.trim());
    navigate(`/room/${code.trim().toUpperCase()}`);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: 0.1 }}
    >
      <Card className="p-6 space-y-5">
        <h2 className="font-heading text-xl font-bold flex items-center gap-2">
          <LogIn className="size-5 text-pink-500" />
          Join a Room
        </h2>

        <Input
          label="Room Code"
          placeholder="ABCD"
          maxLength={4}
          value={code}
          onChange={(e) => setCode(e.target.value.toUpperCase())}
          className="font-mono text-center text-2xl tracking-[0.3em] uppercase"
        />

        <Input
          label="Your Name"
          placeholder="Enter your display name"
          maxLength={20}
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <Button
          variant="secondary"
          size="lg"
          className="w-full"
          onClick={handleJoin}
          disabled={code.length < 4 || !name.trim()}
        >
          Join Room
        </Button>
      </Card>
    </motion.div>
  );
}

export default JoinRoom;
