import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Clock } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { Section, SectionHeading } from '@/components/ui/Section';
import { Badge } from '@/components/ui/Badge';
import { curriculum } from '@/lib/mock-data';
import { cn } from '@/lib/utils';

const accentBg = {
  violet: 'bg-violet-tint text-violet',
  coral: 'bg-coral/10 text-coral',
  orange: 'bg-orange/10 text-orange',
  pink: 'bg-pink/10 text-pink',
};

const levelAccent: Record<string, 'violet' | 'coral' | 'orange' | 'pink'> = {
  Foundations: 'orange',
  Intermediate: 'violet',
  Advanced: 'coral',
};

export function Curriculum() {
  return (
    <Section id="curriculum" className="relative">
      <Container size="wide">
        <div className="mb-16 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            eyebrow="Curriculum"
            title={
              <>
                Six tracks.
                <br />
                <span className="gradient-text-warm">One complete picture.</span>
              </>
            }
            className="max-w-xl"
          />
          <Link to="/candidates" className="shrink-0">
            <span className="group inline-flex items-center gap-2 text-sm font-medium text-violet transition-colors hover:text-violet-soft">
              Explore all tracks
              <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
            </span>
          </Link>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {curriculum.map((mod, i) => {
            const Icon = mod.icon;
            return (
              <motion.div
                key={mod.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.6, delay: i * 0.06, ease: [0.22, 1, 0.36, 1] }}
                className="group relative flex flex-col gap-5 overflow-hidden rounded-3xl border border-line bg-cream-50 p-7 shadow-soft transition-all duration-500 hover:-translate-y-1 hover:shadow-lift"
              >
                <div className="flex items-start justify-between">
                  <span
                    className={cn(
                      'grid h-12 w-12 place-items-center rounded-2xl transition-transform duration-500 group-hover:scale-110',
                      accentBg[mod.accent],
                    )}
                  >
                    <Icon size={22} strokeWidth={2} />
                  </span>
                  <Badge accent={levelAccent[mod.level]}>{mod.level}</Badge>
                </div>

                <div className="flex flex-col gap-3">
                  <h3 className="font-serif text-2xl tracking-tight text-ink">{mod.title}</h3>
                  <div className="flex items-center gap-1.5 text-xs font-medium text-ink-muted">
                    <Clock size={13} />
                    {mod.duration}
                  </div>
                </div>

                <div className="flex flex-wrap gap-2">
                  {mod.topics.map((topic) => (
                    <span
                      key={topic}
                      className="rounded-full bg-ink/[0.04] px-3 py-1 text-xs text-ink-soft"
                    >
                      {topic}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </Container>
    </Section>
  );
}
