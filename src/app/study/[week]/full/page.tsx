import { LOADED_WEEKS } from "@/data/catalog";
import WeekFullPage from "../../../week/[week]/full/page";

export function generateStaticParams() {
  return Array.from({ length: LOADED_WEEKS }, (_, i) => ({ week: String(i + 1) }));
}

export default WeekFullPage;
