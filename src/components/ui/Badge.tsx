'use client';

const VARIANTS: Record<string, string> = {
  green: 'bg-success/15 text-success',
  red: 'bg-danger/15 text-danger',
  yellow: 'bg-warning/15 text-warning',
  blue: 'bg-accent/15 text-accent',
  gray: 'bg-bg-tertiary text-text-dim',
};

export function Badge({
  children,
  variant = 'gray',
}: {
  children: React.ReactNode;
  variant?: 'green' | 'red' | 'yellow' | 'blue' | 'gray';
}) {
  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${VARIANTS[variant]}`}>
      {children}
    </span>
  );
}
