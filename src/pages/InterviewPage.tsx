import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowLeft, Sparkles } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { CandidateProgress } from '@/components/interview/CandidateProgress';
import { JourneyTimeline } from '@/components/interview/JourneyTimeline';
import { QuestionPanel } from '@/components/interview/QuestionPanel';
import { MiniRibbon } from '@/components/art/Ribbons';
import { PageTransition } from '@/components/layout/PageTransition';
import { useInterview } from '@/lib/services/interviewContext';

export function InterviewPage() {
  const navigate = useNavigate();
  const { candidate, sessionId, status } = useInterview();

  useEffect(() => {
    if (!candidate) {
      navigate('/candidates');
    }
  }, [candidate, navigate]);

  useEffect(() => {
    if (status === 'completed') {
      navigate('/feedback');
    }
  }, [status, navigate]);

  if (!candidate) {
    return (
      <PageTransition>
        <div className="grid min-h-screen place-items-center bg-cream pt-24">
          <p className="text-ink-muted">Redirecting to candidate selection...</p>
        </div>
      </PageTransition>
    );
  }

  return (
    <PageTransition>
      <div className="min-h-screen bg-cream pt-24 sm:pt-28">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-64 overflow-hidden opacity-40">
          <MiniRibbon className="h-full w-full" />
        </div>

        <Container size="wide" className="relative">
          <div className="mb-8 flex items-center justify-between">
            <Link to="/candidates">
              <Button variant="ghost" size="sm" leftIcon={<ArrowLeft size={16} />}>
                Exit interview
              </Button>
            </Link>
            <div className="flex items-center gap-3">
              <Badge accent="violet">
                <Sparkles size={12} /> {candidate.member.name}
              </Badge>
              {sessionId && (
                <Badge accent="neutral">Session #{sessionId.slice(-6)}</Badge>
              )}
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="mb-10"
          >
            <h1 className="font-serif text-4xl tracking-tight text-ink sm:text-5xl">
              The interview room
            </h1>
            <p className="mt-3 max-w-xl text-pretty text-ink-muted">
              A focused, single-pane conversation. Answer at your own pace — difficulty adapts as
              you go.
            </p>
          </motion.div>

          <div className="grid gap-6 pb-20 lg:grid-cols-[340px_1fr] xl:grid-cols-[380px_1fr]">
            <aside className="flex flex-col gap-6">
              <CandidateProgress />
              <JourneyTimeline />
            </aside>
            <main className="min-h-[600px]">
              <QuestionPanel />
            </main>
          </div>
        </Container>
      </div>
    </PageTransition>
  );
}
