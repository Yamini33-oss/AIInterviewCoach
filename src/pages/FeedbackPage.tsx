import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowLeft, Download, RotateCcw, Share2 } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { Section } from '@/components/ui/Section';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { ScoreRing } from '@/components/feedback/ScoreRing';
import { SkillRadar } from '@/components/feedback/SkillRadar';
import { DimensionBars } from '@/components/feedback/DimensionBars';
import { StrengthImprovement } from '@/components/feedback/StrengthImprovement';
import { RecommendedCurriculum } from '@/components/feedback/RecommendedCurriculum';
import { SectionRibbons } from '@/components/art/Ribbons';
import { Footer } from '@/components/layout/Footer';
import { PageTransition } from '@/components/layout/PageTransition';
import { useInterview } from '@/lib/services/interviewContext';
import {
  overallScore as mockScore,
  dimensionScores as mockDimensions,
  strengths as mockStrengths,
  improvements as mockImprovements,
  recommendedModules as mockModules,
} from '@/lib/mock-data';
import type { Feedback } from '@/lib/services/types';

export function FeedbackPage() {
  const { feedback } = useInterview();

  const isLive = feedback !== null;
  const f: Feedback | null = feedback;

  const score = f?.overallScore ?? mockScore;
  const dimensions = f?.dimensions ?? mockDimensions;
  const strengths = f?.strengthCards ?? mockStrengths;
  const improvements = f?.improvementCards ?? mockImprovements;
  const modules = f?.recommendedModules ?? mockModules;
  const duration = f?.duration ?? '42 min';
  const questionCount = f?.questionCount ?? 18;
  const trackCount = f?.trackCount ?? 6;
  const summary = f?.summary ??
    'You finished in the Proficient band with notable strengths in transformer internals and evaluation literacy. Below is the full breakdown — plus a path forward.';

  const band =
    score >= 85 ? 'Expert' : score >= 65 ? 'Proficient' : score >= 40 ? 'Developing' : 'Emerging';

  return (
    <PageTransition>
      <div className="min-h-screen bg-cream pt-24 sm:pt-28">
        <Container size="wide" className="relative">
          {/* Top bar */}
          <div className="mb-10 flex items-center justify-between">
            <Link to="/candidates">
              <Button variant="ghost" size="sm" leftIcon={<ArrowLeft size={16} />}>
                Back to candidates
              </Button>
            </Link>
            <div className="flex items-center gap-2">
              <Button variant="ghost" size="sm" leftIcon={<Share2 size={15} />}>
                Share
              </Button>
              <Button variant="outline" size="sm" leftIcon={<Download size={15} />}>
                Download
              </Button>
              <Link to="/candidates">
                <Button variant="primary" size="sm" leftIcon={<RotateCcw size={15} />}>
                  Retake
                </Button>
              </Link>
            </div>
          </div>

          {/* Report header */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="relative overflow-hidden rounded-[2.5rem] border border-line bg-cream-50 p-8 shadow-soft sm:p-12"
          >
            <div className="pointer-events-none absolute -top-10 right-0 h-40 w-2/3 opacity-50">
              <SectionRibbons className="relative" />
            </div>

            <div className="relative grid items-center gap-10 lg:grid-cols-[auto_1fr]">
              <div className="flex justify-center">
                <ScoreRing score={score} />
              </div>
              <div className="flex flex-col gap-5">
                <Badge accent="violet">
                  {isLive ? 'Interview complete' : 'Sample report'}
                </Badge>
                <h1 className="font-serif text-4xl leading-[1.05] tracking-tight text-ink sm:text-5xl text-balance">
                  Your assessment report
                </h1>
                <p className="max-w-xl text-pretty text-lg leading-relaxed text-ink-muted">
                  {summary}
                </p>
                <div className="flex flex-wrap gap-6 pt-2">
                  <div>
                    <p className="text-xs uppercase tracking-wider text-ink-muted">Duration</p>
                    <p className="font-serif text-2xl text-ink">{duration}</p>
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-wider text-ink-muted">Questions</p>
                    <p className="font-serif text-2xl text-ink">{questionCount}</p>
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-wider text-ink-muted">Tracks</p>
                    <p className="font-serif text-2xl text-ink">{trackCount}</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </Container>

        {/* Charts */}
        <Section className="!pt-12">
          <Container size="wide">
            <div className="grid gap-6 lg:grid-cols-2">
              <SkillRadar dimensions={dimensions} />
              <DimensionBars dimensions={dimensions} />
            </div>
          </Container>
        </Section>

        {/* Strengths + improvements */}
        <Section className="!pt-0">
          <Container size="wide">
            <StrengthImprovement strengths={strengths} improvements={improvements} />
          </Container>
        </Section>

        {/* Recommended curriculum */}
        <Section className="!pt-0">
          <Container size="wide">
            <RecommendedCurriculum modules={modules} />
          </Container>
        </Section>

        <Footer />
      </div>
    </PageTransition>
  );
}
