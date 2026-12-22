import Link from "next/link";
import { catalogSummary, grammarForWeek, itemsForWeek, LOADED_WEEKS } from "@/data/catalog";

export default function HomePage() {
  const weekItems = itemsForWeek(1);
  const grammar = grammarForWeek(1);
  return (
    <main>
      <h1>Today’s study</h1>
      <p className="lede">
        Start with verbs, adverbs and connectors. Every item has French, English, pronunciation and an example sentence.
        Listening is hard, so hear each word and sentence before you mark it.
      </p>
      <div className="notice" style={{ marginBottom: 16 }}>
        This first version has {catalogSummary.loadedItems} real items across {LOADED_WEEKS} weeks, out of the 2,000-item
        and 20-week targets. Later weeks are not loaded yet. Progress is saved in this browser. No sign-in is needed.
      </div>
      <div className="grid two">
        <section className="card">
          <div className="kicker">Week 1 path</div>
          <h2>Study this week</h2>
          <p className="muted">{weekItems.length} items, listening-first order.</p>
          <div className="row">
            <Link className="btn" href="/study">
              Start study
            </Link>
            <Link className="btn ghost" href="/revise">
              Revise earlier items
            </Link>
          </div>
        </section>
        <section className="card">
          <div className="kicker">Grammar</div>
          <h2>Two topics this week</h2>
          <ul>
            {grammar.map((topic) => (
              <li key={topic.id}>
                <Link href={`/grammar/${topic.id}`}>{topic.title}</Link>
              </li>
            ))}
          </ul>
        </section>
        <section className="card">
          <div className="kicker">Listening</div>
          <h2>Daily practice</h2>
          <p className="muted">Hear a sentence, then choose the meaning.</p>
          <Link className="btn secondary" href="/listen">
            Open listening
          </Link>
        </section>
        <section className="card">
          <div className="kicker">Nouns</div>
          <h2>13 topics</h2>
          <p className="muted">Home, food, people, work, travel and the other curriculum topics.</p>
          <Link className="btn ghost" href="/nouns">
            Browse nouns
          </Link>
        </section>
      </div>
    </main>
  );
}
