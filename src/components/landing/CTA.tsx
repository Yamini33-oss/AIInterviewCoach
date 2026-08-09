import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { Section } from '@/components/ui/Section';
import { Button } from '@/components/ui/Button';
import { MiniRibbon } from '@/components/art/Ribbons';

export function CTA() {
  return (
    <Section className="relative">
      <Container size="wide">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="relative overflow-hidden rounded-[2.5rem] border border-line bg-ink px-8 py-20 text-center sm:px-16 lg:py-28"
        >
          {/* Ribbon accent */}
          <div className="pointer-events-none absolute -top-10 left-0 right-0 h-40 opacity-50">
            <MiniRibbon className="h-full w-full" />
          </div>
          <div className="pointer-events-none absolute -bottom-20 left-0 right-0 h-40 rotate-180 opacity-40">
            <MiniRibbon className="h-full w-full" />
          </div>

          <div className="relative flex flex-col items-center gap-7">
            <h2 className="max-w-3xl font-serif text-4xl leading-[1.05] tracking-tight text-cream sm:text-5xl lg:text-6xl text-balance">
              Step into the interview room.
            </h2>
            <p className="max-w-xl text-pretty text-lg leading-relaxed text-cream/70">
              No sign-up, no setup. Just a focused conversation that adapts to you — and a
              report waiting at the end.
            </p>
            <Link to="/candidates">
              <Button
                variant="secondary"
                size="lg"
                rightIcon={<ArrowRight size={18} />}
                className="mt-2"
              >
                Begin your interview
              </Button>
            </Link>
          </div>
        </motion.div>
      </Container>
    </Section>
  );
}
