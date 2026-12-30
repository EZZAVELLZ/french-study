import Link from "next/link";
import { Fold } from "@/components/Fold";
import { GrammarLesson } from "@/components/GrammarLesson";
import { PhraseLesson, PhraseReview } from "@/components/PhraseTable";
import { VocabTable } from "@/components/VocabTable";
import { CATEGORY_LABELS, LOADED_WEEKS, weekTitle } from "@/data/catalog";
import { CATEGORIES } from "@/data/types";
import { dayPlan, dayTitle, type DayNumber } from "@/data/week-days";
import { learningSections, reviewRows } from "@/data/day-lessons";
import { translationsForWeek } from "@/data/week-translations";
import { IrregularLegend, WeekFrenchProvider } from "@/components/WeekFrench";

export async function WeekDayPage({ week, day }: { week: number; day: DayNumber }) {
  const plan = dayPlan(week, day);
  const translations = await translationsForWeek(week);
  const categories = CATEGORIES.map((category) => ({
    category,
    items: plan.vocabulary.filter((item) => item.category === category),
  })).filter((group) => group.items.length > 0);
  const sections = plan.kind === "learning" ? learningSections(week, day, translations) : [];
  const practice = plan.kind === "review" ? reviewRows(week, day, translations) : [];
  const previous = day > 1 ? ((day - 1) as DayNumber) : null;
  const next = day < 7 ? ((day + 1) as DayNumber) : null;

  return (
    <WeekFrenchProvider translations={translations}>
      <main className="book">
        <p className="kicker">
          <Link href="/">Contents</Link>
          {" · "}
          <Link href={`/week/${week}`}>{weekTitle(week)}</Link>
          {" · "}
          Day {day}
        </p>
        <h1>
          {weekTitle(week)} · {dayTitle(day)}
        </h1>
        <p className="lede">{plan.summary}</p>
        <nav className="chapter-nav" aria-label="Day sections">
          <a href="#vocabulary">{plan.kind === "review" ? "1. Review vocabulary" : "1. New vocabulary"}</a>
          <a href="#sentences">{plan.kind === "review" ? "2. Review sentences" : "2. Phrase lesson"}</a>
          <a href="#grammar">{plan.kind === "review" ? "3. Review grammar" : "3. Grammar practice"}</a>
        </nav>

        <IrregularLegend />

        <Fold
          title={plan.kind === "review" ? "1. Review vocabulary" : "1. New vocabulary"}
          id="vocabulary"
          className="chapter-section"
        >
          <p className="lede">
            {plan.vocabulary.length} words and expressions
            {plan.kind === "review" ? ` from Days ${plan.covers[0]}–${plan.covers[plan.covers.length - 1]}` : ""}. Click a
            word to see its meaning, pronunciation and example. Each verb also shows its forms for je, tu, il/elle/on,
            nous, vous and ils/elles.
          </p>
          {categories.map((group) => (
            <Fold
              key={group.category}
              title={`${CATEGORY_LABELS[group.category]} · ${group.items.length}`}
              className="vocab-group"
            >
              <VocabTable items={group.items} />
            </Fold>
          ))}
        </Fold>

        <Fold
          title={plan.kind === "review" ? "2. Review sentences" : "2. Phrase lesson"}
          id="sentences"
          className="chapter-section"
        >
          {plan.kind === "review" ? <PhraseReview rows={practice} /> : <PhraseLesson sections={sections} />}
        </Fold>

        <Fold
          title={plan.kind === "review" ? "3. Review grammar" : "3. Grammar practice"}
          id="grammar"
          className="chapter-section"
        >
          {plan.grammar.length === 0 ? (
            <p className="muted">No grammar is assigned to this day.</p>
          ) : (
            plan.grammar.map((slice) => (
              <GrammarLesson
                key={`${slice.topic.id}-${slice.sections.join("-")}-${slice.practice}-${slice.parts}`}
                topic={slice.topic}
                embedded
                sections={slice.sections}
                practice={slice.practice}
                parts={slice.parts}
              />
            ))
          )}
        </Fold>

        <p className="chapter-end">
          {previous ? (
            <>
              <Link href={`/week/${week}/day/${previous}`}>{dayTitle(previous)}</Link>
              {" · "}
            </>
          ) : null}
          <Link href={`/week/${week}`}>{weekTitle(week)}</Link>
          {next ? (
            <>
              {" · "}
              <Link href={`/week/${week}/day/${next}`}>{dayTitle(next)}</Link>
            </>
          ) : week < LOADED_WEEKS ? (
            <>
              {" · "}
              <Link href={`/week/${week + 1}`}>{weekTitle(week + 1)}</Link>
            </>
          ) : null}
        </p>
      </main>
    </WeekFrenchProvider>
  );
}
