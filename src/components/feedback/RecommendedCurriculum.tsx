import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Clock } from 'lucide-react';
import type { RecommendedModule } from '@/lib/services/types';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { cn } from '@/lib/utils';

const accentMap = {
  violet: 'text-violet bg-violet-tint',
  coral: 'text-coral bg-coral/10',
  orange: 'text-orange bg-orange/10',
  pink: 'text-pink bg-pink/10',
};

interface RecommendedCurriculumProps {
  modules?: RecommendedModule[];
}

export function RecommendedCurriculum({ modules = [] }: RecommendedCurriculumProps) {
  return (
    <div className="rounded-3xl border border-line bg-cream-50 p-8 shadow-soft">
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h3 className="font-serif text-3xl tracking-tight text-ink">Your recommended path</h3>
          <p className="mt-2 text-pretty text-sm text-ink-muted">
            Curated from your report — modules that target your gaps and reinforce your edge.
          </p>
        </div>
        <Badge accent="violet">Personalized</Badge>
      </div>

      <div className="flex flex-col gap-4">
        {modules.length > 0 ? (
          modules.map((mod, i) => (
            <motion.div
              key={mod.id}
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.6, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="group flex flex-col gap-4 rounded-2xl border border-line bg-cream-100/40 p-5 transition-all duration-500 hover:border-violet/30 hover:bg-cream-100 sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="flex items-center gap-4">
                <span
                  className={cn(
                    'grid h-11 w-11 shrink-0 place-items-center rounded-2xl font-serif text-lg',
                    accentMap[mod.accent],
                  )}
                >
                  {i + 1}
                </span>
                <div>
                  <h4 className="font-serif text-xl tracking-tight text-ink">{mod.title}</h4>
                  <p className="mt-0.5 text-pretty text-sm text-ink-muted">{mod.reason}</p>
                </div>
              </div>
              <div className="flex items-center gap-4 pl-15 sm:pl-0">
                <div className="flex items-center gap-1.5 text-xs text-ink-muted">
                  <Clock size={13} />
                  {mod.duration}
                </div>
                <Badge accent="neutral">{mod.level}</Badge>
                <Link to="/candidates" className="shrink-0">
                  <Button variant="ghost" size="sm" rightIcon={<ArrowRight size={15} />}>
                    Start
                  </Button>
                </Link>
              </div>
            </motion.div>
          ))
        ) : (
          <p className="text-sm text-ink-muted">No recommendations available.</p>
        )}
      </div>
    </div>
  );
}
