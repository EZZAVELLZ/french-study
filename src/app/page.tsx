import Link from "next/link";
import { catalogSummary, grammarForWeek, itemsForWeek, LOADED_WEEKS, TARGETS, weekTitle } from "@/data/catalog";

export default function HomePage() {
  return (
    <main className="book">
      <p className="kicker">Ezra&apos;s French</p>
      <h1>Contents</h1>
      <p className="lede">
        Open a week and read it as one chapter: the new words, the sentences, then that week&apos;s grammar. Paul Noble
        mode sets the same week out as a book page. Every word is shown with its pronunciation, English and example
        sentence.
      </p>
      <div className="notice" style={{ marginBottom: 22 }}>
        {catalogSummary.loadedItems} items are written across {LOADED_WEEKS} weeks, out of the {TARGETS.total}-item and{" "}
        {TARGETS.weeks}-week plan. Progress is saved in this browser. No sign-in is needed.
      </div>

      <section className="contents-block">
        <h2>Dedicated courses</h2>
        <ol className="contents-list">
          <li>
            <Link href="/alors-on-danse" className="contents-row">
              <span className="contents-num">S</span>
              <span>
                <strong>Stromae: Alors on danse (A2–B1)</strong>
                <span className="muted">Vocabulary, slang, expressions, grammar, verb conjugations and practice</span>
              </span>
            </Link>
          </li>
          <li>
            <Link href="/tense-builder" className="contents-row">
              <span className="contents-num">T</span>
              <span>
                <strong>Tense Builder</strong>
                <span className="muted">Short lessons that build each tense from a sentence you already know</span>
              </span>
            </Link>
          </li>
          <li>
            <Link href="/tense-recognition" className="contents-row">
              <span className="contents-num">T</span>
              <span>
                <strong>Tense recognition</strong>
                <span className="muted">Name the tense. Five questions stay on the screen</span>
              </span>
            </Link>
          </li>
        </ol>
      </section>

      <section className="contents-block">
        <h2>Weeks</h2>
        <ol className="contents-list">
          {Array.from({ length: TARGETS.weeks }, (_, i) => i + 1).map((week) => {
            const loaded = week <= LOADED_WEEKS;
            const grammar = grammarForWeek(week);
            const count = loaded ? itemsForWeek(week).length : 0;
            return (
              <li key={week}>
                {loaded ? (
                  <Link href={`/week/${week}`} className="contents-row">
                    <span className="contents-num">{week}</span>
                    <span>
                      <strong>{weekTitle(week)}</strong>
                      <span className="muted">
                        {count} words
                        {grammar.length ? ` · ${grammar.map((topic) => topic.title).join(" · ")}` : ""}
                      </span>
                    </span>
                  </Link>
                ) : (
                  <div className="contents-row muted">
                    <span className="contents-num">{week}</span>
                    <span>
                      <strong>{weekTitle(week)}</strong>
                      <span>Not written yet</span>
                    </span>
                  </div>
                )}
              </li>
            );
          })}
        </ol>
      </section>

      <section className="contents-block">
        <h2>Other chapters</h2>
        <ol className="contents-list">
          <li>
            <Link href="/listen" className="contents-row">
              <span className="contents-num">L</span>
              <span>
                <strong>Listening</strong>
                <span className="muted">Daily sentences from the written weeks</span>
              </span>
            </Link>
          </li>
          <li>
            <Link href="/verbs" className="contents-row">
              <span className="contents-num">V</span>
              <span>
                <strong>Verbs</strong>
                <span className="muted">Study a verb, including futur proche and futur simple, or practise regular patterns</span>
              </span>
            </Link>
          </li>
          <li>
            <Link href="/quiz" className="contents-row">
              <span className="contents-num">Q</span>
              <span>
                <strong>Quiz</strong>
                <span className="muted">Translate sentences and short paragraphs for A1, A2, or B1</span>
              </span>
            </Link>
          </li>
          <li>
            <Link href="/revise" className="contents-row">
              <span className="contents-num">R</span>
              <span>
                <strong>Revision</strong>
                <span className="muted">Earlier words, set out to read again</span>
              </span>
            </Link>
          </li>
          <li>
            <Link href="/nouns" className="contents-row">
              <span className="contents-num">N</span>
              <span>
                <strong>Nouns by topic</strong>
                <span className="muted">Home, food, people, work, travel and the other topics</span>
              </span>
            </Link>
          </li>
          <li>
            <Link href="/grammar" className="contents-row">
              <span className="contents-num">G</span>
              <span>
                <strong>Grammar index</strong>
                <span className="muted">Two topics with each week, labelled by level</span>
              </span>
            </Link>
          </li>
          <li>
            <Link href="/progress" className="contents-row">
              <span className="contents-num">P</span>
              <span>
                <strong>Progress</strong>
                <span className="muted">What this browser has noted</span>
              </span>
            </Link>
          </li>
        </ol>
      </section>
    </main>
  );
}
