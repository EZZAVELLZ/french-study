import { TARGETS } from "@/data/catalog";
import { DAYS, isDayNumber } from "@/data/week-days";
import { WeekDayPage } from "@/components/WeekDayPage";
import { notFound } from "next/navigation";

export function generateStaticParams() {
  return Array.from({ length: TARGETS.weeks }, (_, i) =>
    DAYS.map((day) => ({ week: String(i + 1), day: String(day) })),
  ).flat();
}

export default async function WeekDayRoute({ params }: { params: Promise<{ week: string; day: string }> }) {
  const { week: rawWeek, day: rawDay } = await params;
  const week = Number(rawWeek);
  const day = Number(rawDay);
  if (!Number.isInteger(week) || week < 1 || week > TARGETS.weeks || !isDayNumber(day)) notFound();
  return <WeekDayPage week={week} day={day} />;
}
