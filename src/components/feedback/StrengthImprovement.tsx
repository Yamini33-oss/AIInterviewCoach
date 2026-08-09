import { motion } from 'framer-motion';
import { TrendingUp, TrendingDown } from 'lucide-react';
import type { StrengthCard, ImprovementCard } from '@/lib/services/types';
import { cn } from '@/lib/utils';

const accentMap = {
  violet: { bg: 'bg-violet-tint', text: 'text-violet', bar: 'bg-violet' },
  coral: { bg: 'bg-coral/10', text: 'text-coral', bar: 'bg-coral' },
  orange: { bg: 'bg-orange/10', text: 'text-orange', bar: 'bg-orange' },
  pink: { bg: 'bg-pink/10', text: 'text-pink', bar: 'bg-pink' },
};

type Card = StrengthCard | ImprovementCard;

function ScoreCard({
  item,
  type,
  index,
}: {
  item: Card;
  type: 'strength' | 'improvement';
  index: number;
}) {
  const a = accentMap[item.accent];
  const Icon = type === 'strength' ? TrendingUp : TrendingDown;
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.6, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
      className="group rounded-3xl border border-line bg-cream-50 p-6 shadow-soft transition-all duration-500 hover:-translate-y-1 hover:shadow-lift"
    >
      <div className="flex items-start justify-between">
        <span className={cn('grid h-11 w-11 place-items-center rounded-2xl', a.bg, a.text)}>
          <Icon size={20} />
        </span>
        <div className="text-right">
          <span className="font-serif text-3xl text-ink">{item.score}</span>
          <span className="text-sm text-ink-muted">/100</span>
        </div>
      </div>
      <h4 className="mt-5 font-serif text-xl tracking-tight text-ink">{item.title}</h4>
      <p className="mt-2 text-pretty text-sm leading-relaxed text-ink-muted">{item.detail}</p>
      <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-ink/[0.06]">
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: `${item.score}%` }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className={cn('h-full rounded-full', a.bar)}
        />
      </div>
    </motion.div>
  );
}

interface StrengthImprovementProps {
  strengths?: StrengthCard[];
  improvements?: ImprovementCard[];
}

export function StrengthImprovement({ strengths = [], improvements = [] }: StrengthImprovementProps) {
  return (
    <div className="flex flex-col gap-10">
      <div>
        <div className="mb-6 flex items-center gap-3">
          <span className="grid h-9 w-9 place-items-center rounded-full bg-violet-tint text-violet">
            <TrendingUp size={18} />
          </span>
          <h3 className="font-serif text-3xl tracking-tight text-ink">Your strengths</h3>
        </div>
        <div className="grid gap-5 md:grid-cols-3">
          {strengths.length > 0 ? (
            strengths.map((s, i) => (
              <ScoreCard key={s.id} item={s} type="strength" index={i} />
            ))
          ) : (
            <p className="text-sm text-ink-muted">No strengths data available.</p>
          )}
        </div>
      </div>

      <div>
        <div className="mb-6 flex items-center gap-3">
          <span className="grid h-9 w-9 place-items-center rounded-full bg-coral/10 text-coral">
            <TrendingDown size={18} />
          </span>
          <h3 className="font-serif text-3xl tracking-tight text-ink">Room to grow</h3>
        </div>
        <div className="grid gap-5 md:grid-cols-2">
          {improvements.length > 0 ? (
            improvements.map((imp, i) => (
              <ScoreCard key={imp.id} item={imp} type="improvement" index={i} />
            ))
          ) : (
            <p className="text-sm text-ink-muted">No improvement areas detected.</p>
          )}
        </div>
      </div>
    </div>
  );
}
