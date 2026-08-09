import { motion } from 'framer-motion';
import { Check } from 'lucide-react';
import { useInterview } from '@/lib/services/interviewContext';
import { cn } from '@/lib/utils';

interface TimelineNode {
  id: string;
  label: string;
  state: 'complete' | 'active' | 'pending';
}

export function JourneyTimeline() {
  const { progress, plannedQuestions, currentPlannedQuestion } = useInterview();

  if (!progress || plannedQuestions.length === 0) {
    return (
      <div className="rounded-3xl border border-line bg-cream-50 p-6 shadow-soft">
        <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-ink-muted">
          Journey timeline
        </h3>
        <p className="mt-4 text-sm text-ink-muted">Start an interview to see your journey.</p>
      </div>
    );
  }

  const { current, total } = progress;
  const currentPlannedIndex = currentPlannedQuestion
    ? plannedQuestions.findIndex((q) => q.id === currentPlannedQuestion.id)
    : -1;

  const timeline: TimelineNode[] = plannedQuestions.slice(0, 6).map((q, i) => {
    const state: TimelineNode['state'] =
      i < currentPlannedIndex ? 'complete' : i === currentPlannedIndex ? 'active' : 'pending';
    return {
      id: `t${i}`,
      label: `Day ${q.day}: ${q.dayTitle.length > 22 ? q.dayTitle.slice(0, 22) + '...' : q.dayTitle}`,
      state,
    };
  });

  if (timeline.length === 0) {
    return null;
  }

  return (
    <div className="rounded-3xl border border-line bg-cream-50 p-6 shadow-soft">
      <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-ink-muted">
        Journey timeline
      </h3>

      <div className="mt-6 flex flex-col gap-0">
        {timeline.map((node, i) => (
          <div key={node.id} className="flex gap-4">
            <div className="flex flex-col items-center">
              <motion.span
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ duration: 0.4, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
                className={cn(
                  'grid h-9 w-9 place-items-center rounded-full border-2 text-xs font-semibold',
                  node.state === 'complete' && 'border-violet bg-violet text-white',
                  node.state === 'active' && 'border-ink bg-cream text-ink shadow-lift',
                  node.state === 'pending' && 'border-line bg-cream-100 text-ink-muted',
                )}
              >
                {node.state === 'complete' ? <Check size={14} strokeWidth={3} /> : i + 1}
              </motion.span>
              {i < timeline.length - 1 && (
                <span
                  className={cn(
                    'my-1 w-0.5 flex-1',
                    node.state === 'complete' ? 'bg-violet' : 'bg-line',
                  )}
                  style={{ minHeight: 28 }}
                />
              )}
            </div>

            <div className="pb-5 pt-1.5">
              <p
                className={cn(
                  'text-sm font-medium',
                  node.state === 'pending' ? 'text-ink-muted' : 'text-ink',
                )}
              >
                {node.label}
              </p>
              {node.state === 'active' && (
                <p className="mt-0.5 text-xs text-violet">In progress</p>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
