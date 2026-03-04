import { useState } from 'react';
import { motion } from 'framer-motion';
import { Plus, Users, Hash } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Input } from '@/components/ui/Input';
import { Modal } from '@/components/ui/Modal';
import { EmptyClub } from '@/components/illustrations/EmptyClub';
import { useUserStore } from '@/stores/userStore';

export function ClubHubPage() {
  const { username } = useUserStore();
  const [createOpen, setCreateOpen] = useState(false);
  const [joinOpen, setJoinOpen] = useState(false);
  const [clubName, setClubName] = useState('');
  const [clubDesc, setClubDesc] = useState('');
  const [inviteCode, setInviteCode] = useState('');

  // Demo clubs — in production: TanStack Query fetch
  const myClubs: Array<{ id: string; name: string; memberCount: number; weeklyWPM: number }> = [];

  if (!username) {
    return (
      <div className="max-w-md mx-auto text-center py-16 space-y-4">
        <Users size={40} className="mx-auto text-fog" />
        <h2 className="font-heading font-bold text-xl text-cloud">Sign in to join clubs</h2>
        <p className="text-sm text-fog font-sans">
          Create or join clubs to compete with friends and colleagues.
        </p>
        <a href="/auth/signin">
          <Button>Sign In</Button>
        </a>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-2xl mx-auto space-y-6"
    >
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-heading font-bold text-2xl text-cloud">Your Clubs</h1>
          <p className="text-sm text-fog font-sans mt-1">Race with friends and track weekly rankings</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" onClick={() => setJoinOpen(true)}>
            <Hash size={14} className="mr-1.5" />
            Join
          </Button>
          <Button size="sm" onClick={() => setCreateOpen(true)}>
            <Plus size={14} className="mr-1.5" />
            Create
          </Button>
        </div>
      </div>

      {myClubs.length === 0 ? (
        <Card className="flex flex-col items-center py-10 space-y-4">
          <EmptyClub />
          <div className="text-center space-y-2">
            <p className="font-heading font-semibold text-cloud">No clubs yet</p>
            <p className="text-sm text-fog font-sans max-w-xs">
              Create a club for your team or Discord server, or join one with an invite code.
            </p>
          </div>
          <div className="flex gap-3">
            <Button variant="outline" size="sm" onClick={() => setJoinOpen(true)}>Join with Code</Button>
            <Button size="sm" onClick={() => setCreateOpen(true)}>Create Club</Button>
          </div>
        </Card>
      ) : (
        <div className="space-y-3">
          {myClubs.map((club) => (
            <Card key={club.id} hover className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-lg bg-slate flex items-center justify-center border border-mist">
                <Users size={18} className="text-fog" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-heading font-semibold text-cloud truncate">{club.name}</p>
                <p className="text-xs text-fog font-sans">{club.memberCount} members</p>
              </div>
              <div className="text-right">
                <p className="text-sm font-heading font-bold text-race-gold">{club.weeklyWPM}</p>
                <p className="text-xs text-fog font-sans">avg WPM</p>
              </div>
            </Card>
          ))}
        </div>
      )}

      {/* Create club modal */}
      <Modal isOpen={createOpen} onClose={() => setCreateOpen(false)} title="Create a Club">
        <div className="space-y-4">
          <Input
            label="Club Name"
            placeholder="e.g. Keyboard Warriors"
            value={clubName}
            onChange={(e) => setClubName(e.target.value)}
          />
          <Input
            label="Description (optional)"
            placeholder="What's this club about?"
            value={clubDesc}
            onChange={(e) => setClubDesc(e.target.value)}
          />
          <Button className="w-full" disabled={!clubName.trim()}>
            Create Club
          </Button>
          <p className="text-xs text-fog font-sans text-center">
            You'll get a shareable invite link after creation.
          </p>
        </div>
      </Modal>

      {/* Join club modal */}
      <Modal isOpen={joinOpen} onClose={() => setJoinOpen(false)} title="Join a Club">
        <div className="space-y-4">
          <Input
            label="Invite Code"
            placeholder="e.g. ABC123"
            value={inviteCode}
            onChange={(e) => setInviteCode(e.target.value.toUpperCase())}
          />
          <Button className="w-full" disabled={!inviteCode.trim()}>
            Join Club
          </Button>
        </div>
      </Modal>
    </motion.div>
  );
}
