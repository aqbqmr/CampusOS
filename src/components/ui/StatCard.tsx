'use client';

export function StatCard({
  label,
  value,
  icon,
  color = 'text-accent',
}: {
  label: string;
  value: string | number;
  icon: React.ReactNode;
  color?: string;
}) {
  return (
    <div className="bg-bg-secondary border border-border rounded-xl p-5 flex items-center gap-4">
      <div className={`w-12 h-12 rounded-lg bg-bg-tertiary flex items-center justify-center ${color}`}>
        {icon}
      </div>
      <div>
        <p className="text-2xl font-bold text-text">{value}</p>
        <p className="text-sm text-text-dim">{label}</p>
      </div>
    </div>
  );
}
