import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Search, Sparkles, Clock, CheckCircle2, XCircle, MinusCircle } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { PageTransition } from '@/components/layout/PageTransition';
import { candidates } from '@/lib/services/data';
import { useInterview } from '@/lib/services/interviewContext';
import type { Candidate } from '@/lib/services/types';
import { cn } from '@/lib/utils';

function getCompletionRate(c: Candidate): number {
  const total = c.missions.length;
  const passed = c.missions.filter((m) => m.passed).length;
  return Math.round((passed / total) * 100);
}

function getSkippedCount(c: Candidate): number {
  return c.missions.filter((m) => m.skipped).length;
}

function getStruggledCount(c: Candidate): number {
  return c.missions.filter((m) => m.passed === false).length;
}

export function CandidatePage() {
  const navigate = useNavigate();
  const { startInterview, candidate: activeCandidate, progress, status, feedback } = useInterview();
  const [search, setSearch] = useState('');
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const filtered = candidates.filter((c) =>
    c.member.name.toLowerCase().includes(search.toLowerCase()) ||
    c.member.jobRole.toLowerCase().includes(search.toLowerCase()),
  );

  const selected = candidates.find((c) => c.member.id === selectedId) ?? null;

  const handleStart = () => {
    if (!selected) return;
    startInterview(selected);
    navigate('/interview');
  };

  return (
    <PageTransition>
      <div className="min-h-screen bg-cream pt-24 sm:pt-28">
        <Container size="wide" className="relative pb-20">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="mb-10"
          >
            <Badge accent="violet">
              <Sparkles size={12} /> Select a candidate
            </Badge>
            <h1 className="mt-4 font-serif text-4xl tracking-tight text-ink sm:text-5xl">
              Choose who to interview
            </h1>
            <p className="mt-3 max-w-xl text-pretty text-ink-muted">
              Each candidate has a unique learning journey. The interview adapts to their
              completed missions, skipped topics, and areas where they struggled.
            </p>
          </motion.div>

          <div className="grid gap-6 lg:grid-cols-[1fr_360px]">
            <div>
              <div className="relative mb-5">
                <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-ink-muted" />
                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search by name or role..."
                  className="w-full rounded-full border border-line bg-cream-50 py-3 pl-11 pr-4 text-sm text-ink shadow-soft outline-none transition-colors focus:border-violet placeholder:text-ink-muted/60"
                />
              </div>

              <div className="flex flex-col gap-3">
                {filtered.map((c, i) => {
                  let completion = getCompletionRate(c);
                  const skipped = getSkippedCount(c);
                  const struggled = getStruggledCount(c);

                  // If this candidate has an active or completed interview session, prefer
                  // deriving completion from the live session state / feedback rather
                  // than the static mock `missions` data.
                  if (activeCandidate && activeCandidate.member.id === c.member.id) {
                    if (status === 'in_progress' && progress) {
                      completion = Math.round((progress.answeredCount / progress.total) * 100);
                    } else if (status === 'completed' && feedback) {
                      // Use the actual answered question count from the feedback when
                      // the interview has completed.
                      completion = Math.round((feedback.questionCount / Math.max(c.missions.length, 1)) * 100);
                    }
                  }
                  const isSelected = c.member.id === selectedId;

                  return (
                    <motion.button
                      key={c.member.id}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.4, delay: i * 0.03 }}
                      onClick={() => setSelectedId(c.member.id)}
                      className={cn(
                        'flex items-center justify-between rounded-3xl border p-5 text-left shadow-soft transition-all duration-300',
                        isSelected
                          ? 'border-violet bg-violet-tint/40 hover:-translate-y-0.5'
                          : 'border-line bg-cream-50 hover:border-line-strong hover:-translate-y-0.5',
                      )}
                    >
                      <div className="flex items-center gap-4">
                        <span
                          className={cn(
                            'grid h-12 w-12 shrink-0 place-items-center rounded-2xl font-serif text-lg',
                            isSelected ? 'bg-violet text-white' : 'bg-ink/5 text-ink',
                          )}
                        >
                          {c.member.name.charAt(0)}
                        </span>
                        <div>
                          <p className="font-serif text-lg text-ink">{c.member.name}</p>
                          <p className="text-sm text-ink-muted">{c.member.jobRole}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-4">
                        <div className="hidden text-right sm:block">
                          <p className="text-xs text-ink-muted">Completion</p>
                          <p className="font-serif text-lg text-ink">{completion}%</p>
                        </div>
                        <div className="flex gap-2">
                          {struggled > 0 && (
                            <Badge accent="coral">
                              <XCircle size={11} /> {struggled}
                            </Badge>
                          )}
                          {skipped > 0 && (
                            <Badge accent="orange">
                              <MinusCircle size={11} /> {skipped}
                            </Badge>
                          )}
                          {struggled === 0 && skipped === 0 && (
                            <Badge accent="violet">
                              <CheckCircle2 size={11} /> Clean
                            </Badge>
                          )}
                        </div>
                      </div>
                    </motion.button>
                  );
                })}
              </div>
            </div>

            <aside className="lg:sticky lg:top-28 lg:self-start">
              {selected ? (
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5 }}
                  className="rounded-3xl border border-line bg-cream-50 p-6 shadow-soft"
                >
                  <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-ink-muted">
                    Candidate profile
                  </h3>
                  <p className="mt-3 font-serif text-2xl text-ink">{selected.member.name}</p>
                  <p className="text-sm text-ink-muted">{selected.member.jobRole}</p>

                  <div className="mt-5 space-y-3">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-ink-muted">Experience</span>
                      <span className="font-medium text-ink">{selected.member.yearsExperience} years</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-ink-muted">Education</span>
                      <span className="font-medium text-ink">{selected.member.education}</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-ink-muted">Commit days</span>
                      <span className="font-medium text-ink">{selected.signals.commitDays}/31</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-ink-muted">First-try passes</span>
                      <span className="font-medium text-ink">{selected.signals.missionsFirstTry}/{selected.signals.missionsCompleted}</span>
                    </div>
                  </div>

                  <div className="mt-5 border-t border-line pt-4">
                    <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-ink-muted">
                      Mission highlights
                    </p>
                    <div className="flex flex-col gap-1.5">
                      {selected.missions.slice(0, 5).map((m) => (
                        <div key={m.day} className="flex items-center justify-between text-xs">
                          <span className="text-ink-soft">Day {m.day}: {m.title}</span>
                          {m.skipped ? (
                            <MinusCircle size={12} className="text-orange" />
                          ) : m.passed === false ? (
                            <XCircle size={12} className="text-coral" />
                          ) : (
                            <CheckCircle2 size={12} className="text-violet" />
                          )}
                        </div>
                      ))}
                    </div>
                  </div>

                  <Button
                    variant="primary"
                    size="lg"
                    className="mt-6 w-full"
                    rightIcon={<ArrowRight size={16} />}
                    onClick={handleStart}
                  >
                    Start interview
                  </Button>
                </motion.div>
              ) : (
                <div className="rounded-3xl border border-dashed border-line bg-cream-50/50 p-8 text-center">
                  <Clock size={24} className="mx-auto text-ink-muted" />
                  <p className="mt-3 text-sm text-ink-muted">
                    Select a candidate to see their profile and start the interview.
                  </p>
                </div>
              )}
            </aside>
          </div>
        </Container>
      </div>
    </PageTransition>
  );
}
