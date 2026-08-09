import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Send, CheckCircle2, Lightbulb, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { useInterview } from '@/lib/services/interviewContext';

export function QuestionPanel() {
  const { currentQuestion, progress, status, lastScore, submitAnswer, sessionId } = useInterview();
  const [answer, setAnswer] = useState('');
  const [localSubmitted, setLocalSubmitted] = useState(false);

  if (!currentQuestion || status === 'completed') {
    return (
      <div className="flex h-full flex-col items-center justify-center gap-6 rounded-3xl border border-line bg-cream-50 p-10 shadow-soft">
        <CheckCircle2 size={40} className="text-violet" />
        <p className="font-serif text-2xl text-ink">Interview complete</p>
        <Link to="/feedback">
          <Button variant="primary" size="md" rightIcon={<Send size={15} />}>
            View your report
          </Button>
        </Link>
      </div>
    );
  }

  const wordCount = answer.trim().split(/\s+/).filter(Boolean).length;
  const isLoading = status === 'loading';

  const handleSubmit = async () => {
    if (answer.trim().length < 10 || isLoading) return;
    setLocalSubmitted(true);
    await submitAnswer(answer);
    setAnswer('');
    setLocalSubmitted(false);
  };

  return (
    <div className="flex h-full flex-col gap-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <span className="grid h-10 w-10 place-items-center rounded-2xl bg-ink text-cream">
            <Sparkles size={18} />
          </span>
          <div>
            <p className="text-xs uppercase tracking-wider text-ink-muted">Interviewer</p>
            <p className="font-serif text-lg text-ink">InterVue AI</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Badge accent="violet">
            {sessionId ? `#${sessionId.slice(-6)}` : ''}
          </Badge>
          <Badge accent="neutral">
            Q{progress?.current ?? 1} / {progress?.total ?? 1}
          </Badge>
        </div>
      </div>

      <motion.div
        key={currentQuestion.id}
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="rounded-3xl border border-line bg-cream-50 p-7 shadow-soft"
      >
        <div className="mb-4 flex items-center gap-2">
          <Badge accent="coral">{progress?.moduleLabel ?? 'Module'}</Badge>
          <span className="text-xs text-ink-muted">
            Day {currentQuestion.day}: {currentQuestion.dayTitle}
          </span>
          {currentQuestion.isFollowUp && (
            <Badge accent="orange">Follow-up</Badge>
          )}
        </div>
        <p className="font-serif text-2xl leading-snug tracking-tight text-ink text-balance sm:text-[28px]">
          {currentQuestion.prompt}
        </p>
        <p className="mt-4 text-pretty text-sm leading-relaxed text-ink-muted">
          {currentQuestion.context}
        </p>

        <div className="mt-6 rounded-2xl bg-violet-tint/40 p-4">
          <p className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-violet">
            <Lightbulb size={13} /> What we are listening for
          </p>
          <ul className="flex flex-col gap-2">
            {currentQuestion.rubric.map((r) => (
              <li key={r} className="flex items-start gap-2 text-sm text-ink-soft">
                <CheckCircle2 size={15} className="mt-0.5 shrink-0 text-violet" />
                {r}
              </li>
            ))}
          </ul>
        </div>
      </motion.div>

      <div className="flex flex-1 flex-col">
        <label className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-ink-muted">
          Your answer
        </label>
        <textarea
          value={answer}
          onChange={(e) => setAnswer(e.target.value)}
          disabled={isLoading}
          placeholder="Take your time. Reason out loud — structure matters as much as correctness."
          className="flex-1 resize-none rounded-3xl border border-line bg-cream-50 p-6 text-[15px] leading-relaxed text-ink shadow-soft outline-none transition-colors placeholder:text-ink-muted/60 focus:border-violet focus:bg-cream-50 disabled:opacity-60"
          style={{ minHeight: 220 }}
        />

        <div className="mt-5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="text-xs text-ink-muted">
              {wordCount} words
            </span>
            {lastScore !== null && !isLoading && (
              <span className="text-xs font-medium text-violet">
                Last answer: {lastScore}/100
              </span>
            )}
          </div>
          <AnimatePresence mode="wait">
            {isLoading ? (
              <motion.div
                key="loading"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex items-center gap-2 text-sm text-ink-muted"
              >
                <Loader2 size={16} className="animate-spin" />
                Evaluating your answer...
              </motion.div>
            ) : localSubmitted ? (
              <motion.div
                key="done"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex items-center gap-2 text-sm font-medium text-violet"
              >
                <CheckCircle2 size={16} /> Answer submitted
              </motion.div>
            ) : (
              <motion.div
                key="submit"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                <Button
                  variant="primary"
                  size="md"
                  leftIcon={<Send size={15} />}
                  onClick={handleSubmit}
                  disabled={answer.trim().length < 10}
                >
                  Submit answer
                </Button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
