import { StudyQueue } from "@/components/StudyQueue";
import { itemsForWeek } from "@/data/catalog";

export default function StudyPage() {
  return <StudyQueue items={itemsForWeek(1)} title="Week 1" />;
}
