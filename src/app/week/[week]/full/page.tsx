import { TARGETS } from "@/data/catalog";
import { WeekFull } from "@/components/WeekFull";

export function generateStaticParams() {
  return Array.from({ length: TARGETS.weeks }, (_, i) => ({ week: String(i + 1) }));
}

export default async function WeekFullPage({ params }: { params: Promise<{ week: string }> }) {
  const { week } = await params;
  return <WeekFull week={Number(week)} />;
}
