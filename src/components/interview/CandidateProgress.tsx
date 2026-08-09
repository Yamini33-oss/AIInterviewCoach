import { motion } from 'framer-motion';
import { Check, Lock } from 'lucide-react';
import { useInterview } from '@/lib/services/interviewContext';
import { cn } from '@/lib/utils';

interface ModuleInfo {
  id: string;
  label: string;
  status: 'done' | 'current' | 'upcoming';
  questionCount: number;
}

export function CandidateProgress() {
  const { progress, candidate, sessionId, plannedQuestions, currentPlannedQuestion } = useInterview();

  if (!progress || !candidate) {
    return (
      <div className="rounded-3xl border border-line bg-cream-50 p-6 shadow-soft">
        <p className="text-sm text-ink-muted">No active interview session.</p>
      </div>
    );
  }

  const { current, total, answeredCount } = progress;
  const pct = Math.round((answeredCount / total) * 100);
  const currentPlannedIndex = currentPlannedQuestion
    ? plannedQuestions.findIndex((q) => q.id === currentPlannedQuestion.id)
    : -1;

  const modules: ModuleInfo[] = plannedQuestions
    .slice(0, 5)
    .map((q, i) => {
      const isCurrent = i === currentPlannedIndex;
      const isDone = !isCurrent && i < currentPlannedIndex;
      return {
        id: `m${i}`,
        label: `Day ${q.day}: ${q.dayTitle.length > 20 ? q.dayTitle.slice(0, 20) + '...' : q.dayTitle}`,
        status: isDone ? 'done' : isCurrent ? 'current' : 'upcoming',
        questionCount: 1,
      };
    });

  const currentModule = modules.find((m) => m.status === 'current');

  return (
    <div className="rounded-3xl border border-line bg-cream-50 p-6 shadow-soft">
      <div className="flex items-center justify-between">
        <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-ink-muted">
          Candidate progress
        </h3>
        <span className="font-serif text-2xl text-ink">{pct}%</span>
      </div>

      <div className="mt-4 h-2 overflow-hidden rounded-full bg-ink/[0.06]">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${pct}%` }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="h-full rounded-full bg-gradient-to-r from-violet via-pink to-orange"
        />
      </div>

      <p className="mt-3 text-xs text-ink-muted">
        {answeredCount} of {total} questions answered
      </p>

      <div className="mt-6 flex flex-col gap-2.5">
        {modules.map((mod) => (
          <div
            key={mod.id}
            className={cn(
              'flex items-center justify-between rounded-2xl border px-4 py-3 transition-colors',
              mod.status === 'current'
                ? 'border-violet/30 bg-violet-tint/50'
                : 'border-line bg-cream-100/50',
            )}
          >
            <div className="flex items-center gap-3">
              <span
                className={cn(
                  'grid h-7 w-7 place-items-center rounded-full text-xs font-semibold',
                  mod.status === 'done' && 'bg-violet text-white',
                  mod.status === 'current' && 'bg-ink text-cream',
                  mod.status === 'upcoming' && 'bg-ink/[0.06] text-ink-muted',
                )}
              >
                {mod.status === 'done' ? (
                  <Check size={14} strokeWidth={3} />
                ) : mod.status === 'upcoming' ? (
                  <Lock size={12} />
                ) : (
                  mod.label.charAt(0)
                )}
              </span>
              <span
                className={cn(
                  'text-sm font-medium',
                  mod.status === 'upcoming' ? 'text-ink-muted' : 'text-ink',
                )}
              >
                {mod.label}
              </span>
            </div>
            <span className="text-xs text-ink-muted">{mod.questionCount} Qs</span>
          </div>
        ))}
      </div>

      {currentModule && (
        <div className="mt-5 rounded-2xl bg-ink p-4 text-cream">
          <p className="text-xs uppercase tracking-wider text-cream/50">Current module</p>
          <p className="mt-1 font-serif text-xl">{currentModule.label}</p>
        </div>
      )}
    </div>
  );
}
