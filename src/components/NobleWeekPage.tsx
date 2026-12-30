import Link from "next/link";
import { NoblePractice, NobleTeaching, NobleWordList } from "@/components/NobleLesson";
import { IrregularLegend, WeekFrenchProvider } from "@/components/WeekFrench";
import { LOADED_WEEKS, weekTitle } from "@/data/catalog";
import { nobleLesson } from "@/data/noble-lessons";
import { translationsForWeek } from "@/data/week-translations";

export async function NobleWeekPage({ week }: { week: number }) {
  const translations = await translationsForWeek(week);
  const lesson = nobleLesson(week, translations);

  return (
    <WeekFrenchProvider translations={translations}>
      <main className="book noble-book">
        <p className="kicker">
          <Link href="/">Contents</Link>
          {" · "}
          <Link href={`/week/${week}`}>{weekTitle(week)}</Link>
        </p>
        <h1>{weekTitle(week)} · Paul Noble</h1>
        <p className="mode-switch" aria-label="Lesson mode">
          <Link href={`/week/${week}`}>Week page</Link>
          <Link href={`/week/${week}/noble`} className="on" aria-current="page">
            Paul Noble mode
          </Link>
        </p>
        <p className="lede">{lesson.summary}</p>
        <nav className="chapter-nav" aria-label="Paul Noble sections">
          <a href="#teaching">1. Teaching rows</a>
          <a href="#practice">2. Reverse practice</a>
          <a href="#words">3. Word list</a>
        </nav>
        <IrregularLegend />
        <NobleTeaching rows={lesson.teaching} />
        <NoblePractice rows={lesson.practice} />
        <NobleWordList words={lesson.words} />
        <p className="chapter-end">
          <Link href={`/week/${week}`}>Back to the week page</Link>
          {" · "}
          <Link href="/">Contents</Link>
          {week < LOADED_WEEKS ? (
            <>
              {" · "}
              <Link href={`/week/${week + 1}/noble`}>{weekTitle(week + 1)}</Link>
            </>
          ) : null}
        </p>
      </main>
    </WeekFrenchProvider>
  );
}
