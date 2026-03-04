interface PlayerStatsCardProps {
  label: string;
  value: string | number;
  icon: string;
}

function PlayerStatsCard({ label, value, icon }: PlayerStatsCardProps) {
  return (
    <div className="flex flex-col items-center rounded-2xl border border-slate-200 bg-white p-4">
      <span className="mb-2 text-2xl">{icon}</span>
      <span className="text-2xl font-black text-slate-900">{value}</span>
      <span className="text-sm text-slate-500">{label}</span>
    </div>
  );
}

export default PlayerStatsCard;
