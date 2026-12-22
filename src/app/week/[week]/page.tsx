import Link from "next/link";
import { CATEGORY_LABELS, LOADED_WEEKS, TARGETS, weekPlan } from "@/data/catalog";
import { CATEGORIES } from "@/data/types";

export function generateStaticParams() {
  return Array.from({ length: TARGETS.weeks }, (_, i) => ({ week: String(i + 1) }));
}

export default async function WeekPage({ params }: { params: Promise<{ week: string }> }) {
  const { week: raw } = await params;
  const week = Number(raw);
  const plan = weekPlan(week);
  return (
    <main>
      <h1>Week {week}</h1>
      <p className="lede">
        Target: 100 items — 35 nouns, 10 verbs, 15 adjectives, 10 adverbs, 10 connectors, 20 expressions — plus two grammar
        topics and daily listening.
      </p>
      <div className="row" style={{ marginBottom: 16 }}>
        {Array.from({ length: 20 }, (_, i) => i + 1).map((n) => (
          <Link key={n} className="badge" href={`/week/${n}`}>
            {n}
          </Link>
        ))}
      </div>
      {!plan.loaded ? (
        <div className="notice">Week {week} is part of the 20-week plan, but its vocabulary is not loaded yet.</div>
      ) : (
        <>
          <div className="row" style={{ marginBottom: 16 }}>
            <Link className="btn" href={`/study/${week}`}>
              Study week {week}
            </Link>
            <Link className="btn ghost" href="/listen">
              Listening
            </Link>
          </div>
          {CATEGORIES.map((category) => (
            <section className="card" key={category} style={{ marginBottom: 12 }}>
              <h2>
                {CATEGORY_LABELS[category]} · {plan.byCategory[category].length} / {plan.targets[category]}
              </h2>
              <div className="list">
                {plan.byCategory[category].map((item) => (
                  <div className="item-row" key={item.id}>
                    <div>
                      <strong>{item.french}</strong>
                      <div className="muted small">
                        {item.pronunciation} · {item.english}
                      </div>
                      <div className="small">{item.exampleFr}</div>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          ))}
          <section className="card">
            <h2>Grammar</h2>
            {plan.grammar.length === 0 ? (
              <p className="muted">No new grammar topic is assigned to this loaded week.</p>
            ) : (
              <ul>
                {plan.grammar.map((topic) => (
                  <li key={topic.id}>
                    <Link href={`/grammar/${topic.id}`}>{topic.title}</Link>
                  </li>
                ))}
              </ul>
            )}
          </section>
        </>
      )}
      {week > LOADED_WEEKS ? null : (
        <p className="muted small" style={{ marginTop: 16 }}>
          Weeks 1–{LOADED_WEEKS} are loaded. The full plan is 20 weeks.
        </p>
      )}
    </main>
  );
}
