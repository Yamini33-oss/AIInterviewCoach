import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

/**
 * Abstract flowing ribbon artwork.
 * Organic SVG ribbons blending violet, orange, pink, and coral.
 * Designed as a decorative background layer — pointer-events disabled.
 */

type RibbonProps = {
  className?: string;
};

export function HeroRibbons({ className }: RibbonProps) {
  return (
    <div
      className={cn('pointer-events-none absolute inset-0 overflow-hidden', className)}
      aria-hidden
    >
      {/* Soft gradient wash base */}
      <div className="absolute inset-0 bg-gradient-to-b from-cream via-cream-50 to-cream-100" />

      {/* Main flowing ribbon — violet to pink */}
      <motion.svg
        viewBox="0 0 1440 900"
        fill="none"
        className="absolute inset-0 h-full w-full"
        preserveAspectRatio="xMidYMid slice"
        initial={{ opacity: 0, scale: 1.05 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
      >
        <defs>
          <linearGradient id="ribbon-a" x1="0" y1="0" x2="1440" y2="900" gradientUnits="userSpaceOnUse">
            <stop stopColor="#6D4AFF" stopOpacity="0.0" />
            <stop offset="0.35" stopColor="#6D4AFF" stopOpacity="0.85" />
            <stop offset="0.7" stopColor="#FF5DA2" stopOpacity="0.9" />
            <stop offset="1" stopColor="#FF9F43" stopOpacity="0.0" />
          </linearGradient>
          <linearGradient id="ribbon-b" x1="0" y1="0" x2="1440" y2="900" gradientUnits="userSpaceOnUse">
            <stop stopColor="#FF6B6B" stopOpacity="0.0" />
            <stop offset="0.4" stopColor="#FF6B6B" stopOpacity="0.8" />
            <stop offset="0.75" stopColor="#FF9F43" stopOpacity="0.85" />
            <stop offset="1" stopColor="#FF9F43" stopOpacity="0.0" />
          </linearGradient>
          <linearGradient id="ribbon-c" x1="0" y1="900" x2="1440" y2="0" gradientUnits="userSpaceOnUse">
            <stop stopColor="#FF5DA2" stopOpacity="0.0" />
            <stop offset="0.5" stopColor="#FF5DA2" stopOpacity="0.75" />
            <stop offset="1" stopColor="#6D4AFF" stopOpacity="0.0" />
          </linearGradient>
          <filter id="blur-soft" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="0" />
          </filter>
        </defs>

        {/* Ribbon A — sweeping diagonal */}
        <motion.path
          d="M -100 180 C 300 60, 520 420, 880 300 C 1180 200, 1320 520, 1560 360"
          stroke="url(#ribbon-a)"
          strokeWidth="120"
          strokeLinecap="round"
          fill="none"
          filter="url(#blur-soft)"
          animate={{
            d: [
              'M -100 180 C 300 60, 520 420, 880 300 C 1180 200, 1320 520, 1560 360',
              'M -100 220 C 300 100, 540 380, 880 340 C 1180 240, 1300 560, 1560 400',
              'M -100 180 C 300 60, 520 420, 880 300 C 1180 200, 1320 520, 1560 360',
            ],
          }}
          transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
        />

        {/* Ribbon B — lower arc, coral/orange */}
        <motion.path
          d="M -80 620 C 320 520, 600 760, 980 640 C 1240 560, 1380 700, 1560 620"
          stroke="url(#ribbon-b)"
          strokeWidth="90"
          strokeLinecap="round"
          fill="none"
          animate={{
            d: [
              'M -80 620 C 320 520, 600 760, 980 640 C 1240 560, 1380 700, 1560 620',
              'M -80 660 C 320 560, 620 720, 980 680 C 1240 600, 1360 740, 1560 660',
              'M -80 620 C 320 520, 600 760, 980 640 C 1240 560, 1380 700, 1560 620',
            ],
          }}
          transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut' }}
        />

        {/* Ribbon C — thin accent, pink to violet */}
        <motion.path
          d="M 200 880 C 480 760, 700 920, 1000 780 C 1200 690, 1340 760, 1500 680"
          stroke="url(#ribbon-c)"
          strokeWidth="40"
          strokeLinecap="round"
          fill="none"
          animate={{
            d: [
              'M 200 880 C 480 760, 700 920, 1000 780 C 1200 690, 1340 760, 1500 680',
              'M 240 860 C 500 740, 720 900, 1000 760 C 1200 670, 1340 740, 1500 660',
              'M 200 880 C 480 760, 700 920, 1000 780 C 1200 690, 1340 760, 1500 680',
            ],
          }}
          transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
        />
      </motion.svg>

      {/* Floating soft blobs */}
      <div className="absolute -top-20 right-[8%] h-72 w-72 rounded-full bg-violet/20 blur-3xl animate-float-slow" />
      <div className="absolute top-[40%] -left-16 h-64 w-64 rounded-full bg-coral/20 blur-3xl animate-float-slower" />
      <div className="absolute bottom-[10%] right-[20%] h-56 w-56 rounded-full bg-orange/20 blur-3xl animate-drift" />
    </div>
  );
}

export function SectionRibbons({ className }: RibbonProps) {
  return (
    <div
      className={cn('pointer-events-none absolute inset-0 overflow-hidden', className)}
      aria-hidden
    >
      <svg
        viewBox="0 0 1440 600"
        fill="none"
        className="absolute inset-0 h-full w-full"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <linearGradient id="sec-ribbon-a" x1="0" y1="0" x2="1440" y2="600" gradientUnits="userSpaceOnUse">
            <stop stopColor="#6D4AFF" stopOpacity="0" />
            <stop offset="0.5" stopColor="#6D4AFF" stopOpacity="0.5" />
            <stop offset="1" stopColor="#FF5DA2" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="sec-ribbon-b" x1="0" y1="600" x2="1440" y2="0" gradientUnits="userSpaceOnUse">
            <stop stopColor="#FF9F43" stopOpacity="0" />
            <stop offset="0.5" stopColor="#FF9F43" stopOpacity="0.4" />
            <stop offset="1" stopColor="#FF6B6B" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path
          d="M -50 200 C 360 120, 620 360, 1000 240 C 1240 160, 1380 300, 1560 220"
          stroke="url(#sec-ribbon-a)"
          strokeWidth="60"
          strokeLinecap="round"
          fill="none"
        />
        <path
          d="M -50 420 C 360 340, 620 560, 1000 440 C 1240 360, 1380 500, 1560 420"
          stroke="url(#sec-ribbon-b)"
          strokeWidth="44"
          strokeLinecap="round"
          fill="none"
        />
      </svg>
    </div>
  );
}

/** Small decorative ribbon for cards / headers */
export function MiniRibbon({ className }: RibbonProps) {
  return (
    <svg
      viewBox="0 0 200 80"
      fill="none"
      className={cn('h-full w-full', className)}
      aria-hidden
    >
      <defs>
        <linearGradient id="mini-ribbon" x1="0" y1="0" x2="200" y2="80">
          <stop stopColor="#6D4AFF" />
          <stop offset="0.5" stopColor="#FF5DA2" />
          <stop offset="1" stopColor="#FF9F43" />
        </linearGradient>
      </defs>
      <path
        d="M 0 50 C 50 20, 90 70, 140 30 C 170 8, 190 40, 200 20"
        stroke="url(#mini-ribbon)"
        strokeWidth="6"
        strokeLinecap="round"
        fill="none"
      />
    </svg>
  );
}
