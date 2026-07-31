"use client";

import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { LIFE_STAGES, getCurrentLifeStage, type LifeStagePoint } from "@/lib/age-utils";
import { Orbit } from "lucide-react";

interface LifeOrbitProps {
  ageYears: number;
  ageMonths: number;
}

const SIZE = 340;
const CENTER = SIZE / 2;
const RING_GAP = 18;
const START_RADIUS = 28;

function polarToCartesian(cx: number, cy: number, r: number, angleDeg: number) {
  const angleRad = ((angleDeg - 90) * Math.PI) / 180;
  return { x: cx + r * Math.cos(angleRad), y: cy + r * Math.sin(angleRad) };
}

function describeArc(cx: number, cy: number, r: number, startAngle: number, endAngle: number) {
  if (endAngle - startAngle >= 359.999) endAngle = 359.999;
  const start = polarToCartesian(cx, cy, r, endAngle);
  const end = polarToCartesian(cx, cy, r, startAngle);
  const largeArcFlag = endAngle - startAngle <= 180 ? "0" : "1";
  return `M ${start.x} ${start.y} A ${r} ${r} 0 ${largeArcFlag} 0 ${end.x} ${end.y}`;
}

export function LifeOrbit({ ageYears, ageMonths }: LifeOrbitProps) {
  const preciseAge = ageYears + ageMonths / 12;
  const currentStage = getCurrentLifeStage(preciseAge);
  const currentIndex = LIFE_STAGES.indexOf(currentStage);

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Orbit size={14} /> Life Journey Orbit
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex flex-col items-center gap-6 lg:flex-row lg:items-center">
          <svg width={SIZE} height={SIZE} viewBox={`0 0 ${SIZE} ${SIZE}`} className="shrink-0">
            <circle cx={CENTER} cy={CENTER} r={4} fill="#F0C674" />
            <motion.circle
              cx={CENTER}
              cy={CENTER}
              r={2}
              fill="#F0C674"
              animate={{ opacity: [1, 0.4, 1] }}
              transition={{ duration: 2.5, repeat: Infinity }}
            />

            {LIFE_STAGES.map((stage: LifeStagePoint, i) => {
              const r = START_RADIUS + i * RING_GAP;
              const isPast = i < currentIndex;
              const isCurrent = i === currentIndex;
              const progress = isCurrent
                ? Math.min(1, Math.max(0, (preciseAge - stage.ageStart) / (stage.ageEnd - stage.ageStart)))
                : 0;

              return (
                <g key={stage.label}>
                  <circle
                    cx={CENTER}
                    cy={CENTER}
                    r={r}
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={1}
                    className="text-void-line"
                    strokeDasharray={isPast ? undefined : "2 4"}
                  />
                  {isPast && (
                    <circle cx={CENTER} cy={CENTER} r={r} fill="none" stroke="#3FDCC5" strokeWidth={2} opacity={0.55} />
                  )}
                  {isCurrent && progress > 0 && (
                    <motion.path
                      d={describeArc(CENTER, CENTER, r, 0, progress * 360)}
                      fill="none"
                      stroke="#7C5CFF"
                      strokeWidth={3}
                      strokeLinecap="round"
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
                    />
                  )}
                  {isCurrent && progress > 0 && (() => {
                    const pos = polarToCartesian(CENTER, CENTER, r, progress * 360);
                    return (
                      <circle
                        cx={pos.x}
                        cy={pos.y}
                        r={5}
                        fill="#7C5CFF"
                        className="drop-shadow-[0_0_6px_rgba(124,92,255,0.8)]"
                      />
                    );
                  })()}
                </g>
              );
            })}
          </svg>

          <div className="grid flex-1 grid-cols-1 gap-2 sm:grid-cols-2">
            {LIFE_STAGES.map((stage, i) => (
              <div
                key={stage.label}
                className={`rounded-xl border p-3 transition-colors ${
                  i === currentIndex
                    ? "border-nebula/60 bg-nebula/10"
                    : i < currentIndex
                      ? "border-comet/30 bg-comet/5"
                      : "border-void-line bg-void-deep/40"
                }`}
              >
                <p className={`text-sm font-medium ${i === currentIndex ? "text-nebula-soft" : "text-ink"}`}>
                  {stage.label} {i === currentIndex && "· you are here"}
                </p>
                <p className="mt-0.5 text-xs text-ink-muted">{stage.description}</p>
              </div>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
