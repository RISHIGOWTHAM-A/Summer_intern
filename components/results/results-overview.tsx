"use client";

import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { AnimatedCounter } from "@/components/animated-counter";
import type { AgeBreakdown } from "@/lib/age-utils";

interface ResultsOverviewProps {
  label: string;
  age: AgeBreakdown;
}

const stats = (age: AgeBreakdown) => [
  { title: "Total days", value: age.totalDays },
  { title: "Total weeks", value: age.totalWeeks },
  { title: "Total months", value: age.totalMonths },
  { title: "Total hours", value: age.totalHours },
];

export function ResultsOverview({ label, age }: ResultsOverviewProps) {
  return (
    <div>
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="mb-8 text-center"
      >
        <p className="font-display text-sm uppercase tracking-[0.3em] text-nebula-soft">{label} is exactly</p>
        <div className="mt-3 flex flex-wrap items-baseline justify-center gap-x-3 gap-y-1 font-display text-glow">
          <span className="text-6xl font-bold text-ink tabular sm:text-7xl">
            <AnimatedCounter value={age.years} />
          </span>
          <span className="text-xl text-ink-muted">years</span>
          <span className="text-6xl font-bold text-ink tabular sm:text-7xl">
            <AnimatedCounter value={age.months} />
          </span>
          <span className="text-xl text-ink-muted">months</span>
          <span className="text-6xl font-bold text-ink tabular sm:text-7xl">
            <AnimatedCounter value={age.days} />
          </span>
          <span className="text-xl text-ink-muted">days</span>
        </div>
      </motion.div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {stats(age).map((s, i) => (
          <motion.div
            key={s.title}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.15 + i * 0.08 }}
          >
            <Card className="p-4 text-center">
              <p className="font-mono text-2xl font-semibold text-comet tabular">
                <AnimatedCounter value={s.value} duration={1.4} />
              </p>
              <p className="mt-1 text-xs text-ink-muted">{s.title}</p>
            </Card>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
