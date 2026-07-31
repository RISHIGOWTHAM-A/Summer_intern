// Core calculation engine for AgeWise. Pure functions only — no side effects,
// so every result is trivially testable and reusable across the UI.

export interface AgeBreakdown {
  years: number;
  months: number;
  days: number;
  totalDays: number;
  totalWeeks: number;
  totalMonths: number;
  totalHours: number;
  totalMinutes: number;
  totalSeconds: number;
}

export function calculateAge(birthDate: Date, now: Date = new Date()): AgeBreakdown {
  let years = now.getFullYear() - birthDate.getFullYear();
  let months = now.getMonth() - birthDate.getMonth();
  let days = now.getDate() - birthDate.getDate();

  if (days < 0) {
    months -= 1;
    const prevMonth = new Date(now.getFullYear(), now.getMonth(), 0);
    days += prevMonth.getDate();
  }
  if (months < 0) {
    years -= 1;
    months += 12;
  }

  const msDiff = now.getTime() - birthDate.getTime();
  const totalDays = Math.floor(msDiff / 86_400_000);

  return {
    years,
    months,
    days,
    totalDays,
    totalWeeks: Math.floor(totalDays / 7),
    totalMonths: years * 12 + months,
    totalHours: Math.floor(msDiff / 3_600_000),
    totalMinutes: Math.floor(msDiff / 60_000),
    totalSeconds: Math.floor(msDiff / 1_000),
  };
}

export interface NextBirthday {
  date: Date;
  daysUntil: number;
  hoursUntil: number;
  isToday: boolean;
  turningAge: number;
}

export function getNextBirthday(birthDate: Date, now: Date = new Date()): NextBirthday {
  const currentYear = now.getFullYear();
  let next = new Date(currentYear, birthDate.getMonth(), birthDate.getDate());
  next.setHours(23, 59, 59, 999);

  const startOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const nextDay = new Date(currentYear, birthDate.getMonth(), birthDate.getDate());

  const isToday = nextDay.getTime() === startOfToday.getTime();

  if (!isToday && nextDay.getTime() < startOfToday.getTime()) {
    next = new Date(currentYear + 1, birthDate.getMonth(), birthDate.getDate(), 23, 59, 59, 999);
  }

  const msUntil = next.getTime() - now.getTime();
  const turningAge = next.getFullYear() - birthDate.getFullYear();

  return {
    date: next,
    daysUntil: Math.max(0, Math.ceil(msUntil / 86_400_000)),
    hoursUntil: Math.max(0, Math.floor(msUntil / 3_600_000)),
    isToday,
    turningAge,
  };
}

export const ZODIAC_SIGNS = [
  { name: "Capricorn", symbol: "♑", start: [12, 22], end: [1, 19], element: "Earth" },
  { name: "Aquarius", symbol: "♒", start: [1, 20], end: [2, 18], element: "Air" },
  { name: "Pisces", symbol: "♓", start: [2, 19], end: [3, 20], element: "Water" },
  { name: "Aries", symbol: "♈", start: [3, 21], end: [4, 19], element: "Fire" },
  { name: "Taurus", symbol: "♉", start: [4, 20], end: [5, 20], element: "Earth" },
  { name: "Gemini", symbol: "♊", start: [5, 21], end: [6, 20], element: "Air" },
  { name: "Cancer", symbol: "♋", start: [6, 21], end: [7, 22], element: "Water" },
  { name: "Leo", symbol: "♌", start: [7, 23], end: [8, 22], element: "Fire" },
  { name: "Virgo", symbol: "♍", start: [8, 23], end: [9, 22], element: "Earth" },
  { name: "Libra", symbol: "♎", start: [9, 23], end: [10, 22], element: "Air" },
  { name: "Scorpio", symbol: "♏", start: [10, 23], end: [11, 21], element: "Water" },
  { name: "Sagittarius", symbol: "♐", start: [11, 22], end: [12, 21], element: "Fire" },
] as const;

export function getZodiacSign(month: number, day: number) {
  for (const sign of ZODIAC_SIGNS) {
    const [sm, sd] = sign.start;
    const [em, ed] = sign.end;
    if (sm === em) {
      if (month === sm && day >= sd && day <= ed) return sign;
    } else if ((month === sm && day >= sd) || (month === em && day <= ed)) {
      return sign;
    }
  }
  return ZODIAC_SIGNS[0];
}

const CHINESE_ZODIAC = [
  "Monkey", "Rooster", "Dog", "Pig", "Rat", "Ox",
  "Tiger", "Rabbit", "Dragon", "Snake", "Horse", "Goat",
];

export function getChineseZodiac(year: number) {
  return CHINESE_ZODIAC[year % 12];
}

export function getGeneration(year: number): string {
  if (year >= 2013) return "Generation Alpha";
  if (year >= 1997) return "Generation Z";
  if (year >= 1981) return "Millennial";
  if (year >= 1965) return "Generation X";
  if (year >= 1946) return "Baby Boomer";
  return "Silent Generation";
}

export const DAY_NAMES = [
  "Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday",
];

export function getBirthDayOfWeek(birthDate: Date) {
  return DAY_NAMES[birthDate.getDay()];
}

export interface LifeStat {
  label: string;
  value: string;
  note: string;
}

