import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Play, Sparkles } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { HeroRibbons } from '@/components/art/Ribbons';

const stats = [
  { value: '6', label: 'Adaptive tracks' },
  { value: '24', label: 'Rubric dimensions' },
  { value: '∞', label: 'Difficulty levels' },
];

export function Hero() {
  return (
    <section className="relative min-h-screen overflow-hidden pt-28 sm:pt-32">
      <HeroRibbons />

      <Container size="wide" className="relative">
        <div className="flex flex-col items-center text-center">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <Badge accent="violet" className="mb-8">
              <Sparkles size={13} />
              Now in private beta
            </Badge>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-5xl font-serif text-[clamp(2.75rem,8vw,7rem)] leading-[0.95] tracking-[-0.02em] text-ink text-balance"
          >
            Adaptive technical
            <br />
            interviews for the
            <br />
            <span className="gradient-text">AI engineer.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="mt-8 max-w-2xl text-lg leading-relaxed text-ink-muted sm:text-xl text-pretty"
          >
            InterVue AI conducts focused, adaptive interviews that meet you where you are —
            then hands you an editorial report worthy of the work you put in.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="mt-10 flex flex-col items-center gap-3 sm:flex-row"
          >
            <Link to="/candidates">
              <Button variant="primary" size="lg" rightIcon={<ArrowRight size={18} />}>
                Start an interview
              </Button>
            </Link>
            <Link to="/feedback">
              <Button variant="outline" size="lg" leftIcon={<Play size={16} />}>
                See a sample report
              </Button>
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="mt-20 grid w-full max-w-2xl grid-cols-3 gap-6 border-t border-line pt-10"
          >
            {stats.map((s) => (
              <div key={s.label} className="flex flex-col items-center gap-1">
                <span className="font-serif text-4xl text-ink sm:text-5xl">{s.value}</span>
                <span className="text-xs font-medium uppercase tracking-wider text-ink-muted">
                  {s.label}
                </span>
              </div>
            ))}
          </motion.div>
        </div>
      </Container>

      {/* Bottom fade into cream */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-cream to-transparent" />
    </section>
  );
}
