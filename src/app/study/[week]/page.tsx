import { LOADED_WEEKS } from "@/data/catalog";
import WeekPage from "../../week/[week]/page";

export function generateStaticParams() {
  return Array.from({ length: LOADED_WEEKS }, (_, i) => ({ week: String(i + 1) }));
}

export default async function StudyWeekPage({ params }: { params: Promise<{ week: string }> }) {
  return <WeekPage params={params} />;
}