// Rough population-average estimates for a "fun facts" reading — explicitly
// framed as estimates, never as personalized measurements.
export function getLifeStats(birthDate: Date, now: Date = new Date()): LifeStat[] {
  const age = calculateAge(birthDate, now);
  const totalDays = age.totalDays;

  const heartbeats = Math.round(totalDays * 24 * 60 * 80); // ~80 bpm average
  const breaths = Math.round(totalDays * 24 * 60 * 16); // ~16 breaths/min average
  const sleepDays = Math.round((totalDays * 8) / 24); // ~8 hrs/night average
  const earthOrbitKm = Math.round((totalDays / 365.25) * 940_000_000); // ~940M km per orbit

  return [
    { label: "Heartbeats", value: heartbeats.toLocaleString(), note: "at an average resting rate" },
    { label: "Breaths taken", value: breaths.toLocaleString(), note: "at an average breathing rate" },
    { label: "Days spent asleep", value: sleepDays.toLocaleString(), note: "at 8 hours a night" },
    { label: "Km traveled around the Sun", value: `${earthOrbitKm.toLocaleString()} km`, note: "riding Earth's orbit" },
    { label: "Weekends lived", value: Math.floor(totalDays / 7).toLocaleString(), note: "Saturdays and Sundays combined" },
    { label: "Full moons witnessed", value: Math.round(totalDays / 29.53).toLocaleString(), note: "~29.53 days per lunar cycle" },
  ];
}

export interface Milestone {
  label: string;
  targetDays?: number;
  targetDate?: Date;
  achieved: boolean;
  date: Date;
}

export function getMilestones(birthDate: Date, now: Date = new Date()): Milestone[] {
  const dayMilestones = [1_000, 5_000, 10_000, 15_000, 20_000, 25_000, 30_000];
  const results: Milestone[] = dayMilestones.map((d) => {
    const date = new Date(birthDate.getTime() + d * 86_400_000);
    return {
      label: `${d.toLocaleString()} days old`,
      targetDays: d,
      achieved: date.getTime() <= now.getTime(),
      date,
    };
  });

  const ageMilestones = [1, 5, 10, 13, 16, 18, 21, 25, 30, 40, 50, 65, 75, 100];
  for (const yr of ageMilestones) {
    const date = new Date(birthDate);
    date.setFullYear(date.getFullYear() + yr);
    results.push({
      label: yr === 1 ? "1st birthday" : `${yr}th birthday`,
      achieved: date.getTime() <= now.getTime(),
      date,
    });
  }

  return results.sort((a, b) => a.date.getTime() - b.date.getTime());
}

export interface LifeStagePoint {
  label: string;
  ageStart: number;
  ageEnd: number;
  description: string;
}

export const LIFE_STAGES: LifeStagePoint[] = [
  { label: "Infancy", ageStart: 0, ageEnd: 2, description: "Rapid growth, first words, first steps" },
  { label: "Early Childhood", ageStart: 2, ageEnd: 6, description: "Imagination, language, first friendships" },
  { label: "Middle Childhood", ageStart: 6, ageEnd: 12, description: "School years, skill-building, independence" },
  { label: "Adolescence", ageStart: 12, ageEnd: 18, description: "Identity, growth spurts, self-discovery" },
  { label: "Young Adulthood", ageStart: 18, ageEnd: 30, description: "Career, independence, relationships" },
  { label: "Adulthood", ageStart: 30, ageEnd: 50, description: "Stability, family, mastery" },
  { label: "Middle Age", ageStart: 50, ageEnd: 65, description: "Wisdom, reflection, legacy-building" },
  { label: "Senior Years", ageStart: 65, ageEnd: 100, description: "Experience, mentorship, freedom" },
];

export function getCurrentLifeStage(age: number): LifeStagePoint {
  return LIFE_STAGES.find((s) => age >= s.ageStart && age < s.ageEnd) ?? LIFE_STAGES[LIFE_STAGES.length - 1];
}

// General, population-level wellness guidance by age bracket — sourced from
// widely published public-health guidance, not personalized medical advice.
export interface WellnessNote {
  category: string;
  note: string;
}

export function getWellnessNotes(age: number): WellnessNote[] {
  if (age < 13) {
    return [
      { category: "Sleep", note: "Ages 6–12 generally do well with 9–12 hours a night." },
      { category: "Activity", note: "At least 60 minutes of active play is commonly recommended daily." },
      { category: "Growth", note: "Regular check-ups help track healthy growth milestones." },
    ];
  }
  if (age < 18) {
    return [
      { category: "Sleep", note: "Teens are generally advised to get 8–10 hours a night." },
      { category: "Activity", note: "60+ minutes of daily movement supports growing bodies." },
      { category: "Mind", note: "Adolescence is a common window for building lifelong habits." },
    ];
  }
  if (age < 30) {
    return [
      { category: "Sleep", note: "Adults are generally advised to aim for 7–9 hours a night." },
      { category: "Activity", note: "150 minutes of moderate weekly activity is a common public-health benchmark." },
      { category: "Habits", note: "Habits formed now tend to compound significantly over decades." },
    ];
  }
  if (age < 50) {
    return [
      { category: "Sleep", note: "7–9 hours remains the commonly recommended range." },
      { category: "Activity", note: "Strength training twice a week is often recommended alongside cardio." },
      { category: "Checkups", note: "This decade is when many routine screenings typically begin." },
    ];
  }
  if (age < 65) {
    return [
      { category: "Sleep", note: "7–8 hours a night is a common target for this age range." },
      { category: "Activity", note: "Balance and mobility work becomes an increasingly valued addition." },
      { category: "Checkups", note: "Regular screenings are commonly recommended more frequently." },
    ];
  }
  return [
    { category: "Sleep", note: "7–8 hours, often across a slightly different pattern, remains typical guidance." },
    { category: "Activity", note: "Low-impact movement and balance exercises are frequently emphasized." },
    { category: "Connection", note: "Social engagement is often highlighted as a meaningful wellness factor." },
  ];
}

export function formatOrdinal(n: number): string {
  const s = ["th", "st", "nd", "rd"];
  const v = n % 100;
  return n + (s[(v - 20) % 10] || s[v] || s[0]);
}
