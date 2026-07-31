import { HeartPulse } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { getWellnessNotes } from "@/lib/age-utils";

interface HealthInsightsProps {
  ageYears: number;
}

export function HealthInsights({ ageYears }: HealthInsightsProps) {
  const notes = getWellnessNotes(ageYears);

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <HeartPulse size={14} /> General Wellness Guidance
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid gap-3 sm:grid-cols-3">
          {notes.map((n) => (
            <div key={n.category} className="rounded-xl border border-void-line bg-void-deep/40 p-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-comet">{n.category}</p>
              <p className="mt-1.5 text-sm text-ink-muted">{n.note}</p>
            </div>
          ))}
        </div>
        <p className="mt-4 text-[11px] text-ink-faint">
          General public-health guidance for this age range — not personalized medical advice. Talk to a doctor for
          anything specific to you.
        </p>
      </CardContent>
    </Card>
  );
}
