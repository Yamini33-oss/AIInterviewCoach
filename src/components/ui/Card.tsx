import { type HTMLAttributes, type ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  interactive?: boolean;
}

export function Card({ children, className, interactive = false, ...props }: CardProps) {
  return (
    <div
      className={cn(
        'rounded-3xl border border-line bg-cream-50 shadow-soft',
        interactive &&
          'transition-all duration-500 hover:shadow-lift hover:-translate-y-1 hover:border-line-strong',
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}
