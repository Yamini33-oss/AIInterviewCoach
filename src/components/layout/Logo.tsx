import { type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { Sparkles } from 'lucide-react';
import { cn } from '@/lib/utils';

interface LogoProps {
  className?: string;
  withWordmark?: boolean;
  size?: 'sm' | 'md' | 'lg';
}

const sizes = {
  sm: { box: 'h-8 w-8', icon: 16, text: 'text-lg' },
  md: { box: 'h-9 w-9', icon: 18, text: 'text-xl' },
  lg: { box: 'h-11 w-11', icon: 22, text: 'text-2xl' },
};

export function Logo({ className, withWordmark = true, size = 'md' }: LogoProps) {
  const s = sizes[size];
  return (
    <Link to="/" className={cn('flex items-center gap-2.5', className)}>
      <span
        className={cn(
          'relative grid place-items-center rounded-2xl bg-ink text-cream shadow-soft',
          s.box,
        )}
      >
        <Sparkles size={s.icon} strokeWidth={2.2} />
      </span>
      {withWordmark && (
        <span className={cn('font-serif tracking-tight text-ink', s.text)}>
          InterVue<span className="text-violet"> AI</span>
        </span>
      )}
    </Link>
  );
}

export function LogoMark({ className, children }: { className?: string; children?: ReactNode }) {
  return (
    <span
      className={cn(
        'relative grid place-items-center rounded-2xl bg-ink text-cream shadow-soft',
        className,
      )}
    >
      {children ?? <Sparkles size={18} strokeWidth={2.2} />}
    </span>
  );
}
