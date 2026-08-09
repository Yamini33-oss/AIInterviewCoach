import { motion } from 'framer-motion';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Cell,
  ResponsiveContainer,
  Tooltip,
  CartesianGrid,
} from 'recharts';
import type { DimensionScore } from '@/lib/services/types';

const bandColor: Record<string, string> = {
  Expert: '#FF5DA2',
  Proficient: '#6D4AFF',
  Developing: '#FF9F43',
  Emerging: '#FF6B6B',
};

interface DimensionBarsProps {
  dimensions?: DimensionScore[];
}

export function DimensionBars({ dimensions }: DimensionBarsProps) {
  const data = (dimensions ?? []).map((d) => ({
    name: d.subject.split(' ')[0],
    score: d.score,
    band: d.band,
  }));

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="rounded-3xl border border-line bg-cream-50 p-6 shadow-soft"
    >
      <h3 className="mb-1 text-xs font-semibold uppercase tracking-[0.18em] text-ink-muted">
        Dimension breakdown
      </h3>
      <p className="mb-5 font-serif text-2xl tracking-tight text-ink">Score by track</p>

      <div className="h-64 w-full">
        {data.length > 0 ? (
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data} margin={{ top: 0, right: 8, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0e4d8" vertical={false} />
              <XAxis
                dataKey="name"
                tick={{ fill: '#6b676f', fontSize: 11 }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis
                domain={[0, 100]}
                tick={{ fill: '#6b676f', fontSize: 10 }}
                axisLine={false}
                tickLine={false}
              />
              <Tooltip
                cursor={{ fill: 'rgba(109,74,255,0.06)' }}
                contentStyle={{
                  background: '#fff8f2',
                  border: '1px solid #f0e4d8',
                  borderRadius: 16,
                  fontSize: 12,
                  color: '#141414',
                }}
              />
              <Bar dataKey="score" radius={[8, 8, 8, 8]} maxBarSize={48}>
                {data.map((entry) => (
                  <Cell key={entry.name} fill={bandColor[entry.band] ?? '#6D4AFF'} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        ) : (
          <div className="grid h-full place-items-center text-sm text-ink-muted">
            No dimension data available.
          </div>
        )}
      </div>
    </motion.div>
  );
}
