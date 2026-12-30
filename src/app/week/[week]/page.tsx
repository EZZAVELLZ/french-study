import Link from "next/link";
import { LOADED_WEEKS, TARGETS, weekPlan, weekTitle } from "@/data/catalog";
import { learningSections, reviewRows } from "@/data/day-lessons";
import { translationsForWeek } from "@/data/week-translations";
import { dayPlan, DAYS } from "@/data/week-days";

export function generateStaticParams() {
  return Array.from({ length: TARGETS.weeks }, (_, i) => ({ week: String(i + 1) }));
}

export default async function WeekPage({ params }: { params: Promise<{ week: string }> }) {
  const { week: raw } = await params;
  const week = Number(raw);
  const plan = weekPlan(week);
  const translations = plan.loaded ? await translationsForWeek(week) : {};

  return (
    <main className="book">
      <p className="kicker">
        <Link href="/">Contents</Link>
        {" · "}
        {weekTitle(week)}
      </p>
      <h1>{weekTitle(week)}</h1>
      {!plan.loaded ? (
        <>
          <p className="lede">This week is part of the 20-week plan, but it is not written yet.</p>
          <p>
            <Link href="/">Back to contents</Link>
          </p>
        </>
      ) : (
        <>
          <p className="lede">
            This week is split into seven days: three learning days, a review of those days, two more learning days, and a
            final review. Open a day and read it as one page. The full week is still available on one page.
          </p>
          <ol className="contents-list">
            {DAYS.map((day) => {
              const item = dayPlan(week, day);
              const sentences =
                item.kind === "review"
                  ? reviewRows(week, day, translations).length
                  : learningSections(week, day, translations).reduce((sum, section) => sum + section.rows.length, 0);
              return (
                <li key={day}>
                  <Link href={`/week/${week}/day/${day}`} className="contents-row">
                    <span className="contents-num">{day}</span>
                    <span>
                      <strong>{item.title}</strong>
                      <span className="muted">
                        {item.kind === "review" ? "Review" : "Learning"} · {item.vocabulary.length} words · {sentences}{" "}
                        phrases
                        {item.grammar.length
                          ? ` · ${item.grammar.map((slice) => slice.topic.title).join(" · ")}`
                          : ""}
                      </span>
                    </span>
                  </Link>
                </li>
              );
            })}
          </ol>
          <p className="chapter-end">
            <Link href={`/week/${week}/full`}>Read the full week on one page</Link>
            {" · "}
            <Link href="/">Back to contents</Link>
            {week < LOADED_WEEKS ? (
              <>
                {" · "}
                <Link href={`/week/${week + 1}`}>{weekTitle(week + 1)}</Link>
              </>
            ) : null}
          </p>
        </>
      )}
    </main>
  );
}
