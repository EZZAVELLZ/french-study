import Link from "next/link";
import { Fold } from "@/components/Fold";
import { GrammarLesson } from "@/components/GrammarLesson";
import { SentencePractice } from "@/components/SentencePractice";
import { VocabTable } from "@/components/VocabTable";
import { CATEGORY_LABELS, LOADED_WEEKS, TARGETS, weekPlan, weekTitle } from "@/data/catalog";
import { phrasesForWeek } from "@/data/phrases";
import { CATEGORIES } from "@/data/types";
import { translationsForWeek } from "@/data/week-translations";
import { IrregularLegend, WeekFrenchProvider } from "@/components/WeekFrench";

export function generateStaticParams() {
  return Array.from({ length: TARGETS.weeks }, (_, i) => ({ week: String(i + 1) }));
}

export default async function WeekPage({ params }: { params: Promise<{ week: string }> }) {
  const { week: raw } = await params;
  const week = Number(raw);
  const plan = weekPlan(week);
  const translations = await translationsForWeek(week);

  return (
    <WeekFrenchProvider translations={translations}>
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
            <p className="mode-switch" aria-label="Lesson mode">
              <Link href={`/week/${week}`} className="on" aria-current="page">
                Week page
              </Link>
              <Link href={`/week/${week}/noble`}>Paul Noble mode</Link>
            </p>
            <p className="lede">
              Read this week in order. The words come first, then the sentences, then the two grammar topics. The sentences
              repeat a small set of phrases, with one change at a time. Each section starts closed. Open one with its
              heading. Paul Noble mode sets the same week out as a book page.
            </p>
            <nav className="chapter-nav" aria-label="Week sections">
              <a href="#vocabulary">1. New vocabulary</a>
              <a href="#sentences">2. Sentence practice</a>
              <a href="#grammar">3. Grammar practice</a>
            </nav>

            <IrregularLegend />

            <Fold title="1. New vocabulary" id="vocabulary" className="chapter-section">
              <p className="lede">
                {plan.items.length} words and expressions. Click a word to see its meaning, pronunciation and example. Each
                verb also shows its forms for je, tu, il/elle/on, nous, vous and ils/elles.
              </p>
              {CATEGORIES.map((category) => (
                <Fold
                  key={category}
                  title={`${CATEGORY_LABELS[category]} · ${plan.byCategory[category].length}`}
                  className="vocab-group"
                >
                  <VocabTable items={plan.byCategory[category]} />
                </Fold>
              ))}
            </Fold>

            <Fold title="2. Sentence practice" id="sentences" className="chapter-section">
              <SentencePractice chains={phrasesForWeek(week)} />
            </Fold>

            <Fold title="3. Grammar practice" id="grammar" className="chapter-section">
              {plan.grammar.length === 0 ? (
                <p className="muted">No new grammar topic is assigned to this week.</p>
              ) : (
                plan.grammar.map((topic) => <GrammarLesson key={topic.id} topic={topic} embedded />)
              )}
            </Fold>

            <p className="chapter-end">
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
        {week <= LOADED_WEEKS ? (
          <p className="muted small">All {LOADED_WEEKS} weeks are written. Each week is labelled with the level it teaches.</p>
        ) : null}
      </main>
    </WeekFrenchProvider>
  );
}
