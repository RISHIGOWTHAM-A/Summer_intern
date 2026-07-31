"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Cake, PartyPopper } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { getNextBirthday } from "@/lib/age-utils";

interface BirthdayCountdownProps {
  birthDate: Date;
}

function getRemaining(birthDate: Date) {
  const next = getNextBirthday(birthDate);
  const msUntil = next.date.getTime() - Date.now();
  const days = Math.floor(msUntil / 86_400_000);
  const hours = Math.floor((msUntil % 86_400_000) / 3_600_000);
  const minutes = Math.floor((msUntil % 3_600_000) / 60_000);
  const seconds = Math.floor((msUntil % 60_000) / 1_000);
  return { ...next, days, hours, minutes, seconds };
}

export function BirthdayCountdown({ birthDate }: BirthdayCountdownProps) {
  const [remaining, setRemaining] = useState(() => getRemaining(birthDate));

  useEffect(() => {
    const id = setInterval(() => setRemaining(getRemaining(birthDate)), 1000);
    return () => clearInterval(id);
  }, [birthDate]);

  if (remaining.isToday) {
    return (
      <Card className="overflow-hidden p-6 text-center">
        <motion.div
          animate={{ scale: [1, 1.08, 1] }}
          transition={{ duration: 1.4, repeat: Infinity }}
          className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-full bg-star/20 text-star"
        >
          <PartyPopper size={26} />
        </motion.div>
        <p className="font-display text-lg font-semibold text-ink">Happy Birthday! 🎉</p>
        <p className="mt-1 text-sm text-ink-muted">Turning {remaining.turningAge} today.</p>
      </Card>
    );
  }

  const units = [
    { label: "Days", value: remaining.days },
    { label: "Hours", value: remaining.hours },
    { label: "Min", value: remaining.minutes },
    { label: "Sec", value: remaining.seconds },
  ];

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle className="flex items-center gap-2">
          <Cake size={14} /> Next Birthday
        </CardTitle>
        <span className="text-xs text-ink-faint">Turning {remaining.turningAge}</span>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-4 gap-2">
          {units.map((u) => (
            <div key={u.label} className="rounded-xl bg-void-deep py-3 text-center">
              <p className="font-mono text-xl font-semibold text-nebula-soft tabular">
                {String(u.value).padStart(2, "0")}
              </p>
              <p className="mt-0.5 text-[10px] uppercase tracking-wider text-ink-faint">{u.label}</p>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
