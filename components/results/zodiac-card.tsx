"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { getZodiacSign, getChineseZodiac, getGeneration, getBirthDayOfWeek } from "@/lib/age-utils";
import { ZODIAC_TRAITS, CHINESE_ZODIAC_TRAITS, GENERATION_CONTEXT } from "@/lib/data";
import { Star } from "lucide-react";

interface ZodiacCardProps {
  birthDate: Date;
}

export function ZodiacCard({ birthDate }: ZodiacCardProps) {
  const western = getZodiacSign(birthDate.getMonth() + 1, birthDate.getDate());
  const chinese = getChineseZodiac(birthDate.getFullYear());
  const generation = getGeneration(birthDate.getFullYear());
  const dayOfWeek = getBirthDayOfWeek(birthDate);
  const westernInfo = ZODIAC_TRAITS[western.name];

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Star size={14} /> Zodiac &amp; Fun Facts
        </CardTitle>
      </CardHeader>
      <CardContent className="grid gap-4 sm:grid-cols-2">
        <div className="rounded-xl border border-void-line bg-void-deep/40 p-4">
          <div className="flex items-center gap-2">
            <span className="text-2xl text-star">{western.symbol}</span>
            <div>
              <p className="font-medium text-ink">{western.name}</p>
              <p className="text-xs text-ink-muted">{western.element} sign · ruled by {westernInfo.ruling}</p>
            </div>
          </div>
          <p className="mt-2 text-xs text-ink-muted">{westernInfo.traits.join(" · ")}</p>
        </div>

        <div className="rounded-xl border border-void-line bg-void-deep/40 p-4">
          <p className="font-medium text-ink">Year of the {chinese}</p>
          <p className="mt-2 text-xs text-ink-muted">{CHINESE_ZODIAC_TRAITS[chinese]}</p>
        </div>

        <div className="rounded-xl border border-void-line bg-void-deep/40 p-4">
          <p className="font-medium text-ink">Born on a {dayOfWeek}</p>
          <p className="mt-2 text-xs text-ink-muted">One of 52 {dayOfWeek}s that year.</p>
        </div>

        <div className="rounded-xl border border-void-line bg-void-deep/40 p-4">
          <p className="font-medium text-ink">{generation}</p>
          <p className="mt-2 text-xs text-ink-muted">{GENERATION_CONTEXT[generation]}</p>
        </div>
      </CardContent>
    </Card>
  );
}
