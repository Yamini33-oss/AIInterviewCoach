import { type ReactNode } from 'react';
import { cn } from '@/lib/utils';

type Accent = 'violet' | 'coral' | 'orange' | 'pink' | 'neutral';

interface BadgeProps {
  children: ReactNode;
  accent?: Accent;
  className?: string;
}

const accents: Record<Accent, string> = {
  violet: 'bg-violet-tint text-violet',
  coral: 'bg-coral/10 text-coral',
  orange: 'bg-orange/10 text-orange',
  pink: 'bg-pink/10 text-pink',
  neutral: 'bg-ink/5 text-ink-muted',
};

export function Badge({ children, accent = 'neutral', className }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium tracking-wide',
        accents[accent],
        className,
      )}
    >
      {children}
    </span>
  );
}
