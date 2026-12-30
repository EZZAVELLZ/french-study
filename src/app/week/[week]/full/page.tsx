import { TARGETS } from "@/data/catalog";
import WeekPage from "../page";

export function generateStaticParams() {
  return Array.from({ length: TARGETS.weeks }, (_, i) => ({ week: String(i + 1) }));
}

export default WeekPage;
