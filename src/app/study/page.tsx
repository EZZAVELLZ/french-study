import WeekPage from "../week/[week]/page";

export default function StudyPage() {
  return <WeekPage params={Promise.resolve({ week: "1" })} />;
}
