import { Hero } from '@/components/landing/Hero';
import { Features } from '@/components/landing/Features';
import { HowItWorks } from '@/components/landing/HowItWorks';
import { Curriculum } from '@/components/landing/Curriculum';
import { CTA } from '@/components/landing/CTA';
import { Footer } from '@/components/layout/Footer';
import { PageTransition } from '@/components/layout/PageTransition';

export function LandingPage() {
  return (
    <PageTransition>
      <main className="grain">
        <Hero />
        <Features />
        <HowItWorks />
        <Curriculum />
        <CTA />
      </main>
      <Footer />
    </PageTransition>
  );
}
