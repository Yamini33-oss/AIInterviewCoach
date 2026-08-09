import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { scoreBands } from '@/lib/mock-data';

function getBand(score: number) {
  return scoreBands.find((b) => score >= b.range[0] && score <= b.range[1]) ?? scoreBands[2];
}

export function ScoreRing({
  score,
  size = 240,
  stroke = 16,
}: {
  score?: number;
  size?: number;
  stroke?: number;
}) {
  const target = score ?? 0;
  const [animated, setAnimated] = useState(0);
  const band = getBand(target);

  useEffect(() => {
    const duration = 1400;
    const start = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setAnimated(target * eased);
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target]);

  const radius = (size - stroke) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (animated / 100) * circumference;
  const center = size / 2;

  return (
    <div className="relative inline-flex items-center justify-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <defs>
          <linearGradient id="score-grad" x1="0" y1="0" x2="1" y2="1">
            <stop stopColor="#6D4AFF" />
            <stop offset="0.5" stopColor="#FF5DA2" />
            <stop offset="1" stopColor="#FF9F43" />
          </linearGradient>
        </defs>
        <circle
          cx={center}
          cy={center}
          r={radius}
          fill="none"
          stroke="rgba(20,20,20,0.06)"
          strokeWidth={stroke}
        />
        <motion.circle
          cx={center}
          cy={center}
          r={radius}
          fill="none"
          stroke="url(#score-grad)"
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
        />
      </svg>

      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <motion.span
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.4 }}
          className="font-serif text-6xl leading-none text-ink"
        >
          {Math.round(animated)}
        </motion.span>
        <motion.span
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 0.4 }}
          className="mt-2 text-xs font-semibold uppercase tracking-[0.2em]"
          style={{ color: band.color }}
        >
          {band.label}
        </motion.span>
      </div>
    </div>
  );
}
