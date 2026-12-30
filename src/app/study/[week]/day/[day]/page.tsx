import { LOADED_WEEKS } from "@/data/catalog";
import { DAYS } from "@/data/week-days";
import WeekDayRoute from "../../../../week/[week]/day/[day]/page";

export function generateStaticParams() {
  return Array.from({ length: LOADED_WEEKS }, (_, i) =>
    DAYS.map((day) => ({ week: String(i + 1), day: String(day) })),
  ).flat();
}

export default WeekDayRoute;
