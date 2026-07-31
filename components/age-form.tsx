"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Calendar, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

interface AgeFormProps {
  onCalculate: (date: Date, label: string) => void;
}

export function AgeForm({ onCalculate }: AgeFormProps) {
  const [dateValue, setDateValue] = useState("");
  const [label, setLabel] = useState("");
  const [error, setError] = useState("");

  const today = new Date().toISOString().split("T")[0];

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!dateValue) {
      setError("Pick a date to chart your orbit.");
      return;
    }
    const [y, m, d] = dateValue.split("-").map(Number);
    const parsed = new Date(y, m - 1, d);
    if (parsed.getTime() > Date.now()) {
      setError("That date hasn't happened yet.");
      return;
    }
    setError("");
    onCalculate(parsed, label.trim() || "You");
  }

  return (
    <motion.form
      onSubmit={handleSubmit}
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className="relative mx-auto w-full max-w-xl rounded-3xl border border-void-line bg-void-raised/60 p-8 backdrop-blur-md shadow-[0_0_60px_rgba(124,92,255,0.12)]"
    >
      <div className="mb-6 flex items-center gap-2 text-nebula-soft">
        <Sparkles size={18} />
        <span className="font-display text-sm uppercase tracking-[0.2em]">Chart your orbit</span>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <label htmlFor="label" className="mb-1.5 block text-xs font-medium text-ink-muted">
            Name or label (optional)
          </label>
          <Input
            id="label"
            placeholder="e.g. Rishi"
            value={label}
            onChange={(e) => setLabel(e.target.value)}
            maxLength={30}
          />
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="birthdate" className="mb-1.5 block text-xs font-medium text-ink-muted">
            Date of birth
          </label>
          <div className="relative">
            <Input
              id="birthdate"
              type="date"
              value={dateValue}
              max={today}
              onChange={(e) => setDateValue(e.target.value)}
              className="pr-10"
            />
            <Calendar size={16} className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-ink-faint" />
          </div>
        </div>
      </div>

      {error && <p className="mt-3 text-sm text-red-400">{error}</p>}

      <Button type="submit" size="lg" className="mt-6 w-full">
        Calculate my age
      </Button>
    </motion.form>
  );
}
