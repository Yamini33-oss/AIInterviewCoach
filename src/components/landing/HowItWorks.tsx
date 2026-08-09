import { motion } from 'framer-motion';
import { Container } from '@/components/ui/Container';
import { Section, SectionHeading } from '@/components/ui/Section';
import { howItWorks } from '@/lib/mock-data';
import { SectionRibbons } from '@/components/art/Ribbons';

export function HowItWorks() {
  return (
    <Section id="how-it-works" className="relative overflow-hidden">
      <SectionRibbons />

      <Container size="wide" className="relative">
        <SectionHeading
          eyebrow="The flow"
          title={
            <>
              Four steps, <span className="gradient-text">zero friction.</span>
            </>
          }
          description="From track selection to a finished report, the whole experience is designed to feel calm, focused, and a little bit magical."
          className="mb-16"
        />

        <div className="grid gap-6 lg:grid-cols-4">
          {howItWorks.map((step, i) => (
            <motion.div
              key={step.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.6, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="group relative flex flex-col gap-5 rounded-3xl border border-line bg-cream-50/80 p-7 backdrop-blur-sm transition-all duration-500 hover:border-violet/30 hover:bg-cream-50"
            >
              <span className="font-serif text-5xl leading-none text-violet/20 transition-colors duration-500 group-hover:text-violet/40">
                {step.index}
              </span>
              <h3 className="font-serif text-2xl tracking-tight text-ink">{step.title}</h3>
              <p className="text-pretty text-sm leading-relaxed text-ink-muted">
                {step.description}
              </p>

              {i < howItWorks.length - 1 && (
                <span className="absolute -right-3 top-1/2 hidden h-px w-6 bg-line-strong lg:block" />
              )}
            </motion.div>
          ))}
        </div>
      </Container>
    </Section>
  );
}
