import { motion } from 'framer-motion';
import { Container } from '@/components/ui/Container';
import { Section, SectionHeading } from '@/components/ui/Section';
import { Card } from '@/components/ui/Card';
import { features } from '@/lib/mock-data';
import { cn } from '@/lib/utils';

const accentMap = {
  violet: 'text-violet bg-violet-tint',
  coral: 'text-coral bg-coral/10',
  orange: 'text-orange bg-orange/10',
  pink: 'text-pink bg-pink/10',
};

export function Features() {
  return (
    <Section id="features">
      <Container size="wide">
        <SectionHeading
          eyebrow="Why InterVue AI"
          title={
            <>
              An interview that <span className="gradient-text-warm">listens back.</span>
            </>
          }
          description="Most assessment tools grade you and move on. InterVue AI adapts in real time, then hands you a report you will actually want to read."
          className="mb-16"
        />

        <div className="grid gap-6 md:grid-cols-2">
          {features.map((feature, i) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={feature.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.6, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
              >
                <Card interactive className="group h-full p-8">
                  <div className="flex items-start gap-5">
                    <span
                      className={cn(
                        'grid h-12 w-12 shrink-0 place-items-center rounded-2xl transition-transform duration-500 group-hover:scale-110',
                        accentMap[feature.accent],
                      )}
                    >
                      <Icon size={22} strokeWidth={2} />
                    </span>
                    <div className="flex flex-col gap-3">
                      <h3 className="font-serif text-2xl tracking-tight text-ink">
                        {feature.title}
                      </h3>
                      <p className="text-pretty text-[15px] leading-relaxed text-ink-muted">
                        {feature.description}
                      </p>
                    </div>
                  </div>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </Container>
    </Section>
  );
}
