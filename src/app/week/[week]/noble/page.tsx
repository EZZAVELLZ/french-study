import { TARGETS } from "@/data/catalog";
import { NobleWeekPage } from "@/components/NobleWeekPage";
import { notFound } from "next/navigation";

export function generateStaticParams() {
  return Array.from({ length: TARGETS.weeks }, (_, i) => ({ week: String(i + 1) }));
}

export default async function NobleWeekRoute({ params }: { params: Promise<{ week: string }> }) {
  const week = Number((await params).week);
  if (!Number.isInteger(week) || week < 1 || week > TARGETS.weeks) notFound();
  return <NobleWeekPage week={week} />;
}
