import { motion } from 'framer-motion';
import {
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  ResponsiveContainer,
  Tooltip,
} from 'recharts';
import type { DimensionScore } from '@/lib/services/types';

interface SkillRadarProps {
  dimensions?: DimensionScore[];
}

export function SkillRadar({ dimensions }: SkillRadarProps) {
  const data = (dimensions ?? []).map((d) => ({
    subject: d.subject.split(' ')[0],
    fullMark: 100,
    score: d.score,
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
        Skill profile
      </h3>
      <p className="mb-4 font-serif text-2xl tracking-tight text-ink">Across all dimensions</p>

      <div className="h-72 w-full">
        {data.length > 0 ? (
          <ResponsiveContainer width="100%" height="100%">
            <RadarChart data={data} outerRadius="72%">
              <PolarGrid stroke="#e6d6c5" strokeDasharray="3 3" />
              <PolarAngleAxis
                dataKey="subject"
                tick={{ fill: '#6b676f', fontSize: 11, fontWeight: 500 }}
              />
              <PolarRadiusAxis
                angle={90}
                domain={[0, 100]}
                tick={{ fill: '#6b676f', fontSize: 9 }}
                axisLine={false}
              />
              <Radar
                dataKey="score"
                stroke="#6D4AFF"
                strokeWidth={2}
                fill="#6D4AFF"
                fillOpacity={0.18}
              />
              <Tooltip
                contentStyle={{
                  background: '#fff8f2',
                  border: '1px solid #f0e4d8',
                  borderRadius: 16,
                  fontSize: 12,
                  color: '#141414',
                }}
                labelStyle={{ fontWeight: 600 }}
              />
            </RadarChart>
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
