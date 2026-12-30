import { LOADED_WEEKS } from "@/data/catalog";
import NobleWeekRoute from "../../../week/[week]/noble/page";

export function generateStaticParams() {
  return Array.from({ length: LOADED_WEEKS }, (_, i) => ({ week: String(i + 1) }));
}

export default NobleWeekRoute;
