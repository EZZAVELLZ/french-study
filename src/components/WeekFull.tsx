import Link from "next/link";
import { Fold } from "@/components/Fold";
import { GrammarLesson } from "@/components/GrammarLesson";
import { SentencePractice } from "@/components/SentencePractice";
import { VocabTable } from "@/components/VocabTable";
import { CATEGORY_LABELS, LOADED_WEEKS, weekPlan, weekTitle } from "@/data/catalog";
import { phrasesForWeek } from "@/data/phrases";
import { CATEGORIES } from "@/data/types";
import { translationsForWeek } from "@/data/week-translations";
import { IrregularLegend, WeekFrenchProvider } from "@/components/WeekFrench";

export async function WeekFull({ week }: { week: number }) {
  const plan = weekPlan(week);
  const translations = await translationsForWeek(week);

  return (
    <WeekFrenchProvider translations={translations}>
      <main className="book">
        <p className="kicker">
          <Link href="/">Contents</Link>
          {" · "}
          <Link href={`/week/${week}`}>{weekTitle(week)}</Link>
        </p>
        <h1>{weekTitle(week)}</h1>
        {!plan.loaded ? (
          <p className="lede">This week is part of the 20-week plan, but it is not written yet.</p>
        ) : (
          <>
            <p className="lede">
              This is the full week on one page. The seven days cover the same words, sentences and grammar. Read this
              page in order: the words first, then the sentences, then the two grammar topics.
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
              {plan.grammar.map((topic) => (
                <GrammarLesson key={topic.id} topic={topic} embedded />
              ))}
            </Fold>
          </>
        )}
        <p className="chapter-end">
          <Link href={`/week/${week}`}>Back to the seven days</Link>
          {" · "}
          <Link href="/">Contents</Link>
          {week < LOADED_WEEKS ? (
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
