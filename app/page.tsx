"use client";

import { useMemo, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { AgeForm } from "@/components/age-form";
import { ResultsOverview } from "@/components/results/results-overview";
import { BirthdayCountdown } from "@/components/results/birthday-countdown";
import { LifeOrbit } from "@/components/results/life-orbit";
import { StatsDashboard } from "@/components/results/stats-dashboard";
import { ZodiacCard } from "@/components/results/zodiac-card";
import { HealthInsights } from "@/components/results/health-insights";
import { ShareExport } from "@/components/results/share-export";
import { calculateAge } from "@/lib/age-utils";
import { useHistory } from "@/hooks/use-history";

export default function HomePage() {
  const [result, setResult] = useState<{ date: Date; label: string } | null>(null);
  const [saved, setSaved] = useState(false);
  const resultsRef = useRef<HTMLDivElement>(null);
  const { addEntry } = useHistory();

  const age = useMemo(() => (result ? calculateAge(result.date) : null), [result]);

  function handleCalculate(date: Date, label: string) {
    setResult({ date, label });
    setSaved(false);
    requestAnimationFrame(() => {
      document.getElementById("results")?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  }

  function handleSave() {
    if (!result) return;
    addEntry(result.label, result.date.toISOString());
    setSaved(true);
  }

  const summary =
    result && age
      ? `${result.label} is ${age.years} years, ${age.months} months, and ${age.days} days old — ${age.totalDays.toLocaleString()} days total. Calculated with AgeWise.`
      : "";

  return (
    <div className="relative">
      <section className="relative overflow-hidden px-6 pb-16 pt-20 sm:pt-28">
        <div className="pointer-events-none absolute inset-0 bg-nebula-glow" />
        <div className="relative mx-auto max-w-3xl text-center">
          <motion.p
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-4 font-display text-xs uppercase tracking-[0.35em] text-nebula-soft"
          >
            Smart Age Calculator
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05 }}
            className="font-display text-4xl font-bold leading-tight text-ink sm:text-5xl"
          >
            Every life traces
            <br />
            <span className="text-nebula-soft">its own orbit.</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mx-auto mt-4 max-w-md text-sm text-ink-muted sm:text-base"
          >
            Enter a date of birth to see the exact age, a countdown to the next birthday, and a full picture of the
            journey so far.
          </motion.p>
        </div>

        <div className="relative mt-10">
          <AgeForm onCalculate={handleCalculate} />
        </div>
      </section>

      <AnimatePresence>
        {result && age && (
          <motion.section
            id="results"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="mx-auto max-w-5xl scroll-mt-20 px-6 pb-24"
          >
            <div ref={resultsRef} className="space-y-6 rounded-3xl p-1">
              <ResultsOverview label={result.label} age={age} />

              <div className="grid gap-6 lg:grid-cols-3">
                <div className="lg:col-span-1">
                  <BirthdayCountdown birthDate={result.date} />
                </div>
                <div className="lg:col-span-2">
                  <ZodiacCard birthDate={result.date} />
                </div>
              </div>

              <LifeOrbit ageYears={age.years} ageMonths={age.months} />
              <StatsDashboard birthDate={result.date} age={age} />
              <HealthInsights ageYears={age.years} />
            </div>

            <div className="mt-8">
              <ShareExport targetRef={resultsRef} summary={summary} onSave={handleSave} saved={saved} />
            </div>
          </motion.section>
        )}
      </AnimatePresence>
    </div>
  );
}
