import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Home } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { Button } from '@/components/ui/Button';
import { HeroRibbons } from '@/components/art/Ribbons';
import { PageTransition } from '@/components/layout/PageTransition';

export function NotFoundPage() {
  return (
    <PageTransition>
      <section className="relative grid min-h-screen place-items-center overflow-hidden">
        <HeroRibbons />

        <Container size="narrow" className="relative text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="font-serif text-[clamp(6rem,18vw,12rem)] leading-none tracking-tighter text-ink"
          >
            4<span className="gradient-text">0</span>4
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 max-w-md text-pretty text-lg leading-relaxed text-ink-muted"
          >
            This page wandered off the curriculum. Let us guide you back to something useful.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row"
          >
            <Link to="/">
              <Button variant="primary" size="lg" leftIcon={<Home size={18} />}>
                Back home
              </Button>
            </Link>
            <Link to="/candidates">
              <Button variant="outline" size="lg" rightIcon={<ArrowRight size={18} />}>
                Start an interview
              </Button>
            </Link>
          </motion.div>
        </Container>
      </section>
    </PageTransition>
  );
}
