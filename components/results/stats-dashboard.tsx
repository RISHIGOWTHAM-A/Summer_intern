"use client";

import { BarChart3 } from "lucide-react";
import { Bar, BarChart, CartesianGrid, Cell, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { getLifeStats, LIFE_STAGES, type AgeBreakdown } from "@/lib/age-utils";

interface StatsDashboardProps {
  birthDate: Date;
  age: AgeBreakdown;
}

const PIE_COLORS = ["#7C5CFF", "#9C82FF", "#3FDCC5", "#F0C674", "#B99A56", "#4A3B99", "#2A9C8C", "#5B6079"];

export function StatsDashboard({ birthDate, age }: StatsDashboardProps) {
  const lifeStats = getLifeStats(birthDate);

  const yearsLived = age.years;
  const stageData = LIFE_STAGES.filter((s) => s.ageStart < yearsLived + 1).map((stage) => {
    const span = Math.min(yearsLived, stage.ageEnd) - stage.ageStart;
    return { name: stage.label, years: Math.max(0, Math.round(span * 10) / 10) };
  }).filter((d) => d.years > 0);

  const timeBreakdown = [
    { name: "Slept", value: Math.round((age.totalDays * 8) / 24) },
    { name: "Awake", value: age.totalDays - Math.round((age.totalDays * 8) / 24) },
  ];

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <BarChart3 size={14} /> Statistics Dashboard
        </CardTitle>
      </CardHeader>
      <CardContent className="grid gap-6 lg:grid-cols-2">
        <div>
          <p className="mb-2 text-xs text-ink-muted">Years by life stage</p>
          <div className="h-52">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={stageData} layout="vertical" margin={{ left: 8, right: 16 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#22273F" horizontal={false} />
                <XAxis type="number" tick={{ fill: "#8A8FA3", fontSize: 11 }} axisLine={{ stroke: "#22273F" }} tickLine={false} />
                <YAxis
                  type="category"
                  dataKey="name"
                  width={110}
                  tick={{ fill: "#8A8FA3", fontSize: 11 }}
                  axisLine={{ stroke: "#22273F" }}
                  tickLine={false}
                />
                <Tooltip
                  cursor={{ fill: "rgba(124,92,255,0.08)" }}
                  contentStyle={{ background: "#12162A", border: "1px solid #22273F", borderRadius: 12, fontSize: 12 }}
                  labelStyle={{ color: "#E8E9F3" }}
                />
                <Bar dataKey="years" radius={[0, 6, 6, 0]}>
                  {stageData.map((_, i) => (
                    <Cell key={i} fill={PIE_COLORS[i % PIE_COLORS.length]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div>
          <p className="mb-2 text-xs text-ink-muted">Estimated days: asleep vs. awake</p>
          <div className="h-52">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={timeBreakdown}
                  dataKey="value"
                  nameKey="name"
                  innerRadius={55}
                  outerRadius={80}
                  paddingAngle={3}
                >
                  {timeBreakdown.map((_, i) => (
                    <Cell key={i} fill={i === 0 ? "#4A3B99" : "#7C5CFF"} stroke="none" />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{ background: "#12162A", border: "1px solid #22273F", borderRadius: 12, fontSize: 12 }}
                  labelStyle={{ color: "#E8E9F3" }}
                  formatter={(v: number) => v.toLocaleString()}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="lg:col-span-2">
          <p className="mb-3 text-xs text-ink-muted">Fun facts &amp; estimates</p>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {lifeStats.map((stat) => (
              <div key={stat.label} className="rounded-xl border border-void-line bg-void-deep/40 p-3">
                <p className="font-mono text-sm font-semibold text-comet">{stat.value}</p>
                <p className="mt-0.5 text-xs text-ink">{stat.label}</p>
                <p className="text-[10px] text-ink-faint">{stat.note}</p>
              </div>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
