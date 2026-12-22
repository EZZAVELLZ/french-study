import { StudyQueue } from "@/components/StudyQueue";
import { itemsForWeek, LOADED_WEEKS } from "@/data/catalog";

export function generateStaticParams() {
  return Array.from({ length: LOADED_WEEKS }, (_, i) => ({ week: String(i + 1) }));
}

export default async function StudyWeekPage({ params }: { params: Promise<{ week: string }> }) {
  const { week: raw } = await params;
  const week = Number(raw);
  if (!Number.isInteger(week) || week < 1 || week > LOADED_WEEKS) {
    return (
      <div className="card">
        <h1>Week not loaded</h1>
        <p>Only weeks 1 to {LOADED_WEEKS} have vocabulary in this version.</p>
      </div>
    );
  }
  return <StudyQueue items={itemsForWeek(week)} title={`Week ${week}`} />;
}
