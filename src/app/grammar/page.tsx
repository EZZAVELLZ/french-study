import Link from "next/link";
import { grammarTopics } from "@/data/catalog";

export default function GrammarPage() {
  const foundations = grammarTopics.filter((topic) => topic.level === "A1–A2");
  const later = grammarTopics.filter((topic) => topic.level === "B1–B2");
  return (
    <main>
      <h1>Grammar</h1>
      <p className="lede">A1–A2 foundations first, then B1–B2. Two topics sit alongside each early week.</p>
      <h2>A1–A2 foundations</h2>
      <div className="list" style={{ marginBottom: 20 }}>
        {foundations.map((topic) => (
          <Link className="card" key={topic.id} href={`/grammar/${topic.id}`}>
            <div className="kicker">
              {topic.order}. Week {topic.week}
            </div>
            <h3>{topic.title}</h3>
            <p className="muted">{topic.summary}</p>
          </Link>
        ))}
      </div>
      <h2>B1–B2 progression</h2>
      <div className="list">
        {later.map((topic) => (
          <Link className="card" key={topic.id} href={`/grammar/${topic.id}`}>
            <div className="kicker">
              {topic.order}. Week {topic.week}
            </div>
            <h3>{topic.title}</h3>
            <p className="muted">{topic.summary}</p>
          </Link>
        ))}
      </div>
    </main>
  );
}
